import styled from 'styled-components';
import type { Command } from '../types/terminal.types';
import { skillsData } from '../data/skills';

const SkillsContainer = styled.div`
  margin-top: 10px;
`;

const SkillGroup = styled.div`
  margin-bottom: 12px;
`;

const CategoryLabel = styled.span`
  color: ${({ theme }) => theme.yellow};
  font-weight: bold;
  margin-right: 10px;
`;

export const skills: Command = {
  name: 'skills',
  description: 'Technical skills grouped by category',
  execute: () => {
    return (
      <SkillsContainer>
        {skillsData.map((group) => (
          <SkillGroup key={group.category}>
            <CategoryLabel>{group.category}:</CategoryLabel>
            <span>{group.items.join(', ')}</span>
          </SkillGroup>
        ))}
      </SkillsContainer>
    );
  },
};
