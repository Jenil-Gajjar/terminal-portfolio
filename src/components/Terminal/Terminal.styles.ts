import styled from 'styled-components';

export const TerminalWrapper = styled.div`
  width: 100%;
  max-width: 900px;
  height: 600px;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.foreground};
  font-family: 'Courier New', Courier, monospace;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  overflow-y: auto;
  position: relative;
  transition: all 0.3s ease;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.selection};
    border-radius: 4px;
  }
`;

export const TerminalHeader = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
`;

export const Dot = styled.div<{ color: string }>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${(props) => props.color};
`;
