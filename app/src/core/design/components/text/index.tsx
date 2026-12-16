import { Text as RNText, type TextProps as RNTextProps } from 'react-native';
import { fonts, type } from '../../tokens';
import { useTheme } from '../../theme';

type Variant = keyof typeof type;
type Tone = 'text' | 'textMuted' | 'primaryText' | 'danger';

export type TextProps = RNTextProps & { variant?: Variant; tone?: Tone };

const fontFor = (variant: Variant) => {
  const t = type[variant];
  if (t.font === 'mono') return `${fonts.mono}_400Regular`;
  if (t.font === 'heading') return `${fonts.heading}_600SemiBold`;
  return t.weight === '600' ? `${fonts.body}_600SemiBold` : `${fonts.body}_400Regular`;
};

export function Text({ variant = 'body', tone = 'text', style, ...rest }: TextProps) {
  const { c } = useTheme();
  const t = type[variant];
  return (
    <RNText
      {...rest}
      style={[
        {
          color: c[tone],
          fontFamily: fontFor(variant),
          fontSize: t.size,
          lineHeight: t.line,
          letterSpacing: t.tracking * t.size,
          textTransform: variant === 'monoLabel' ? 'uppercase' : undefined,
        },
        style,
      ]}
    />
  );
}
