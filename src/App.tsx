import React from 'react';
import { GlobalStyle } from './styles/globalStyles';
import { Terminal } from './components/Terminal';
import { ThemeProvider } from './context/ThemeContext';
import { HistoryProvider } from './context/HistoryContext';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <HistoryProvider>
        <GlobalStyle />
        <Terminal />
      </HistoryProvider>
    </ThemeProvider>
  );
};

export default App;
