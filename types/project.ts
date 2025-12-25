export interface Project {
  id: string;
  title: string;
  description: string;
  type: string;
  thumbnail?: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  isFeatured: boolean;
  createdAt: string;
  author: {
    name: string;
    image?: string;
  };
}

export interface ProjectCardProps {
  project: Project;
}
