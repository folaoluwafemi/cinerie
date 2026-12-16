import { pool } from './db';
import type { TitleDetails, TitleProvider, TitleSummary, Kind } from './providers/types';

const CACHE_MAX_AGE_MS = 7 * 24 * 3600 * 1000; // see context/data-sources.md for the refresh plan

/** Find our title for a provider ref, creating it from the summary if it is new. */
export async function upsertTitle(s: TitleSummary): Promise<string> {
  const found = await pool.query('SELECT title_id FROM title_provider_ids WHERE provider=$1 AND external_id=$2', [
    s.ref.provider,
    s.ref.externalId,
  ]);
  if (found.rows[0]) return found.rows[0].title_id;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const t = await client.query('INSERT INTO titles (kind, name, year, poster_url) VALUES ($1,$2,$3,$4) RETURNING id', [
      s.kind,
      s.name,
      s.year,
      s.posterUrl,
    ]);
    await client.query('INSERT INTO title_provider_ids (title_id, provider, external_id) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING', [
      t.rows[0].id,
      s.ref.provider,
      s.ref.externalId,
    ]);
    await client.query('COMMIT');
    return t.rows[0].id;
  } catch (e) {
    await client.query('ROLLBACK');
    // Lost a race with another request: use theirs.
    const again = await pool.query('SELECT title_id FROM title_provider_ids WHERE provider=$1 AND external_id=$2', [
      s.ref.provider,
      s.ref.externalId,
    ]);
    if (again.rows[0]) return again.rows[0].title_id;
    throw e;
  } finally {
    client.release();
  }
}

/** Details from cache when fresh, otherwise from the provider. */
export async function getDetails(provider: TitleProvider, externalId: string, kind: Kind) {
  const summaryOnly: TitleSummary = { ref: { provider: provider.id, externalId }, kind, name: '', year: null, posterUrl: null };
  const known = await pool.query('SELECT title_id FROM title_provider_ids WHERE provider=$1 AND external_id=$2', [provider.id, externalId]);
  const titleId: string | undefined = known.rows[0]?.title_id;
  if (titleId) {
    const cached = await pool.query('SELECT payload, fetched_at FROM title_cache WHERE title_id=$1 AND provider=$2', [titleId, provider.id]);
    const row = cached.rows[0];
    if (row && Date.now() - new Date(row.fetched_at).getTime() < CACHE_MAX_AGE_MS) {
      return { titleId, details: row.payload as TitleDetails };
    }
  }
  const details = await provider.details(externalId, kind);
  const id = titleId ?? (await upsertTitle({ ...summaryOnly, name: details.name, year: details.year, posterUrl: details.posterUrl }));
  await pool.query(
    `INSERT INTO title_cache (title_id, provider, payload) VALUES ($1,$2,$3)
     ON CONFLICT (title_id, provider) DO UPDATE SET payload=EXCLUDED.payload, fetched_at=now()`,
    [id, provider.id, JSON.stringify(details)],
  );
  return { titleId: id, details };
}
