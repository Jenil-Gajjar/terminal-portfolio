import styled from 'styled-components';
import type { Command } from '../types/terminal.types';
import { experienceData } from '../data/experience';

const ExpContainer = styled.div`
  margin-top: 10px;
`;

const ExpItem = styled.div`
  margin-bottom: 20px;
`;

const CompanyName = styled.h3`
  color: ${({ theme }) => theme.green};
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
`;

const Duration = styled.span`
  color: ${({ theme }) => theme.foreground};
  font-size: 0.9em;
  font-weight: normal;
`;

const Position = styled.div`
  color: ${({ theme }) => theme.yellow};
  font-style: italic;
  margin-bottom: 8px;
`;

const DescriptionList = styled.ul`
  list-style: none;
  padding-left: 0;
`;

const DescriptionItem = styled.li`
  margin-bottom: 6px;
  line-height: 1.4;
  &:before {
    content: "•";
    margin-right: 10px;
    color: ${({ theme }) => theme.green};
  }
`;

export const experience: Command = {
  name: 'experience',
  description: 'Work history in reverse chronological order',
  execute: () => {
    return (
      <ExpContainer>
        {experienceData.map((exp, i) => (
          <ExpItem key={i}>
            <CompanyName>
              {exp.company}
              <Duration>{exp.duration}</Duration>
            </CompanyName>
            <Position>{exp.position}</Position>
            <DescriptionList>
              {exp.description.map((line, j) => (
                <DescriptionItem key={j}>{line}</DescriptionItem>
              ))}
            </DescriptionList>
          </ExpItem>
        ))}
      </ExpContainer>
    );
  },
};
