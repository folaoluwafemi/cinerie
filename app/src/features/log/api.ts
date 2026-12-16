import { api } from '@/core/api/client';
import type { Precision } from '@/tools/when';

export type Kind = 'movie' | 'series';
export type Ref = { provider: string; externalId: string };
export type TitleSummary = { ref: Ref; kind: Kind; name: string; year: number | null; posterUrl: string | null; logged?: boolean };
export type Genre = 'all' | 'action' | 'comedy' | 'drama' | 'horror' | 'scifi' | 'animation' | 'thriller' | 'romance' | 'documentary';

export const GENRE_LABELS: Record<Genre, string> = {
  all: 'Popular',
  action: 'Action',
  comedy: 'Comedy',
  drama: 'Drama',
  horror: 'Horror',
  scifi: 'Sci-fi',
  animation: 'Animation',
  thriller: 'Thriller',
  romance: 'Romance',
  documentary: 'Documentary',
};

export const searchTitles = (q: string) => api<TitleSummary[]>(`/search?q=${encodeURIComponent(q)}`);
export const popularTitles = (kind: Kind, genre: Genre, page = 1) =>
  api<TitleSummary[]>(`/popular?kind=${kind}&page=${page}${genre === 'all' ? '' : `&genre=${genre}`}`);

export type NewWatch = { title: TitleSummary; from?: string; to?: string; precision?: Precision; loved?: boolean };
export const addWatch = (w: NewWatch) => api<{ id: string; titleId: string }>('/watches', { method: 'POST', json: w });
