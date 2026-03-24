import styled from 'styled-components';
import type { Command } from '../types/terminal.types';
import { contactData } from '../data/contact';

const ContactContainer = styled.div`
  margin-top: 10px;
`;

const ContactLine = styled.div`
  margin-bottom: 8px;
`;

const Label = styled.span`
  color: ${({ theme }) => theme.cyan};
  font-weight: bold;
  margin-right: 10px;
  display: inline-block;
  width: 100px;
`;

const Link = styled.a`
  color: ${({ theme }) => theme.foreground};
  text-decoration: none;
  &:hover {
    text-decoration: underline;
    color: ${({ theme }) => theme.green};
  }
`;

export const contact: Command = {
  name: 'contact',
  description: 'Email, GitHub, LinkedIn',
  execute: () => {
    return (
      <ContactContainer>
        <ContactLine>
          <Label>Email:</Label>
          <Link href={`mailto:${contactData.email}`}>{contactData.email}</Link>
        </ContactLine>
        <ContactLine>
          <Label>GitHub:</Label>
          <Link href={contactData.github} target="_blank">{contactData.github}</Link>
        </ContactLine>
        <ContactLine>
          <Label>LinkedIn:</Label>
          <Link href={contactData.linkedin} target="_blank">{contactData.linkedin}</Link>
        </ContactLine>
      </ContactContainer>
    );
  },
};
