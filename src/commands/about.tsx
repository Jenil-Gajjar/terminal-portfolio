import styled from 'styled-components';
import type { Command } from '../types/terminal.types';
import { aboutData } from '../data/about';

const BioContainer = styled.div`
  margin-top: 10px;
`;

const BioLine = styled.p`
  margin-bottom: 8px;
  line-height: 1.5;
`;

const RoleTitle = styled.h2`
  color: ${({ theme }) => theme.green};
  margin-bottom: 10px;
`;

export const about: Command = {
  name: 'about',
  description: 'Short bio and introduction',
  execute: () => {
    return (
      <BioContainer>
        <RoleTitle>{aboutData.role}</RoleTitle>
        {aboutData.bio.map((line, i) => (
          <BioLine key={i}>{line}</BioLine>
        ))}
      </BioContainer>
    );
  },
};
