import styled from 'styled-components';
import type { Command } from '../types/terminal.types';
import { themes } from '../styles/themes';

const ThemeList = styled.div`
  margin-top: 8px;
  display: flex;
  gap: 12px;
`;

const ThemeChip = styled.span<{ color: string }>`
  color: ${(props) => props.color};
  font-weight: bold;
`;

export const theme: Command = {
  name: 'theme',
  description: 'Switch terminal theme: dark, light, ubuntu',
  usage: 'theme <name>',
  execute: (args) => {
    if (args.length === 0) {
      return (
        <div>
          <p>Usage: theme &lt;name&gt;</p>
          <p>Available themes:</p>
          <ThemeList>
            {Object.keys(themes).map((name) => (
              <ThemeChip key={name} color={themes[name].green}>
                {name}
              </ThemeChip>
            ))}
          </ThemeList>
        </div>
      );
    }

    const newTheme = args[0].toLowerCase();
    if (themes[newTheme]) {
      return `Theme switched to ${newTheme} ✓`;
    }

    return `Theme '${newTheme}' not found. Available: ${Object.keys(themes).join(', ')}`;
  },
};
