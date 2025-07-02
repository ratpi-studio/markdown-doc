import { ThemeConfig } from '../types';

export const themes: Record<string, ThemeConfig> = {
  'dark-fantasy': {
    name: 'dark-fantasy',
    displayName: 'Dark Fantasy Grimoire',
    colors: {
      primary: '#f59e0b', // gold-500
      secondary: '#6366f1', // mystical-500
      accent: '#dc2626', // crimson-600
      background: '#0d1117', // shadow-900
      surface: '#212529', // shadow-800
      text: '#f4f0e6', // parchment-100
      textSecondary: '#d9c89f', // parchment-300
      border: '#d97706', // gold-600
    },
    fonts: {
      heading: 'Cinzel, serif',
      body: 'Crimson Text, serif',
      mono: 'Fira Code, monospace',
    },
    effects: {
      glow: true,
      particles: true,
      animations: true,
    },
  },
  'ultra-modern': {
    name: 'ultra-modern',
    displayName: 'Ultra Modern',
    colors: {
      primary: '#3b82f6', // blue-500
      secondary: '#8b5cf6', // violet-500
      accent: '#06b6d4', // cyan-500
      background: '#ffffff', // white
      surface: '#f8fafc', // slate-50
      text: '#0f172a', // slate-900
      textSecondary: '#475569', // slate-600
      border: '#e2e8f0', // slate-200
    },
    fonts: {
      heading: 'Inter, sans-serif',
      body: 'Inter, sans-serif',
      mono: 'JetBrains Mono, monospace',
    },
    effects: {
      glow: false,
      particles: false,
      animations: true,
    },
  },
};

export const getTheme = (themeName: string): ThemeConfig => {
  return themes[themeName] || themes['dark-fantasy'];
};