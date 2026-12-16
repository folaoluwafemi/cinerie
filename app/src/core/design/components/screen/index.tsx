import type { ReactNode } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { spacing } from '../../tokens';
import { useTheme } from '../../theme';

/** Page background plus a centred, width-limited column so web is not stretched. */
export function Screen({ children }: { children: ReactNode }) {
  const { c } = useTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
      <View style={{ flex: 1, width: '100%', maxWidth: 720, alignSelf: 'center', paddingHorizontal: spacing[4] }}>
        {children}
      </View>
    </SafeAreaView>
  );
}
