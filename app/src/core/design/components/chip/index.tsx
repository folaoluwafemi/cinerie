import { Pressable } from 'react-native';
import { radius, spacing } from '../../tokens';
import { useTheme } from '../../theme';
import { Text } from '../text';

type Props = { label: string; selected?: boolean; onPress: () => void };

export function Chip({ label, selected, onPress }: Props) {
  const { c } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: !!selected }}
      onPress={onPress}
      style={{
        minHeight: 36,
        justifyContent: 'center',
        paddingHorizontal: spacing[3],
        borderRadius: radius.full,
        borderWidth: 1,
        borderColor: selected ? c.primary : c.border,
        backgroundColor: selected ? c.primarySubtle : c.bg,
      }}
    >
      <Text variant="small" tone={selected ? 'primaryText' : 'text'}>
        {label}
      </Text>
    </Pressable>
  );
}
