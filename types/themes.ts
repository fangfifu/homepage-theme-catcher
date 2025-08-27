import { Theme } from './theme';

export interface ThemeInfo {
  id: string;
  name: string;
  description: string;
  category: 'modern' | 'classic' | 'minimal' | 'bold' | 'corporate' | 'creative';
  preview: {
    primaryColor: string;
    backgroundColor: string;
    textColor: string;
    accentColor: string;
  };
  features: string[];
  componentsPath: string;
  jsonPath: string;
  theme: Theme;
}

export interface ThemeCategory {
  id: string;
  name: string;
  description: string;
  themes: ThemeInfo[];
}

export const THEME_CATEGORIES = [
  'modern',
  'classic', 
  'minimal',
  'bold',
  'corporate',
  'creative'
] as const;