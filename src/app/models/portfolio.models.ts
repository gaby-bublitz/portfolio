export interface SkillCategory {
  number: string;
  title: string;
  icon: 'code' | 'database' | 'globe' | 'wrench';
  skills: string[];
}