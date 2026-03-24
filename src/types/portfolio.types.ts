export interface Project {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  github?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Experience {
  company: string;
  position: string;
  duration: string;
  description: string[];
}

export interface Contact {
  email: string;
  github: string;
  linkedin: string;
}

export interface About {
  name: string;
  role: string;
  bio: string[];
}
