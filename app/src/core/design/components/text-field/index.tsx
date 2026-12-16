import { TextInput, View, type TextInputProps } from 'react-native';
import { control, fonts, radius, spacing, type } from '../../tokens';
import { useTheme } from '../../theme';
import { MagnifyingGlass } from '../../icons';

type Props = Omit<TextInputProps, 'style'> & { accessibilityLabel: string; leading?: 'search'; rows?: number };

export function TextField({ leading, rows, ...rest }: Props) {
  const { c } = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing[2],
        ...(rows ? { minHeight: rows * type.body.line + spacing[8], alignItems: 'flex-start', paddingTop: spacing[3] } : { height: control.height.lg }),
        paddingHorizontal: spacing[4],
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: c.outline,
        backgroundColor: c.bg,
      }}
    >
      {leading === 'search' && <MagnifyingGlass size={control.iconSize.sm} color={c.textMuted} />}
      <TextInput
        multiline={!!rows}
        placeholderTextColor={c.textMuted}
        {...rest}
        style={[
          {
            flex: 1,
            ...(rows ? { minHeight: rows * type.body.line, textAlignVertical: 'top' } : { height: '100%' }),
            color: c.text,
            fontFamily: `${fonts.body}_400Regular`,
            fontSize: type.body.size,
            outlineStyle: 'none',
          } as object,
        ]}
      />
    </View>
  );
}
