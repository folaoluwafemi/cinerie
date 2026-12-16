import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { authRoutes, requireUser, type AuthEnv } from './auth';
import { pool } from './db';
import { createProvider } from './providers';
import { GENRES, type Genre, type Kind, type TitleSummary } from './providers/types';
import { getDetails, upsertTitle } from './titles';

const provider = createProvider();
const app = new Hono<AuthEnv>();
app.use('*', cors({ origin: process.env.CORS_ORIGIN ?? '*' }));
app.onError((err, c) => {
  console.error(err);
  return c.json({ error: err.message }, 500);
});

app.route('/auth', authRoutes);
// Everything below belongs to a signed-in user.
app.use('*', async (c, next) => (c.req.path === '/health' || c.req.path.startsWith('/auth/') ? next() : requireUser(c, next)));

const asKind = (v: string | undefined): Kind | undefined => (v === 'movie' || v === 'series' ? v : undefined);

/** Which provider ids we already have logged, so search/grid results can show a check. */
async function loggedSet(userId: string): Promise<Set<string>> {
  const r = await pool.query(
    `SELECT DISTINCT p.provider || ':' || p.external_id AS k FROM watches w JOIN title_provider_ids p ON p.title_id = w.title_id WHERE w.user_id = $1`,
    [userId],
  );
  return new Set(r.rows.map((x) => x.k));
}
const withLogged = async (userId: string, items: TitleSummary[]) => {
  const logged = await loggedSet(userId);
  return items.map((t) => ({ ...t, logged: logged.has(`${t.ref.provider}:${t.ref.externalId}`) }));
};

app.get('/health', (c) => c.json({ ok: true, provider: provider.id }));

app.get('/search', async (c) => {
  const q = c.req.query('q')?.trim();
  if (!q) return c.json([]);
  return c.json(await withLogged(c.get('userId'), await provider.search(q, asKind(c.req.query('kind')))));
});

app.get('/popular', async (c) => {
  const kind = asKind(c.req.query('kind')) ?? 'movie';
  const g = c.req.query('genre');
  const genre = GENRES.includes(g as Genre) ? (g as Genre) : undefined;
  const page = Number(c.req.query('page') ?? 1) || 1;
  return c.json(await withLogged(c.get('userId'), await provider.popular({ kind, genre, page })));
});

/** Add a watch. Body: { title: TitleSummary, from?, to?, precision?, loved? } */
app.post('/watches', async (c) => {
  const body = (await c.req.json()) as Record<string, any>;
  const title = body.title as TitleSummary;
  const titleId = await upsertTitle(title);
  const r = await pool.query(
    `INSERT INTO watches (title_id, watched_from, watched_to, precision, loved, user_id) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id`,
    [titleId, body.from ?? null, body.to ?? null, body.precision ?? null, !!body.loved, c.get('userId')],
  );
  return c.json({ id: r.rows[0].id, titleId });
});

app.patch('/watches/:id', async (c) => {
  const b = (await c.req.json()) as Record<string, any>;
  await pool.query(
    `UPDATE watches SET
       loved = COALESCE($2, loved),
       watched_from = CASE WHEN $3::boolean THEN $4::date ELSE watched_from END,
       watched_to = CASE WHEN $3::boolean THEN $5::date ELSE watched_to END,
       precision = CASE WHEN $3::boolean THEN $6 ELSE precision END
     WHERE id = $1 AND user_id = $7`,
    [c.req.param('id'), b.loved ?? null, 'from' in b, b.from ?? null, b.to ?? null, b.precision ?? null, c.get('userId')],
  );
  return c.json({ ok: true });
});

app.delete('/watches/:id', async (c) => {
  await pool.query('DELETE FROM watches WHERE id=$1 AND user_id=$2', [c.req.param('id'), c.get('userId')]);
  return c.json({ ok: true });
});

const LIBRARY_SQL = `
  SELECT t.id, t.kind, t.name, t.year, t.poster_url AS "posterUrl",
         (SELECT json_build_object('provider', provider, 'externalId', external_id)
            FROM title_provider_ids WHERE title_id = t.id LIMIT 1) AS ref,
         json_agg(json_build_object('id', w.id, 'from', w.watched_from, 'to', w.watched_to,
                  'precision', w.precision, 'loved', w.loved) ORDER BY w.created_at DESC) AS watches,
         max(w.created_at) AS "lastLogged"
  FROM titles t JOIN watches w ON w.title_id = t.id
  WHERE w.user_id = $1
  GROUP BY t.id ORDER BY max(w.created_at) DESC`;

app.get('/library', async (c) => {
  const kind = asKind(c.req.query('kind'));
  const r = await pool.query(LIBRARY_SQL, [c.get('userId')]);
  return c.json(r.rows.filter((x) => !kind || x.kind === kind));
});

app.get('/titles/:provider/:externalId', async (c) => {
  const kind = asKind(c.req.query('kind')) ?? 'movie';
  const { titleId, details } = await getDetails(provider, c.req.param('externalId'), kind);
  const w = await pool.query(
    `SELECT id, watched_from AS "from", watched_to AS "to", precision, loved FROM watches WHERE title_id=$1 AND user_id=$2 ORDER BY created_at DESC`,
    [titleId, c.get('userId')],
  );
  return c.json({ titleId, details, watches: w.rows });
});

/** Plain-text history, for pasting into an AI assistant. */
app.get('/export', async (c) => {
  const r = await pool.query(LIBRARY_SQL, [c.get('userId')]);
  const lines = r.rows.map((x) => {
    const loved = x.watches.some((w: { loved: boolean }) => w.loved) ? ' (loved)' : '';
    const when = x.watches
      .map((w: { from: string | null }) => (w.from ? w.from.slice(0, 7) : null))
      .filter(Boolean)
      .join(', ');
    const times = x.watches.length > 1 ? `, watched ${x.watches.length} times` : '';
    return `- ${x.name}${x.year ? ` (${x.year})` : ''} [${x.kind}]${loved}${when ? `, ${when}` : ''}${times}`;
  });
  return c.text(`My watch history (${lines.length} titles):\n${lines.join('\n')}\n`);
});

const port = Number(process.env.PORT ?? 8787);
serve({ fetch: app.fetch, port, hostname: process.env.HOST }, () => console.log(`api on :${port} using ${provider.id}`));
