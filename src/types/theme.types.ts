export interface Theme {
  name: string;
  background: string;
  foreground: string;
  green: string;
  yellow: string;
  red: string;
  cyan: string;
  prompt: string;
  selection: string;
}

export type ThemeName = 'dark' | 'light' | 'ubuntu';
