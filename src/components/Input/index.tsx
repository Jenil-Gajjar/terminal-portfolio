import React, { useState, useEffect, useRef } from 'react';
import { useHistory } from '../../context/HistoryContext';
import { parseCommand } from '../../utils/commandParser';
import { commandMap } from '../../commands';
import { useTheme } from '../../context/ThemeContext';
import {
  InputWrapper,
  Prompt,
  StyledInput,
  HiddenInput
} from './Input.styles';

export const Input: React.FC = () => {
  const [value, setValue] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);
  const { addHistory, clearHistory, commands } = useHistory();
  const { setTheme } = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClick = () => inputRef.current?.focus();
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Ctrl + L: Clear terminal
    if (e.ctrlKey && e.key === 'l') {
      e.preventDefault();
      clearHistory();
      return;
    }

    // Tab: Autocomplete
    if (e.key === 'Tab') {
      e.preventDefault();
      const trimmedValue = value.trim().toLowerCase();
      if (!trimmedValue) return;

      const matches = Object.keys(commandMap).filter(cmd =>
        cmd.startsWith(trimmedValue)
      );

      if (matches.length === 1) {
        setValue(matches[0]);
      }
      return;
    }

    // Arrow Up: Previous command
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commands.length === 0) return;

      const newIndex = Math.min(historyIndex + 1, commands.length - 1);
      setHistoryIndex(newIndex);
      setValue(commands[commands.length - 1 - newIndex]);
      return;
    }

    // Arrow Down: Next command
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setValue('');
        return;
      }

      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setValue(commands[commands.length - 1 - newIndex]);
      return;
    }

    if (e.key === 'Enter') {
      const trimmedValue = value.trim();
      setHistoryIndex(-1);

      if (!trimmedValue) {
        addHistory('', '');
        setValue('');
        return;
      }

      const { command, args } = parseCommand(trimmedValue);

      if (command === 'clear') {
        clearHistory();
        setValue('');
        return;
      }

      if (command === 'theme' && args.length > 0) {
        setTheme(args[0].toLowerCase());
      }

      const cmd = commandMap[command];

      if (cmd) {
        const output = cmd.execute(args);
        addHistory(trimmedValue, output);
      } else {
        addHistory(trimmedValue, `command not found: ${command}. Type 'help' to see available commands.`);
      }

      setValue('');
    }
  };

  return (
    <InputWrapper>
      <Prompt>jenil@portfolio:~$</Prompt>
      <StyledInput>{value}</StyledInput>
      <HiddenInput
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        autoFocus
      />
    </InputWrapper>
  );
};
