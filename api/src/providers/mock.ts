import type { Genre, Kind, TitleDetails, TitleProvider, TitleSummary } from './types';

/** Offline provider for development without a key. Fake data, no images. */
const DATA: { id: string; kind: Kind; name: string; year: number; genre: Genre }[] = [
  { id: '1', kind: 'movie', name: 'The Long Night', year: 2014, genre: 'drama' },
  { id: '2', kind: 'movie', name: 'Orbit Seven', year: 2019, genre: 'scifi' },
  { id: '3', kind: 'movie', name: 'Laugh Track', year: 2008, genre: 'comedy' },
  { id: '4', kind: 'movie', name: 'Hollow House', year: 2021, genre: 'horror' },
  { id: '5', kind: 'series', name: 'Harbour Lights', year: 2017, genre: 'drama' },
  { id: '6', kind: 'series', name: 'Signal Lost', year: 2022, genre: 'scifi' },
  { id: '7', kind: 'series', name: 'Office Hours', year: 2011, genre: 'comedy' },
  { id: '8', kind: 'movie', name: 'Paper Planes', year: 2016, genre: 'animation' },
];

const toSummary = (d: (typeof DATA)[number]): TitleSummary => ({
  ref: { provider: 'mock', externalId: d.id },
  kind: d.kind,
  name: d.name,
  year: d.year,
  posterUrl: null,
});

export class MockProvider implements TitleProvider {
  readonly id = 'mock';
  async search(query: string, kind?: Kind) {
    const q = query.toLowerCase();
    return DATA.filter((d) => d.name.toLowerCase().includes(q) && (!kind || d.kind === kind)).map(toSummary);
  }
  async popular({ kind, genre }: { kind: Kind; genre?: Genre }) {
    return DATA.filter((d) => d.kind === kind && (!genre || d.genre === genre)).map(toSummary);
  }
  async details(externalId: string, kind: Kind): Promise<TitleDetails> {
    const d = DATA.find((x) => x.id === externalId && x.kind === kind) ?? DATA[0];
    return {
      ...toSummary(d),
      overview: 'Fake data from the mock provider.',
      backdropUrl: null,
      genres: [d.genre],
      runtimeMinutes: 100,
      seasons: d.kind === 'series' ? 3 : null,
      status: null,
      cast: [{ name: 'Sample Actor', character: 'Lead', photoUrl: null }],
      trailerYoutubeKey: null,
    };
  }
}
