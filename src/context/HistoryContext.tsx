import React, { createContext, useContext, useState, type ReactNode, type JSX } from 'react';
import type { HistoryEntry } from '../types/terminal.types';

interface HistoryContextType {
  history: HistoryEntry[];
  commands: string[];
  addHistory: (command: string, output: JSX.Element | string) => void;
  clearHistory: () => void;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export const HistoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [commands, setCommands] = useState<string[]>([]);

  const addHistory = (command: string, output: JSX.Element | string) => {
    const entry: HistoryEntry = {
      id: Math.random().toString(36).substr(2, 9),
      command,
      output: output as any,
      timestamp: Date.now(),
    };
    setHistory((prev) => [...prev, entry]);
    setCommands((prev) => [...prev, command]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <HistoryContext.Provider value={{ history, commands, addHistory, clearHistory }}>
      {children}
    </HistoryContext.Provider>
  );
};

export const useHistory = () => {
  const context = useContext(HistoryContext);
  if (!context) {
    throw new Error('useHistory must be used within a HistoryProvider');
  }
  return context;
};
