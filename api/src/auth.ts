import { Hono, type MiddlewareHandler } from 'hono';
import { verify } from 'hono/jwt';

/**
 * Accounts are handled by GoTrue (Supabase Auth), which listens only on the server itself.
 * The API passes through the few public calls the app needs and verifies the tokens it issues.
 */
const secret = process.env.AUTH_JWT_SECRET ?? '';
const gotrue = process.env.AUTH_URL ?? 'http://127.0.0.1:9999';
if (secret.length < 32) throw new Error('AUTH_JWT_SECRET (32+ characters, same as GoTrue) is required.');

export type AuthEnv = { Variables: { userId: string } };

export const requireUser: MiddlewareHandler<AuthEnv> = async (c, next) => {
  const token = c.req.header('authorization')?.match(/^Bearer (.+)$/)?.[1];
  if (!token) return c.json({ error: 'Not signed in' }, 401);
  try {
    const claims = await verify(token, secret, 'HS256');
    if (claims.aud !== 'authenticated' || claims.role !== 'authenticated' || typeof claims.sub !== 'string') throw new Error('wrong token');
    c.set('userId', claims.sub);
  } catch {
    return c.json({ error: 'Not signed in' }, 401);
  }
  return next();
};

/** Only these are reachable from outside. GoTrue's admin and other endpoints are not. */
export const authRoutes = new Hono();
const forward = (method: 'GET' | 'POST', path: string) =>
  authRoutes.on(method, path, async (c) => {
    const headers: Record<string, string> = { 'content-type': 'application/json' };
    const auth = c.req.header('authorization');
    if (auth) headers.authorization = auth;
    // GoTrue rate limits by this header; Cloudflare sets the real client address.
    headers['x-client-ip'] = c.req.header('cf-connecting-ip') ?? '127.0.0.1';
    const res = await fetch(gotrue + path + new URL(c.req.url).search, {
      method,
      headers,
      body: method === 'POST' ? await c.req.text() : undefined,
    });
    return new Response(res.status === 204 ? null : await res.text(), {
      status: res.status,
      headers: { 'content-type': 'application/json' },
    });
  });
forward('POST', '/signup');
forward('POST', '/token');
forward('POST', '/logout');
forward('GET', '/user');
