import { ExperienceItem, ProjectItem, SkillItem, SocialLink } from './types';
import { Linkedin, Github, Mail, Phone, MapPin } from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Umer Shahzad Dar",
  title: "Senior Tester Automation & Backend Developer",
  location: "Milan, Italy",
  email: "umersd1998@gmail.com",
  phone: "+39 3427240153",
  summary: "Test Automation Engineer with over 6 years of experience designing scalable QA frameworks. Currently expanding backend development skills with Node.js and TypeScript. Specialized in defining QA strategies, end-to-end testing, and CI/CD integration."
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Backend Developer',
    company: 'Subbyx',
    location: 'Milan',
    period: 'Dec 2025 – Present',
    description: 'Leading automation efforts while actively contributing to backend development in a monorepo environment. Focused on modernizing legacy logic and system architecture.',
    achievements: [
      'Spearheaded migration of hardcoded configs to AWS S3 with dedicated centralized APIs.',
      'Refactored legacy data patterns using efficient Prisma queries and S3 integrations.',
      'Modernized critical business logic, reducing technical debt and improving API performance.',
      'Balanced QA leadership with hands-on backend feature development.'
    ],
    techStack: ['TypeScript', 'Node.js', 'Prisma', 'AWS S3', 'MySQL']
  },
  {
    id: 'exp-2',
    role: 'QA Automation Engineer',
    company: 'Subbyx',
    location: 'Milan',
    period: 'Nov 2024 – Present',
    description: 'Architected the company’s entire QA ecosystem from scratch, ensuring high reliability through advanced monitoring and cross-platform testing.',
    achievements: [
      'Designed a comprehensive QA strategy and testing lifecycle for long-term scalability.',
      'Engineered a unified framework (Playwright + Appium) for seamless web & mobile execution.',
      'Implemented full-stack coverage: Frontend, Backend/API, Load, and Chaos testing.',
      'Integrated continuous testing via GitHub Actions and Elasticsearch Synthetic monitoring.'
    ],
    techStack: ['Playwright', 'Appium', 'WebdriverIO', 'GitHub Actions', 'k6', 'Elasticsearch']
  },
  {
    id: 'exp-3',
    role: 'QA Automation Engineer',
    company: 'Eidosmedia',
    location: 'Milan',
    period: 'Apr 2023 – Nov 2024',
    description: 'Designed a high-performance framework adopted as the corporate standard. Transitioned to a leadership role managing consultants in an Agile environment.',
    achievements: [
      'Engineered a custom Kotlin/Selenium/Cucumber solution replacing legacy licensed tools.',
      'Integrated Zephyr Enterprise with remote VMs for automated execution and reporting.',
      'Led migration from JavaScript to Kotlin, utilizing AI to optimize development speed.',
      'Resolved complex IFrame interaction challenges using native Windows DLL integrations.'
    ],
    techStack: ['Kotlin', 'Selenium', 'Cucumber', 'JUnit', 'Python', 'Zephyr', 'Gradle']
  },
  {
    id: 'exp-4',
    role: 'QA Automation Engineer',
    company: 'Spindox',
    location: 'Milan',
    period: 'Sep 2019 – Apr 2023',
    description: 'Core Automation role for high-profile Banking and Automotive clients (Intesa Sanpaolo, Ferrari, SIAE). Developed frameworks for mobile and web apps.',
    achievements: [
      'Co-engineered a Java-based Appium framework for Intesa Sanpaolo’s mobile banking apps.',
      'Built Jenkins pipelines and refactored ALM integration tools via reverse-engineered APIs.',
      'Executed API Stress Testing (JMeter) and Root Cause Analysis (Kibana).',
      'Developed custom productivity tools for API checking and automated defect migration.'
    ],
    techStack: ['Java', 'Appium', 'Cucumber', 'Katalon', 'JMeter', 'Jenkins', 'Kibana']
  }
];

export const SKILLS_DATA: SkillItem[] = [
  // Automation
  { name: 'Playwright', category: 'automation' },
  { name: 'Selenium', category: 'automation' },
  { name: 'Appium', category: 'automation' },
  { name: 'Cypress', category: 'automation' },
  { name: 'WebdriverIO', category: 'automation' },
  { name: 'Cucumber', category: 'automation' },
  { name: 'k6 (Load)', category: 'automation' },
  
  // Backend
  { name: 'Node.js', category: 'backend' },
  { name: 'TypeScript', category: 'backend' },
  { name: 'Prisma ORM', category: 'backend' },
  { name: 'SQL / MySQL', category: 'backend' },
  { name: 'REST APIs', category: 'backend' },
  
  // Languages
  { name: 'Java', category: 'languages' },
  { name: 'Kotlin', category: 'languages' },
  { name: 'Python', category: 'languages' },
  { name: 'JavaScript', category: 'languages' },
  { name: 'Groovy', category: 'languages' },

  // Tools & DevOps
  { name: 'GitHub Actions', category: 'tools' },
  { name: 'Jenkins', category: 'tools' },
  { name: 'AWS S3', category: 'tools' },
  { name: 'Elasticsearch', category: 'tools' },
  { name: 'Docker', category: 'tools' },
  { name: 'Postman', category: 'tools' },
  { name: 'Jira / Zephyr', category: 'tools' }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Unified QA Ecosystem',
    description: 'A monolithic automation framework consolidating Web (Playwright) and Mobile (Appium) testing into a single repository. Features shared utilities, unified reporting via Storybook, and seamless CI/CD integration.',
    tags: ['TypeScript', 'Playwright', 'Appium', 'GitHub Actions'],
    category: 'Framework Design'
  },
  {
    id: 'proj-2',
    title: 'Legacy Logic Migration',
    description: 'Backend initiative to move hardcoded system configurations to a dynamic AWS S3 architecture. Included designing centralized APIs and implementing Prisma for efficient data retrieval.',
    tags: ['Node.js', 'AWS S3', 'Prisma', 'Backend'],
    category: 'Backend Dev'
  },
  {
    id: 'proj-3',
    title: 'Enterprise Test Orchestrator',
    description: 'Custom Kotlin-based solution integrating Zephyr Enterprise with remote VMs. Automates test batch execution and results upload, replacing expensive legacy tooling.',
    tags: ['Kotlin', 'Selenium', 'Zephyr API', 'Vortex'],
    category: 'Tooling'
  },
  {
    id: 'proj-4',
    title: 'ALM Integration Utility',
    description: 'Reverse-engineered HP ALM APIs to build a custom Java synchronization tool. Automates result reporting from Jenkins pipelines to Quality Center, supporting v12 to v16 migration.',
    tags: ['Java', 'Reverse Engineering', 'REST API', 'Jenkins'],
    category: 'DevOps'
  }
];

export const CERTIFICATIONS = [
  "ISTQB Certified Tester Foundation Level (2022)",
  "CISCO IT Essentials (2018)"
];

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/umershahzaddar/', icon: Linkedin },
  { name: 'GitHub', url: 'https://github.com/umer279', icon: Github },
  { name: 'Email', url: `mailto:${PERSONAL_INFO.email}`, icon: Mail },
];
