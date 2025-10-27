import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  DefaultTheme as NavigationLightTheme,
  DarkTheme as NavigationDarkTheme,
} from '@react-navigation/native';
import {
  HAIRLINK_THEME,
  HAIRLINK_LIGHT_THEME,
  HairLinkTheme,
} from '../../styles/theme';

interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
  theme: HairLinkTheme;
  navigationTheme: typeof NavigationLightTheme | typeof NavigationDarkTheme;
  colors: typeof HAIRLINK_THEME.colors;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const theme = isDarkMode ? HAIRLINK_THEME : HAIRLINK_LIGHT_THEME;

  // Create React Navigation compatible theme
  const navigationTheme = isDarkMode
    ? {
        ...NavigationDarkTheme,
        colors: {
          ...NavigationDarkTheme.colors,
          primary: theme.colors.primary,
          background: theme.colors.background,
          card: theme.colors.surface,
          text: theme.colors.onSurface,
          border: theme.colors.outline,
          notification: theme.colors.error,
        },
      }
    : {
        ...NavigationLightTheme,
        colors: {
          ...NavigationLightTheme.colors,
          primary: theme.colors.primary,
          background: theme.colors.background,
          card: theme.colors.surface,
          text: theme.colors.onSurface,
          border: theme.colors.outline,
          notification: theme.colors.error,
        },
      };

  const value: ThemeContextType = {
    isDarkMode,
    toggleTheme,
    theme,
    navigationTheme,
    colors: theme.colors,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

// Renommer pour éviter le conflit avec react-native-paper
export const useAppTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within a ThemeProvider');
  }
  return context;
};

// Hook pour accéder facilement aux couleurs
export const useColors = () => {
  const { colors } = useAppTheme();
  return colors;
};

export type { ThemeContextType };
