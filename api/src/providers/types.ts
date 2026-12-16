/**
 * The provider contract. The rest of the API only ever sees these shapes, never a
 * provider's own JSON or IDs. To swap or add a source, implement this and register it
 * in providers/index.ts.
 */
export type Kind = 'movie' | 'series';

export const GENRES = ['action', 'comedy', 'drama', 'horror', 'scifi', 'animation', 'thriller', 'romance', 'documentary'] as const;
export type Genre = (typeof GENRES)[number];

/** Identifies a title at one provider. */
export type ProviderRef = { provider: string; externalId: string };

export type TitleSummary = {
  ref: ProviderRef;
  kind: Kind;
  name: string;
  year: number | null;
  posterUrl: string | null;
};

export type TitleDetails = TitleSummary & {
  overview: string;
  backdropUrl: string | null;
  genres: string[];
  runtimeMinutes: number | null;
  /** Series only. */
  seasons: number | null;
  status: string | null;
  cast: { name: string; character: string; photoUrl: string | null }[];
  /** Embeddable YouTube key, or null. */
  trailerYoutubeKey: string | null;
};

export interface TitleProvider {
  readonly id: string;
  search(query: string, kind?: Kind): Promise<TitleSummary[]>;
  popular(opts: { kind: Kind; genre?: Genre; page?: number }): Promise<TitleSummary[]>;
  details(externalId: string, kind: Kind): Promise<TitleDetails>;
}
