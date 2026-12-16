import { API_URL } from './config';

/** The signed-in session, kept in localStorage (web first; native will need secure storage). */
type Session = { accessToken: string; refreshToken: string; expiresAt: number };

const KEY = 'cinerie.session';
const listeners = new Set<() => void>();

const read = (): Session | null => {
  try {
    return JSON.parse(globalThis.localStorage?.getItem(KEY) ?? 'null') as Session | null;
  } catch {
    return null;
  }
};

const write = (s: Session | null) => {
  if (s) globalThis.localStorage?.setItem(KEY, JSON.stringify(s));
  else globalThis.localStorage?.removeItem(KEY);
  listeners.forEach((l) => l());
};

export const isSignedIn = () => read() !== null;
export const onSessionChange = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

async function authCall(path: string, body: unknown): Promise<Record<string, any>> {
  const res = await fetch(`${API_URL}/auth${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as Record<string, any>;
  if (!res.ok) throw Object.assign(new Error(data.msg ?? data.error_description ?? data.error ?? 'That did not work.'), { status: res.status });
  return data;
}

const save = (d: Record<string, any>) => {
  if (!d.access_token) throw new Error('Account created, but sign-in did not start. Try signing in.');
  write({ accessToken: d.access_token, refreshToken: d.refresh_token, expiresAt: Date.now() + d.expires_in * 1000 });
};

export const signIn = async (email: string, password: string) => save(await authCall('/token?grant_type=password', { email, password }));
export const signUp = async (email: string, password: string) => save(await authCall('/signup', { email, password }));

export async function signOut() {
  const s = read();
  write(null);
  if (s) {
    await fetch(`${API_URL}/auth/logout`, { method: 'POST', headers: { authorization: `Bearer ${s.accessToken}` } }).catch(() => {});
  }
}

let refreshing: Promise<void> | null = null;

/** A token that is good for at least another minute, refreshing it first if needed. */
export async function accessToken(): Promise<string | null> {
  const s = read();
  if (!s) return null;
  if (s.expiresAt - Date.now() > 60_000) return s.accessToken;
  refreshing ??= authCall('/token?grant_type=refresh_token', { refresh_token: s.refreshToken })
    .then(save)
    .catch((e: { status?: number }) => {
      // Only a rejected refresh token signs you out; a network blip does not.
      if (e.status === 400 || e.status === 401 || e.status === 403) write(null);
    })
    .finally(() => {
      refreshing = null;
    });
  await refreshing;
  return read()?.accessToken ?? null;
}
