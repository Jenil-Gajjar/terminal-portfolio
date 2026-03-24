export const parseCommand = (rawInput: string): { command: string; args: string[] } => {
  const [command, ...args] = rawInput.trim().split(/\s+/);
  return {
    command: command.toLowerCase(),
    args,
  };
};
