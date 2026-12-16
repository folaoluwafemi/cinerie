import { useState } from 'react';
import { View } from 'react-native';
import { Button, Text, TextField } from '@/core/design/components';
import { spacing } from '@/core/design/tokens';
import { addWatch, searchTitles } from '../api';

/** Paste one title per line; each line is matched to its best search result and logged. */
export function PasteList({ onDone }: { onDone: () => void }) {
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ added: string[]; missed: string[] } | null>(null);

  const run = async () => {
    const lines = text
      .split('\n')
      .map((l) => l.replace(/^[\s\-*\d.)]+/, '').trim())
      .filter(Boolean);
    setBusy(true);
    const added: string[] = [];
    const missed: string[] = [];
    for (const line of lines) {
      try {
        const [best] = await searchTitles(line);
        if (!best) missed.push(line);
        else if (best.logged) added.push(`${best.name} (already logged)`);
        else {
          await addWatch({ title: best });
          added.push(best.year ? `${best.name} (${best.year})` : best.name);
        }
      } catch {
        missed.push(line);
      }
    }
    setBusy(false);
    setResult({ added, missed });
  };

  return (
    <View style={{ gap: spacing[3] }}>
      <TextField accessibilityLabel="Titles, one per line" placeholder={'Heat\nSuccession\nParasite'} rows={5} value={text} onChangeText={setText} />
      <Button label={busy ? 'Matching…' : 'Add all'} onPress={run} disabled={busy || !text.trim()} />
      {result && (
        <View style={{ gap: spacing[1] }}>
          <Text variant="small">Added {result.added.length}.</Text>
          {result.missed.length > 0 && (
            <Text variant="small" tone="textMuted">
              Could not match: {result.missed.join(', ')}
            </Text>
          )}
          <Button label="Done" variant="secondary" size="sm" onPress={onDone} />
        </View>
      )}
    </View>
  );
}
