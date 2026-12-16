import { Pressable, View } from 'react-native';
import { control, motion, radius, spacing } from '../../tokens';
import { useTheme } from '../../theme';
import { Text } from '../text';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  accessibilityLabel?: string;
};

export function Button({ label, onPress, variant = 'primary', size = 'md', disabled, accessibilityLabel }: Props) {
  const { c } = useTheme();
  const bg = variant === 'primary' ? c.primary : variant === 'secondary' ? c.raised : 'transparent';
  const fg = variant === 'primary' ? c.onPrimary : c.text;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        height: control.height[size],
        minWidth: 44,
        paddingHorizontal: spacing[4],
        borderRadius: radius.md,
        backgroundColor: disabled ? c.raised : bg,
        alignItems: 'center',
        justifyContent: 'center',
        transform: [{ scale: pressed ? motion.pressScale : 1 }],
      })}
    >
      <View>
        <Text variant="bodyStrong" style={{ color: disabled ? c.disabled : fg }}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}
