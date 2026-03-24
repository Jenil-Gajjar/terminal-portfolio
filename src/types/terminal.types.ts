import type { JSX } from 'react';

export interface HistoryEntry {
  id: string;
  command: string;
  output: JSX.Element | string;
  timestamp: number;
}

export interface Command {
  name: string;
  description: string;
  usage?: string;
  execute: (args: string[]) => JSX.Element | string;
}

export type CommandMap = Record<string, Command>;
