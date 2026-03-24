import styled from 'styled-components';

export const InputWrapper = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  margin-top: 8px;
`;

export const Prompt = styled.span`
  color: ${({ theme }) => theme.prompt};
  white-space: nowrap;
`;

export const StyledInput = styled.span`
  color: ${({ theme }) => theme.foreground};
  flex: 1;
  word-break: break-all;
  
  &::after {
    content: '';
    display: inline-block;
    width: 8px;
    height: 18px;
    background-color: ${({ theme }) => theme.foreground};
    margin-left: 2px;
    vertical-align: middle;
    animation: blink 1s step-end infinite;
  }

  @keyframes blink {
    from, to { opacity: 1; }
    50% { opacity: 0; }
  }
`;

export const HiddenInput = styled.input`
  opacity: 0;
  position: absolute;
  pointer-events: none;
`;
