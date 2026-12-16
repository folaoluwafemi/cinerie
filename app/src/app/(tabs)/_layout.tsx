import { Tabs } from 'expo-router';
import { FilmSlate, Plus } from '@/core/design/icons';
import { useTheme } from '@/core/design/theme';
import { fonts, type } from '@/core/design/tokens';

export default function TabsLayout() {
  const { c } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.primaryText,
        tabBarInactiveTintColor: c.textMuted,
        tabBarStyle: { backgroundColor: c.bg, borderTopColor: c.border },
        tabBarLabelStyle: { fontFamily: `${fonts.body}_600SemiBold`, fontSize: type.caption.size },
        sceneStyle: { backgroundColor: c.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Log', tabBarIcon: ({ color, size }) => <Plus color={String(color)} size={size} /> }} />
      <Tabs.Screen name="library" options={{ title: 'Library', tabBarIcon: ({ color, size }) => <FilmSlate color={String(color)} size={size} /> }} />
    </Tabs>
  );
}
