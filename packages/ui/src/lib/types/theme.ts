export interface Theme {
  backgroundGradient: string;
  cardBackground: string;
  inputBackground: string;
  inputText: string;
  placeholderColor: string;
  checkboxAccent: string;
  buttonBackground: string;
  buttonText: string;
  buttonHoverBackground: string;
}

export enum ThemeName {
  SYSTEM = 'system',
  DARK = 'dark',
  LIGHT = 'light',
}
