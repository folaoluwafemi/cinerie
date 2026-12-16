import { API_URL } from './config';
import { accessToken, signOut } from './session';

export async function api<T>(path: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const token = await accessToken();
  const res = await fetch(API_URL + path, {
    ...init,
    headers: {
      ...(init?.json ? { 'content-type': 'application/json' } : {}),
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: init?.json ? JSON.stringify(init.json) : init?.body,
  });
  if (res.status === 401) await signOut();
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? `Request failed (${res.status})`);
  }
  const type = res.headers.get('content-type') ?? '';
  return (type.includes('json') ? res.json() : res.text()) as Promise<T>;
}
