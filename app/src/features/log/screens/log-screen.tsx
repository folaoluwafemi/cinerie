import { useCallback, useEffect, useState } from 'react';
import { FlatList, ScrollView, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Chip, EmptyState, PosterCard, Screen, SegmentedControl, Text, TextField } from '@/core/design/components';
import { spacing } from '@/core/design/tokens';
import { padRows } from '@/tools/grid';
import { addWatch, GENRE_LABELS, popularTitles, searchTitles, type Genre, type Kind, type TitleSummary } from '../api';
import { PasteList } from '../components/paste-list';

const GAP = spacing[3];

export function LogScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const columns = width < 520 ? 3 : 4;
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<Kind>('movie');
  const [genre, setGenre] = useState<Genre>('all');
  const [items, setItems] = useState<TitleSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paste, setPaste] = useState(false);
  const searching = query.trim().length > 0;

  useEffect(() => {
    let alive = true;
    const run = async () => {
      setLoading(true);
      setError(null);
      try {
        const r = searching ? await searchTitles(query.trim()) : await popularTitles(kind, genre);
        if (alive) setItems(r);
      } catch (e) {
        if (alive) setError((e as Error).message);
      } finally {
        if (alive) setLoading(false);
      }
    };
    const t = setTimeout(run, searching ? 300 : 0);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [query, kind, genre, searching]);

  const open = useCallback(
    (t: TitleSummary) => router.push({ pathname: '/title/[provider]/[id]', params: { provider: t.ref.provider, id: t.ref.externalId, kind: t.kind } }),
    [router],
  );

  const onTap = useCallback(
    async (t: TitleSummary) => {
      if (t.logged) return open(t);
      setItems((prev) => prev.map((x) => (x.ref.externalId === t.ref.externalId && x.kind === t.kind ? { ...x, logged: true } : x)));
      try {
        await addWatch({ title: t });
      } catch (e) {
        setItems((prev) => prev.map((x) => (x.ref.externalId === t.ref.externalId && x.kind === t.kind ? { ...x, logged: false } : x)));
        setError((e as Error).message);
      }
    },
    [open],
  );

  return (
    <Screen>
      <View style={{ gap: spacing[3], paddingTop: spacing[4], paddingBottom: spacing[3] }}>
        <Text variant="h1">What have you watched?</Text>
        <TextField accessibilityLabel="Search titles" leading="search" placeholder="Search a movie or series" value={query} onChangeText={setQuery} autoCorrect={false} />
        {!searching && (
          <>
            <SegmentedControl
              options={[
                { value: 'movie', label: 'Movies' },
                { value: 'series', label: 'Series' },
              ]}
              value={kind}
              onChange={setKind}
            />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing[2] }}>
              {(Object.keys(GENRE_LABELS) as Genre[]).map((g) => (
                <Chip key={g} label={GENRE_LABELS[g]} selected={g === genre} onPress={() => setGenre(g)} />
              ))}
            </ScrollView>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text variant="small" tone="textMuted">
                Tap what you have seen
              </Text>
              <Button label={paste ? 'Close' : 'Paste a list'} variant="ghost" size="sm" onPress={() => setPaste((p) => !p)} />
            </View>
          </>
        )}
        {paste && !searching && <PasteList onDone={() => setPaste(false)} />}
        {error && (
          <Text variant="small" tone="danger">
            {error}
          </Text>
        )}
      </View>
      <FlatList
        key={columns}
        data={padRows(items, columns)}
        numColumns={columns}
        keyExtractor={(t, i) => (t ? `${t.kind}:${t.ref.externalId}` : `pad-${i}`)}
        columnWrapperStyle={{ gap: GAP }}
        contentContainerStyle={{ gap: GAP, paddingBottom: spacing[8] }}
        renderItem={({ item }) => item === null ? <View style={{ flex: 1 }} /> : <PosterCard title={item.name} year={item.year} posterUrl={item.posterUrl} logged={item.logged} onPress={() => onTap(item)} />}
        ListEmptyComponent={loading ? <Text variant="small" tone="textMuted" style={{ padding: spacing[6] }}>Loading…</Text> : <EmptyState title={searching ? 'No matches' : 'Nothing here'} body={searching ? 'Try another spelling.' : undefined} />}
      />
    </Screen>
  );
}
