import React, { createContext, useContext, useEffect, useState } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  colorScheme: ColorSchemeName;
  setTheme: (theme: Theme) => void;
  colors: {
    background: string;
    surface: string;
    card: string;
    card2: string;
    text: string;
    textMuted: string;
    accent: string;
    border: string;
    input: string;
  };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_KEY = '@aidly_theme';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('system');
  const [colorScheme, setColorScheme] = useState<ColorSchemeName>(
    Appearance.getColorScheme()
  );

  useEffect(() => {
    // Load saved theme
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_KEY);
        if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
          setThemeState(savedTheme as Theme);
        }
      } catch (error) {
        console.error('Error loading theme:', error);
      }
    };

    loadTheme();

    // Listen for system theme changes
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setColorScheme(colorScheme);
    });

    return () => subscription?.remove();
  }, []);

  const setTheme = async (newTheme: Theme) => {
    try {
      await AsyncStorage.setItem(THEME_KEY, newTheme);
      setThemeState(newTheme);
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  };

  const effectiveColorScheme = theme === 'system' ? colorScheme : theme;
  const isDark = effectiveColorScheme === 'dark';

  const colors = {
    background: isDark ? '#000000' : '#ffffff',
    surface: isDark ? '#1a1a1a' : '#f8f9fa',
    card: isDark ? '#2a2a2a' : '#ffffff',
    text: isDark ? '#ffffff' : '#1a1a1a',
    textMuted: isDark ? '#888888' : '#6b7280',
    accent: '#FF3333',
    border: isDark ? '#333333' : '#e5e7eb',
    input: isDark ? '#333333' : '#f3f4f6',
    card2: isDark ? '#00000000' : '#f3f4f6',
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        colorScheme: effectiveColorScheme,
        setTheme,
        colors,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}