import { Theme } from '@/types/theme';
import linearTheme from '../themes_json/linear_theme.json';

export const theme = linearTheme as Theme;

export const getThemeColor = (path: string): string => {
  const keys = path.split('.');
  let current: any = theme.colors;
  
  for (const key of keys) {
    current = current[key];
    if (current === undefined) {
      throw new Error(`Theme color path "${path}" not found`);
    }
  }
  
  return current;
};

export const getThemeSpacing = (size: keyof typeof theme.layout.spacing): string => {
  return theme.layout.spacing[size];
};

export const getThemeRadius = (size: keyof typeof theme.layout.borderRadius): string => {
  return theme.layout.borderRadius[size];
};

export const getThemeTransition = (type: keyof typeof theme.effects.transitions): string => {
  return theme.effects.transitions[type];
};