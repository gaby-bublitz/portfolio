export interface SkillCategory {
  number: string;
  title: string;
  icon: 'code' | 'database' | 'globe' | 'wrench';
  skills: string[];
}

export interface Project {
  number: string;
  category: string;
  title: string;
  description: string;
  modalDescription: string;
  tags: string[];
  inProgress: boolean;
  icon: 'code' | 'terminal' | 'pickaxe';
  theme: 'pink' | 'blue' | 'green';
  link?: string;
}

export interface ContactLink {
  label: string;
  icon: 'mail' | 'github' | 'linkedin' | 'instagram';
  statusText: string;
  url?: string;
}