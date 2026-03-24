import type { CommandMap } from '../types/terminal.types';
import { about } from './about';
import { projects } from './projects';
import { skills } from './skills';
import { experience } from './experience';
import { contact } from './contact';
import { resume } from './resume';
import { theme } from './theme';
import { help } from './help';
import { clear } from './clear';

export const commandMap: CommandMap = {
  about,
  projects,
  skills,
  experience,
  contact,
  resume,
  theme,
  help,
  clear,
};
