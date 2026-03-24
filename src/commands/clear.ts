import type { Command } from '../types/terminal.types';

export const clear: Command = {
  name: 'clear',
  description: 'Clear terminal output',
  execute: () => {
    // Logic is handled in Input.tsx side-effect
    return '';
  },
};
