import { create } from 'zustand';
import { Theme } from '@/types/theme';
import { theme as defaultTheme } from '@/lib/theme';

interface ThemeState {
  currentTheme: Theme;
  capturedThemes: Theme[];
  isCapturing: boolean;
  setTheme: (theme: Theme) => void;
  addCapturedTheme: (theme: Theme) => void;
  setCapturing: (isCapturing: boolean) => void;
  clearCapturedThemes: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  currentTheme: defaultTheme,
  capturedThemes: [],
  isCapturing: false,
  
  setTheme: (theme) => 
    set({ currentTheme: theme }),
    
  addCapturedTheme: (theme) => 
    set((state) => ({ 
      capturedThemes: [...state.capturedThemes, theme] 
    })),
    
  setCapturing: (isCapturing) => 
    set({ isCapturing }),
    
  clearCapturedThemes: () => 
    set({ capturedThemes: [] }),
}));