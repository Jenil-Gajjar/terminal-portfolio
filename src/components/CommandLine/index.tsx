import React from 'react';
import styled from 'styled-components';
import type { HistoryEntry } from '../../types/terminal.types';

const CommandRow = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 4px;
`;

const OutputRow = styled.div`
  margin-bottom: 12px;
  line-height: 1.4;
  white-space: pre-wrap;
  color: ${({ theme }) => theme.foreground};
`;

const Prompt = styled.span`
  color: ${({ theme }) => theme.prompt};
`;

interface CommandLineProps {
  entry: HistoryEntry;
}

export const CommandLine: React.FC<CommandLineProps> = ({ entry }) => {
  if (!entry.command && !entry.output) {
    return <CommandRow><Prompt>jenil@portfolio:~$</Prompt></CommandRow>;
  }

  return (
    <>
      <CommandRow>
        <Prompt>jenil@portfolio:~$</Prompt>
        <span>{entry.command}</span>
      </CommandRow>
      {entry.output && <OutputRow>{entry.output}</OutputRow>}
    </>
  );
};
