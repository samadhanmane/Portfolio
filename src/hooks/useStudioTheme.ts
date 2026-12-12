import { createContext, useContext } from 'react';

export type StudioTheme = 'light' | 'dark';

export interface StudioThemeContextValue {
  theme: StudioTheme;
  toggleTheme: () => void;
}

export const StudioThemeContext = createContext<StudioThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
});

export const useStudioTheme = () => useContext(StudioThemeContext);
