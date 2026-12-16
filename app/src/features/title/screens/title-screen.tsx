import { useCallback, useEffect, useState } from 'react';
import { Image, Linking, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Chip, Screen, Text, TextField } from '@/core/design/components';
import { Heart } from '@/core/design/icons';
import { useTheme } from '@/core/design/theme';
import { poster, radius, spacing } from '@/core/design/tokens';
import { api } from '@/core/api/client';
import { addWatch, type Kind, type TitleSummary } from '@/features/log';
import { formatWhen, parseWhen, type Precision } from '@/tools/when';

type Watch = { id: string; from: string | null; to: string | null; precision: Precision | null; loved: boolean };
type Details = TitleSummary & {
  overview: string;
  genres: string[];
  runtimeMinutes: number | null;
  seasons: number | null;
  status: string | null;
  cast: { name: string; character: string }[];
  trailerYoutubeKey: string | null;
};
type Response = { titleId: string; details: Details; watches: Watch[] };

export function TitleScreen({ provider, id, kind }: { provider: string; id: string; kind: Kind }) {
  const { c } = useTheme();
  const router = useRouter();
  const [data, setData] = useState<Response | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [when, setWhen] = useState('');

  const load = useCallback(async () => {
    try {
      setData(await api<Response>(`/titles/${provider}/${id}?kind=${kind}`));
    } catch (e) {
      setError((e as Error).message);
    }
  }, [provider, id, kind]);
  useEffect(() => {
    load();
  }, [load]);

  if (!data) {
    return (
      <Screen>
        <View style={{ paddingTop: spacing[6] }}>
          <Button label="Back" variant="ghost" size="sm" onPress={() => router.back()} />
          <Text variant="small" tone={error ? 'danger' : 'textMuted'}>
            {error ?? 'Loading…'}
          </Text>
        </View>
      </Screen>
    );
  }

  const { details: d, watches } = data;
  const parsed = parseWhen(when);
  const add = async (w?: { from: string; to: string; precision: Precision }) => {
    await addWatch({ title: d, ...w });
    setWhen('');
    load();
  };
  const toggleLoved = async (w: Watch) => {
    await api(`/watches/${w.id}`, { method: 'PATCH', json: { loved: !w.loved } });
    load();
  };
  const remove = async (w: Watch) => {
    await api(`/watches/${w.id}`, { method: 'DELETE' });
    load();
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ gap: spacing[4], paddingVertical: spacing[4] }} showsVerticalScrollIndicator={false}>
        <View style={{ alignSelf: 'flex-start' }}>
          <Button label="Back" variant="ghost" size="sm" onPress={() => router.back()} />
        </View>
        <View style={{ flexDirection: 'row', gap: spacing[4] }}>
          <View style={{ width: 120, aspectRatio: poster.ratio, borderRadius: poster.radius, overflow: 'hidden', backgroundColor: c.surface }}>
            {d.posterUrl && <Image source={{ uri: d.posterUrl }} style={{ width: '100%', height: '100%' }} accessibilityIgnoresInvertColors />}
          </View>
          <View style={{ flex: 1, gap: spacing[2] }}>
            <Text variant="h1">{d.name}</Text>
            <Text variant="mono" tone="textMuted">
              {[d.year, d.kind === 'series' ? (d.seasons ? `${d.seasons} seasons` : 'Series') : d.runtimeMinutes ? `${d.runtimeMinutes} min` : null, d.status === 'Returning Series' ? 'Renewed' : null]
                .filter(Boolean)
                .join(' · ')}
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing[2] }}>
              {d.genres.map((g) => (
                <Text key={g} variant="caption" tone="textMuted">
                  {g}
                </Text>
              ))}
            </View>
            {d.trailerYoutubeKey && (
              <View style={{ alignSelf: 'flex-start' }}>
                <Button label="Watch trailer" variant="secondary" size="sm" onPress={() => Linking.openURL(`https://www.youtube.com/watch?v=${d.trailerYoutubeKey}`)} />
              </View>
            )}
          </View>
        </View>

        <View style={{ gap: spacing[3] }}>
          <Text variant="h3">Your watches</Text>
          {watches.length === 0 && (
            <Text variant="small" tone="textMuted">
              Not logged yet.
            </Text>
          )}
          {watches.map((w) => (
            <View key={w.id} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing[2] }}>
              <Text variant="body">{formatWhen(w)}</Text>
              <View style={{ flexDirection: 'row', gap: spacing[1], alignItems: 'center' }}>
                <Button label={w.loved ? 'Loved' : 'Love'} variant={w.loved ? 'secondary' : 'ghost'} size="sm" onPress={() => toggleLoved(w)} />
                <Button label="Remove" variant="ghost" size="sm" onPress={() => remove(w)} />
              </View>
            </View>
          ))}
          <TextField accessibilityLabel="When did you watch it?" placeholder="When? (September, 2019, 3 years ago)" value={when} onChangeText={setWhen} />
          {when.trim() !== '' && (
            <Text variant="small" tone={parsed ? 'textMuted' : 'danger'}>
              {parsed ? `Saved as ${formatWhen(parsed)}` : 'Not sure what that means. Try a year or a month.'}
            </Text>
          )}
          <View style={{ flexDirection: 'row', gap: spacing[2] }}>
            <Button label={watches.length ? 'Watched again' : 'Log it'} onPress={() => add(parsed ?? undefined)} disabled={when.trim() !== '' && !parsed} />
            {watches.length === 0 && <Chip label="Loved it" onPress={async () => { await addWatch({ title: d, loved: true, ...(parsed ?? {}) }); setWhen(''); load(); }} />}
          </View>
        </View>

        {d.overview ? (
          <View style={{ gap: spacing[2] }}>
            <Text variant="h3">About</Text>
            <Text variant="body" tone="textMuted">
              {d.overview}
            </Text>
          </View>
        ) : null}

        {d.cast.length > 0 && (
          <View style={{ gap: spacing[2] }}>
            <Text variant="h3">Cast</Text>
            {d.cast.map((p, i) => (
              <View key={`${p.name}-${i}`} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: spacing[3] }}>
                <Text variant="small">{p.name}</Text>
                <Text variant="small" tone="textMuted" style={{ flexShrink: 1, textAlign: 'right' }}>
                  {p.character}
                </Text>
              </View>
            ))}
          </View>
        )}
        <Text variant="caption" tone="textMuted">
          Film data from TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.
        </Text>
      </ScrollView>
    </Screen>
  );
}
