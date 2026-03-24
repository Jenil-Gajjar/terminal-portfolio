import type { Theme } from '../types/theme.types';

export const dark: Theme = {
  name: 'dark',
  background: '#121212',
  foreground: '#eeeeee',
  green: '#00ff00',
  yellow: '#ffff00',
  red: '#ff0000',
  cyan: '#00ffff',
  prompt: '#00ff00',
  selection: '#444444',
};

export const light: Theme = {
  name: 'light',
  background: '#ffffff',
  foreground: '#333333',
  green: '#008000',
  yellow: '#808000',
  red: '#ff0000',
  cyan: '#008080',
  prompt: '#008000',
  selection: '#cccccc',
};

export const ubuntu: Theme = {
  name: 'ubuntu',
  background: '#300a24',
  foreground: '#ffffff',
  green: '#8ae234',
  yellow: '#fce94f',
  red: '#ef2929',
  cyan: '#34e2e2',
  prompt: '#8ae234',
  selection: '#9c2a80',
};

export const themes: Record<string, Theme> = {
  dark,
  light,
  ubuntu,
};
