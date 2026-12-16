import { useCallback, useState } from 'react';
import { FlatList, View, useWindowDimensions } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import { Button, EmptyState, PosterCard, Screen, SegmentedControl, Text } from '@/core/design/components';
import { spacing } from '@/core/design/tokens';
import { padRows } from '@/tools/grid';
import { api } from '@/core/api/client';
import { signOut } from '@/core/api/session';
import type { Kind, Ref } from '@/features/log';

type Entry = {
  id: string;
  kind: Kind;
  name: string;
  year: number | null;
  posterUrl: string | null;
  ref: Ref;
  watches: { id: string; loved: boolean }[];
};
type Filter = 'all' | Kind;

export function LibraryScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const columns = width < 520 ? 3 : 4;
  const [entries, setEntries] = useState<Entry[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      api<Entry[]>('/library').then(setEntries).catch((e: Error) => setError(e.message));
    }, []),
  );

  const shown = entries.filter((e) => filter === 'all' || e.kind === filter);

  const copy = async () => {
    try {
      await Clipboard.setStringAsync(await api<string>('/export'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <Screen>
      <View style={{ gap: spacing[3], paddingTop: spacing[4], paddingBottom: spacing[3] }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Text variant="h1">Library</Text>
            <Text variant="mono" tone="textMuted">
              {entries.length} logged
            </Text>
          </View>
          <Button label={copied ? 'Copied' : 'Copy for AI'} variant="secondary" size="sm" onPress={copy} disabled={entries.length === 0} />
        </View>
        <View style={{ alignSelf: 'flex-end' }}>
          <Button label="Sign out" variant="ghost" size="sm" onPress={signOut} />
        </View>
        <SegmentedControl
          options={[
            { value: 'all', label: 'All' },
            { value: 'movie', label: 'Movies' },
            { value: 'series', label: 'Series' },
          ]}
          value={filter}
          onChange={setFilter}
        />
        {error && (
          <Text variant="small" tone="danger">
            {error}
          </Text>
        )}
      </View>
      <FlatList
        key={columns}
        data={padRows(shown, columns)}
        numColumns={columns}
        keyExtractor={(e, i) => e?.id ?? `pad-${i}`}
        columnWrapperStyle={{ gap: spacing[3] }}
        contentContainerStyle={{ gap: spacing[3], paddingBottom: spacing[8] }}
        renderItem={({ item }) => item === null ? <View style={{ flex: 1 }} /> : (
          <PosterCard
            title={item.name}
            year={item.year}
            posterUrl={item.posterUrl}
            logged={item.watches.length > 1 || item.watches.some((w) => w.loved)}
            loved={item.watches.some((w) => w.loved)}
            onPress={() => router.push({ pathname: '/title/[provider]/[id]', params: { provider: item.ref.provider, id: item.ref.externalId, kind: item.kind } })}
          />
        )}
        ListEmptyComponent={<EmptyState title="Nothing logged yet" body="Go to Log and tap the titles you have seen." />}
      />
    </Screen>
  );
}
