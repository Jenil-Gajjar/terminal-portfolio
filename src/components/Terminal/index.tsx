import React from 'react';
import { TerminalWrapper, TerminalHeader, Dot } from './Terminal.styles';
import { Input } from '../Input';
import { Output } from '../Output';

export const Terminal: React.FC = () => {
  return (
    <TerminalWrapper>
      <TerminalHeader>
        <Dot color="#ff5f56" />
        <Dot color="#ffbd2e" />
        <Dot color="#27c93f" />
      </TerminalHeader>
      <Output />
      <Input />
    </TerminalWrapper>
  );
};
