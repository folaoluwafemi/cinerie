import { Image, Pressable, View } from 'react-native';
import { poster, radius, spacing } from '../../tokens';
import { useTheme } from '../../theme';
import { Check, Heart } from '../../icons';
import { Text } from '../text';

type Props = {
  title: string;
  year?: number | null;
  posterUrl: string | null;
  /** Logged: shows the lit orange check. */
  logged?: boolean;
  loved?: boolean;
  onPress: () => void;
};

export function PosterCard({ title, year, posterUrl, logged, loved, onPress }: Props) {
  const { c } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}${year ? `, ${year}` : ''}${logged ? ', logged' : ''}`}
      onPress={onPress}
      style={{ flex: 1, gap: spacing[2] }}
    >
      <View
        style={{
          aspectRatio: poster.ratio,
          borderRadius: poster.radius,
          overflow: 'hidden',
          backgroundColor: c.surface,
          borderWidth: logged ? 2 : 0,
          borderColor: c.primary,
        }}
      >
        {posterUrl ? (
          <Image source={{ uri: posterUrl }} style={{ width: '100%', height: '100%' }} accessibilityIgnoresInvertColors />
        ) : (
          <View style={{ flex: 1, padding: spacing[2], justifyContent: 'center' }}>
            <Text variant="small" tone="textMuted" style={{ textAlign: 'center' }}>
              {title}
            </Text>
          </View>
        )}
        {logged && (
          <View
            style={{
              position: 'absolute',
              top: spacing[2],
              right: spacing[2],
              width: 28,
              height: 28,
              borderRadius: radius.full,
              backgroundColor: c.primary,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {loved ? <Heart size={16} weight="fill" color={c.onPrimary} /> : <Check size={16} weight="bold" color={c.onPrimary} />}
          </View>
        )}
      </View>
      <Text variant="small" numberOfLines={1}>
        {title}
      </Text>
    </Pressable>
  );
}
