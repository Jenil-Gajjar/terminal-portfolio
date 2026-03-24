import React from 'react';
import { useHistory } from '../../context/HistoryContext';
import { CommandLine } from '../CommandLine';

export const Output: React.FC = () => {
  const { history } = useHistory();

  return (
    <div>
      {history.map((entry) => (
        <CommandLine key={entry.id} entry={entry} />
      ))}
    </div>
  );
};
