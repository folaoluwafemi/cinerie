import { View } from 'react-native';
import { spacing } from '../../tokens';
import { Text } from '../text';

export function EmptyState({ title, body }: { title: string; body?: string }) {
  return (
    <View style={{ alignItems: 'center', gap: spacing[2], padding: spacing[8] }}>
      <Text variant="h3">{title}</Text>
      {body ? (
        <Text variant="small" tone="textMuted" style={{ textAlign: 'center' }}>
          {body}
        </Text>
      ) : null}
    </View>
  );
}
