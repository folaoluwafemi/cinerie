import { MockProvider } from './mock';
import { TmdbProvider } from './tmdb';
import type { TitleProvider } from './types';

/** The active provider, chosen by TITLE_PROVIDER. Add new sources here. */
export function createProvider(): TitleProvider {
  const name = process.env.TITLE_PROVIDER ?? 'tmdb';
  switch (name) {
    case 'tmdb':
      return new TmdbProvider(process.env.TMDB_API_READ_ACCESS_TOKEN ?? '');
    case 'mock':
      return new MockProvider();
    default:
      throw new Error(`Unknown TITLE_PROVIDER "${name}"`);
  }
}

export type { TitleProvider } from './types';
