import type { Command } from '../types/terminal.types';

export const resume: Command = {
  name: 'resume',
  description: 'Opens resume PDF in new tab',
  execute: () => {
    window.open('/resume.pdf', '_blank');
    return 'Opening resume.pdf...';
  },
};
