export type ProjectCategory = 'fullstack' | 'backend' | 'frontend';

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  category: ProjectCategory;
  githubUrl?: string;
  liveUrl?: string;
  privateDemo?: boolean;
}