import styled from 'styled-components';
import type { Command } from '../types/terminal.types';
import { projectsData } from '../data/projects';

const ProjectContainer = styled.div`
  margin-top: 10px;
`;

const ProjectItem = styled.div`
  margin-bottom: 20px;
`;

const ProjectTitle = styled.h3`
  color: ${({ theme }) => theme.green};
  margin-bottom: 4px;
`;

const TechStack = styled.div`
  display: flex;
  gap: 8px;
  margin: 8px 0;
`;

const TechTag = styled.span`
  background: ${({ theme }) => theme.selection};
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.85em;
`;

const Link = styled.a`
  color: ${({ theme }) => theme.cyan};
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

export const projects: Command = {
  name: 'projects',
  description: 'List of projects with tech stack + links',
  execute: () => {
    return (
      <ProjectContainer>
        {projectsData.map((project, i) => (
          <ProjectItem key={i}>
            <ProjectTitle>{project.title}</ProjectTitle>
            <p>{project.description}</p>
            <TechStack>
              {project.tech.map((t) => (
                <TechTag key={t}>{t}</TechTag>
              ))}
            </TechStack>
            {project.link && <Link href={project.link} target="_blank">demo</Link>}
            {project.link && project.github && <span style={{ margin: '0 8px' }}>|</span>}
            {project.github && <Link href={project.github} target="_blank">github</Link>}
          </ProjectItem>
        ))}
      </ProjectContainer>
    );
  },
};
