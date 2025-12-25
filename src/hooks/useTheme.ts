import { useState, useEffect, useCallback } from 'react';
import { useColorScheme } from 'react-native';
import { theme, Theme } from '../constants/theme';
import { storage, STORAGE_KEYS } from '../services/storage';

type ThemeMode = 'light' | 'dark' | 'auto';

export const useTheme = () => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>('auto');
  const [currentTheme, setCurrentTheme] = useState<Theme>(theme.light);

  useEffect(() => {
    loadThemePreference();
  }, []);

  useEffect(() => {
    updateTheme();
  }, [themeMode, systemColorScheme]);

  const loadThemePreference = async () => {
    const savedTheme = await storage.getItem<ThemeMode>(STORAGE_KEYS.THEME);
    if (savedTheme) {
      setThemeMode(savedTheme);
    }
  };

  const updateTheme = () => {
    let activeTheme: Theme;

    if (themeMode === 'auto') {
      activeTheme = systemColorScheme === 'dark' ? theme.dark : theme.light;
    } else {
      activeTheme = themeMode === 'dark' ? theme.dark : theme.light;
    }

    setCurrentTheme(activeTheme);
  };

  const toggleTheme = useCallback(async () => {
    const newMode: ThemeMode = themeMode === 'light' ? 'dark' : themeMode === 'dark' ? 'auto' : 'light';
    setThemeMode(newMode);
    await storage.setItem(STORAGE_KEYS.THEME, newMode);
  }, [themeMode]);

  const setTheme = useCallback(async (mode: ThemeMode) => {
    setThemeMode(mode);
    await storage.setItem(STORAGE_KEYS.THEME, mode);
  }, []);

  const isDark = themeMode === 'dark' || (themeMode === 'auto' && systemColorScheme === 'dark');

  return {
    theme: currentTheme,
    themeMode,
    isDark,
    toggleTheme,
    setTheme,
  };
};
