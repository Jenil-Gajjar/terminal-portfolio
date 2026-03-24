import styled from 'styled-components';
import { commandMap } from './index';
import type { Command } from '../types/terminal.types';

const HelpContainer = styled.div`
  margin-top: 8px;
`;

const CommandList = styled.div`
  display: grid;
  grid-template-columns: 150px 1fr;
  margin-bottom: 4px;
`;

const CommandName = styled.span`
  color: ${({ theme }) => theme.green};
`;

export const help: Command = {
  name: 'help',
  description: 'Show all available commands',
  execute: () => {
    return (
      <div>
        <p>Available commands:</p>
        <HelpContainer>
          {Object.values(commandMap).map((cmd) => (
            <CommandList key={cmd.name}>
              <CommandName>{cmd.name}</CommandName>
              <span>- {cmd.description}</span>
            </CommandList>
          ))}
        </HelpContainer>
      </div>
    );
  },
};
