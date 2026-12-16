import { createContext, useContext, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { colors, type ColorScheme } from '../tokens';

type Theme = { scheme: ColorScheme; c: (typeof colors)[ColorScheme] };

const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const scheme: ColorScheme = useColorScheme() === 'light' ? 'light' : 'dark';
  return <ThemeContext.Provider value={{ scheme, c: colors[scheme] }}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error('useTheme must be used inside ThemeProvider');
  return theme;
}
