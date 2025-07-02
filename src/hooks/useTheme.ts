import { useState, useEffect, createContext, useContext } from 'react';
import { ThemeContextType, ThemeName } from '../types';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export function useThemeState() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  });

  const [themeName, setThemeNameState] = useState<ThemeName>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('themeName') as ThemeName;
      if (stored === 'dark-fantasy' || stored === 'ultra-modern') {
        return stored;
      }
    }
    return 'dark-fantasy';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    
    // Remove all theme classes
    root.classList.remove('light', 'dark', 'theme-dark-fantasy', 'theme-ultra-modern');
    
    // Add current theme classes
    root.classList.add(theme);
    root.classList.add(`theme-${themeName}`);
    
    // Store in localStorage
    localStorage.setItem('theme', theme);
    localStorage.setItem('themeName', themeName);
    
    // Apply CSS custom properties based on theme
    applyThemeVariables(themeName, theme);
  }, [theme, themeName]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const setThemeName = (name: ThemeName) => {
    setThemeNameState(name);
  };

  return { theme, themeName, toggleTheme, setThemeName };
}

function applyThemeVariables(themeName: ThemeName, theme: 'light' | 'dark') {
  const root = document.documentElement;
  
  if (themeName === 'dark-fantasy') {
    root.style.setProperty('--theme-primary', '#f59e0b');
    root.style.setProperty('--theme-secondary', '#6366f1');
    root.style.setProperty('--theme-accent', '#dc2626');
    root.style.setProperty('--theme-background', '#0d1117');
    root.style.setProperty('--theme-surface', '#212529');
    root.style.setProperty('--theme-text', '#f4f0e6');
    root.style.setProperty('--theme-text-secondary', '#d9c89f');
    root.style.setProperty('--theme-border', '#d97706');
  } else if (themeName === 'ultra-modern') {
    if (theme === 'light') {
      root.style.setProperty('--theme-primary', '#3b82f6');
      root.style.setProperty('--theme-secondary', '#8b5cf6');
      root.style.setProperty('--theme-accent', '#06b6d4');
      root.style.setProperty('--theme-background', '#ffffff');
      root.style.setProperty('--theme-surface', '#f8fafc');
      root.style.setProperty('--theme-text', '#0f172a');
      root.style.setProperty('--theme-text-secondary', '#475569');
      root.style.setProperty('--theme-border', '#e2e8f0');
    } else {
      root.style.setProperty('--theme-primary', '#60a5fa');
      root.style.setProperty('--theme-secondary', '#a78bfa');
      root.style.setProperty('--theme-accent', '#22d3ee');
      root.style.setProperty('--theme-background', '#0f172a');
      root.style.setProperty('--theme-surface', '#1e293b');
      root.style.setProperty('--theme-text', '#f1f5f9');
      root.style.setProperty('--theme-text-secondary', '#94a3b8');
      root.style.setProperty('--theme-border', '#334155');
    }
  }
}

export { ThemeContext };