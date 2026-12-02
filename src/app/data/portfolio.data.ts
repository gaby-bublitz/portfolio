import { ContactLink, Project, SkillCategory } from '../models/portfolio.models';

export const SKILLS_DATA: SkillCategory[] = [
  {
    number: '01',
    title: 'Linguagens de programação',
    icon: 'code',
    skills: ['Java', 'JavaScript', 'TypeScript'],
  },
  {
    number: '02',
    title: 'Banco de dados',
    icon: 'database',
    skills: ['MySQL', 'PostgreSQL', 'Prisma'],
  },
  {
    number: '03',
    title: 'Desenvolvimento web',
    icon: 'globe',
    skills: ['Angular', 'HTML', 'CSS'],
  },
  {
    number: '04',
    title: 'Ferramentas e tecnologias',
    icon: 'wrench',
    skills: ['Git', 'GitHub', 'Figma', 'Docker'],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    number: '01',
    category: 'DESENVOLVIMENTO WEB',
    title: 'Meu próximo projeto',
    description: 'Um espaço reservado para novas ideias ganharem vida na web.',
    modalDescription:
      'Um espaço reservado para novas ideias ganharem vida na web. Este projeto ainda não foi publicado. Quando estiver pronto, os detalhes, o código e os resultados estarão aqui.',
    tags: ['Angular', 'TypeScript', 'CSS'],
    inProgress: true,
    icon: 'code',
    theme: 'pink',
  },
  {
    number: '02',
    category: 'DESENVOLVIMENTO JAVA',
    title: 'Bloco de ideias',
    description: 'Um espaço para explorar Java, resolver desafios e construir soluções.',
    modalDescription:
      'Um espaço para explorar Java, resolver desafios e construir soluções. Este projeto ainda não foi publicado. Quando estiver pronto, os detalhes, o código e os resultados estarão aqui.',
    tags: ['Java', 'PostgreSQL'],
    inProgress: true,
    icon: 'terminal',
    theme: 'blue',
  },
  {
    number: '03',
    category: 'EXPERIMENTOS & APRENDIZADO',
    title: 'Novas descobertas',
    description: 'Um espaço para experiências e descobertas no universo da tecnologia.',
    modalDescription:
      'Um espaço para experiências e descobertas no universo da tecnologia. Este projeto ainda não foi publicado. Quando estiver pronto, os detalhes, o código e os resultados estarão aqui.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    inProgress: true,
    icon: 'pickaxe',
    theme: 'green',
  },
];

export const CONTACTS_DATA: ContactLink[] = [
  {
    label: 'E-mail',
    icon: 'mail',
    statusText: 'Em breve',
  },
  {
    label: 'GitHub',
    icon: 'github',
    statusText: 'Em breve',
  },
  {
    label: 'LinkedIn',
    icon: 'linkedin',
    statusText: 'Em breve',
  },
  {
    label: 'Instagram',
    icon: 'instagram',
    statusText: 'Em breve',
  },
];