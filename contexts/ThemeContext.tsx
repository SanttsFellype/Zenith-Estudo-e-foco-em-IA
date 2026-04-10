
import React, { createContext, useState, useEffect, useMemo, ReactNode, useCallback } from 'react';
import { ThemeOption, ThemeMode } from '../types';
import { themes } from '../themes';

interface ThemeContextType {
  theme: ThemeOption;
  setTheme: (themeId: string) => void;
  availableThemes: ThemeOption[];
  themeMode: ThemeMode;
  toggleThemeMode: () => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  theme: themes[0],
  setTheme: () => {},
  availableThemes: themes,
  themeMode: 'light',
  toggleThemeMode: () => {},
});

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [themeId, setThemeId] = useState(() => {
    return localStorage.getItem('zenith-theme') || themes[0].id;
  });
  
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    return (localStorage.getItem('zenith-theme-mode') as ThemeMode) || 'light';
  });

  const theme = useMemo(() => themes.find(t => t.id === themeId) || themes[0], [themeId]);

  useEffect(() => {
    const root = document.documentElement;
    document.body.style.backgroundImage = `url('${theme.imageUrl}')`;
    
    const activePalette = (themeMode === 'dark' && theme.darkPalette) ? theme.darkPalette : theme.palette;

    root.style.setProperty('--color-primary', activePalette.primary);
    root.style.setProperty('--color-secondary', activePalette.secondary);
    root.style.setProperty('--color-accent', activePalette.accent);
    root.style.setProperty('--color-success', activePalette.success);
    root.style.setProperty('--color-danger', activePalette.danger);
    root.style.setProperty('--color-neutral', activePalette.neutral);
    root.style.setProperty('--color-text-primary', activePalette.textPrimary);
    root.style.setProperty('--color-text-secondary', activePalette.textSecondary);
    root.style.setProperty('--color-text-on-primary', activePalette.textOnPrimary);
    root.style.setProperty('--color-card-bg', activePalette.cardBg);
    root.style.setProperty('--card-bg-opacity', activePalette.cardBgOpacity.toString());
    root.style.setProperty('--color-game1', activePalette.game1);
    root.style.setProperty('--color-game2', activePalette.game2);

    localStorage.setItem('zenith-theme', themeId);
    localStorage.setItem('zenith-theme-mode', themeMode);
    
  }, [theme, themeId, themeMode]);
  
  const handleSetTheme = (newThemeId: string) => {
    setThemeId(newThemeId);
  };
  
  const toggleThemeMode = useCallback(() => {
    setThemeMode(prevMode => prevMode === 'light' ? 'dark' : 'light');
  }, []);

  const value = {
    theme,
    setTheme: handleSetTheme,
    availableThemes: themes,
    themeMode,
    toggleThemeMode
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};