import { type Theme, ThemeName } from '../types/theme';

const themes: Record<ThemeName, Theme> = {
  dark: {
    backgroundGradient: '#1e1f24',
    cardBackground: '#292b31',
    inputBackground: '#1f2128',
    inputText: '#e0e0e0',
    placeholderColor: '#9ca3af',
    checkboxAccent: '#fff',
    buttonBackground: '#fff',
    buttonText: '#111827',
    buttonHoverBackground: '#fff',
  },
  light: {
    backgroundGradient: '#f3f4f6', // slightly darker than pure white
    cardBackground: '#ffffff', // keep cards bright for contrast
    inputBackground: '#f1f5f9', // tailwind slate-100
    inputText: '#1f2937', // dark slate (better than pure black)
    placeholderColor: '#6b7280', // slate-500
    checkboxAccent: '#6366f1', // subtle indigo for accessibility
    buttonBackground: '#e5e7eb', // slate-200 background
    buttonText: '#111827', // slate-900
    buttonHoverBackground: '#d1d5db', // slate-300 on hover
  },
};

export class ThemeService {
  public static getThemeByName(themeName: ThemeName): Theme {
    return themes[themeName];
  }

  public static getThemeCssVars(themeName: ThemeName) {
    return Object.entries(ThemeService.getThemeByName(themeName))
      .map(
        ([key, value]) =>
          `--${key.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())}: ${value}`,
      )
      .join('; ');
  }
}
