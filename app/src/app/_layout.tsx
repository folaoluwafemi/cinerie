import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { FragmentMono_400Regular } from '@expo-google-fonts/fragment-mono';
import { FunnelSans_400Regular, FunnelSans_600SemiBold } from '@expo-google-fonts/funnel-sans';
import { RadioCanadaBig_600SemiBold } from '@expo-google-fonts/radio-canada-big';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from '@/core/design/theme';
import { AuthGate } from '@/features/auth';

function Shell() {
  const { scheme, c } = useTheme();
  return (
    <>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg } }} />
    </>
  );
}

export default function RootLayout() {
  const [loaded] = useFonts({ FragmentMono_400Regular, FunnelSans_400Regular, FunnelSans_600SemiBold, RadioCanadaBig_600SemiBold });
  if (!loaded) return null;
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthGate>
          <Shell />
        </AuthGate>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
