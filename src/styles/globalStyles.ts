import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background-color: #050505; /* Slightly darker than terminal for contrast */
    color: ${({ theme }) => theme.foreground};
    font-family: 'Courier New', Courier, monospace;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    overflow: hidden;
    transition: background-color 0.3s ease;
  }

  #root {
    width: 100%;
    display: flex;
    justify-content: center;
    padding: 20px;
  }
`;
