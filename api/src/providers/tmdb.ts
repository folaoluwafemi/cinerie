import type { Genre, Kind, TitleDetails, TitleProvider, TitleSummary } from './types';

const API = 'https://api.themoviedb.org/3';
const IMG = 'https://image.tmdb.org/t/p';

/** TMDB genre ids differ between movies and TV. */
const GENRE_IDS: Record<Genre, { movie?: number; series?: number }> = {
  action: { movie: 28, series: 10759 },
  comedy: { movie: 35, series: 35 },
  drama: { movie: 18, series: 18 },
  horror: { movie: 27 },
  scifi: { movie: 878, series: 10765 },
  animation: { movie: 16, series: 16 },
  thriller: { movie: 53 },
  romance: { movie: 10749 },
  documentary: { movie: 99, series: 99 },
};

type Raw = Record<string, any>;

export class TmdbProvider implements TitleProvider {
  readonly id = 'tmdb';
  constructor(private readonly token: string) {
    if (!token) throw new Error('TMDB_API_READ_ACCESS_TOKEN is not set. Copy it from your TMDB API settings into api/.env.development, or set TITLE_PROVIDER=mock.');
  }

  private async get(path: string, params: Record<string, string | number | undefined> = {}): Promise<Raw> {
    const url = new URL(API + path);
    for (const [k, v] of Object.entries(params)) if (v !== undefined) url.searchParams.set(k, String(v));
    const res = await fetch(url, { headers: { Authorization: `Bearer ${this.token}`, accept: 'application/json' } });
    if (!res.ok) throw new Error(`TMDB ${path} failed: ${res.status}`);
    return res.json() as Promise<Raw>;
  }

  private img(path: string | null | undefined, size: string) {
    return path ? `${IMG}/${size}${path}` : null;
  }

  private summary(r: Raw, kind: Kind): TitleSummary {
    const date: string = (kind === 'movie' ? r.release_date : r.first_air_date) ?? '';
    return {
      ref: { provider: this.id, externalId: String(r.id) },
      kind,
      name: (kind === 'movie' ? r.title : r.name) ?? 'Untitled',
      year: date ? Number(date.slice(0, 4)) || null : null,
      posterUrl: this.img(r.poster_path, 'w342'),
    };
  }

  async search(query: string, kind?: Kind): Promise<TitleSummary[]> {
    if (kind) {
      const r = await this.get(`/search/${kind === 'movie' ? 'movie' : 'tv'}`, { query });
      return (r.results as Raw[]).map((x) => this.summary(x, kind));
    }
    const r = await this.get('/search/multi', { query });
    return (r.results as Raw[])
      .filter((x) => x.media_type === 'movie' || x.media_type === 'tv')
      .map((x) => this.summary(x, x.media_type === 'movie' ? 'movie' : 'series'));
  }

  async popular({ kind, genre, page = 1 }: { kind: Kind; genre?: Genre; page?: number }): Promise<TitleSummary[]> {
    const type = kind === 'movie' ? 'movie' : 'tv';
    const genreId = genre ? GENRE_IDS[genre][kind] : undefined;
    if (genre && genreId === undefined) return [];
    const r = await this.get(`/discover/${type}`, {
      sort_by: 'vote_count.desc', // well-known titles first: easier to recognise and tap
      with_genres: genreId,
      'vote_count.gte': 500,
      page,
    });
    return (r.results as Raw[]).map((x) => this.summary(x, kind));
  }

  async details(externalId: string, kind: Kind): Promise<TitleDetails> {
    const type = kind === 'movie' ? 'movie' : 'tv';
    const r = await this.get(`/${type}/${externalId}`, { append_to_response: 'credits,videos' });
    const trailer = (r.videos?.results as Raw[] | undefined)?.find((v) => v.site === 'YouTube' && v.type === 'Trailer')
      ?? (r.videos?.results as Raw[] | undefined)?.find((v) => v.site === 'YouTube');
    return {
      ...this.summary(r, kind),
      overview: r.overview ?? '',
      backdropUrl: this.img(r.backdrop_path, 'w780'),
      genres: ((r.genres as Raw[]) ?? []).map((g) => g.name),
      runtimeMinutes: kind === 'movie' ? (r.runtime ?? null) : ((r.episode_run_time as number[] | undefined)?.[0] ?? null),
      seasons: kind === 'series' ? (r.number_of_seasons ?? null) : null,
      status: r.status ?? null,
      cast: ((r.credits?.cast as Raw[]) ?? []).slice(0, 12).map((p) => ({
        name: p.name,
        character: p.character ?? '',
        photoUrl: this.img(p.profile_path, 'w185'),
      })),
      trailerYoutubeKey: trailer?.key ?? null,
    };
  }
}
