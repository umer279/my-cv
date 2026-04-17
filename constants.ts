import { ExperienceItem, ProjectItem, SkillItem, SocialLink } from './types';
import { Linkedin, Github, Mail, Phone, MapPin } from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Umer Shahzad Dar",
  title: "Senior Tester Automation",
  location: "Milan, Italy",
  email: "umersd1998@gmail.com",
  phone: "+39 3427240153",
  summary: "Results-oriented Test Automation Engineer with over 6 years of experience building scalable QA frameworks for fast-paced startups. I define QA strategy from scratch, implement end-to-end, backend, load, and chaos testing, and integrate automation into CI/CD while advancing backend development in Node.js and TypeScript."
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Backend Developer',
    company: 'Subbyx',
    location: 'Milan',
    period: 'Dec 2025 – Present',
    description: 'While leading automation efforts, I collaborate with the backend team in a monorepo and deliver modernization initiatives that improve architecture, security, and scalability.',
    achievements: [
      'Spearheaded migration of hardcoded configurations to AWS S3 with dedicated APIs for centralized retrieval and real-time updates.',
      'Replaced legacy data management patterns with Prisma queries and S3 API integrations, improving maintainability and security.',
      'Refactored critical business logic with senior engineers, reducing technical debt and improving API performance.',
      'Balanced QA leadership with hands-on backend delivery to raise overall product quality.'
    ],
    techStack: ['TypeScript', 'Node.js', 'Prisma', 'AWS S3', 'MySQL']
  },
  {
    id: 'exp-2',
    role: 'QA Automation Engineer',
    company: 'Subbyx',
    location: 'Milan',
    period: 'Nov 2024 – Present',
    description: 'As Senior Test Automation Engineer, I architected the QA ecosystem from scratch and built an AI-augmented SDLC that automates planning, execution, and failure triage across web and mobile.',
    achievements: [
      'Designed a full QA strategy with an AI-native stack (Cursor, Atlassian-MCP), reducing manual planning overhead by 40%.',
      'Implemented Playwright-CLI agent workflows for autonomous triage, root-cause analysis, and Jira bug creation via Atlassian-MCP.',
      'Engineered a unified cross-platform framework (Playwright + Appium) for web and mobile execution from a single test definition.',
      'Established full-stack coverage across frontend, backend/API, load, and chaos testing.',
      'Integrated continuous testing with GitHub Actions and production observability with Elasticsearch Synthetic monitoring.',
      'Built automated reporting aligned with Storybook to keep Design, Dev, and QA synchronized.'
    ],
    techStack: ['Cursor', 'Playwright-CLI', 'Atlassian-MCP', 'TypeScript', 'Node.js', 'Playwright', 'Appium', 'WebdriverIO', 'GitHub Actions', 'Grafana k6', 'Elasticsearch']
  },
  {
    id: 'exp-3',
    role: 'QA Automation Engineer',
    company: 'Eidosmedia',
    location: 'Milan',
    period: 'Apr 2023 – Nov 2024',
    description: 'Designed and built a high-performance automation framework adopted as the company standard and delivered to external clients. Later led consultants and end-to-end testing in Agile delivery.',
    achievements: [
      'Engineered a custom Kotlin/Selenium/JUnit/Cucumber framework that replaced licensed legacy tools for internal and B2B usage.',
      'Spearheaded migration of 700+ automated scenarios from JavaScript to Kotlin with AI assistance to accelerate delivery and improve type safety.',
      'Integrated Zephyr Enterprise with remote VMs via Vortex and batch scripts to automate execution and result upload.',
      'Solved complex iFrame interaction issues using native Windows DLL integrations.',
      'Led consultant planning and execution through daily Agile coordination.'
    ],
    techStack: ['Kotlin', 'Gradle', 'Selenium', 'Cucumber', 'JUnit', 'Python', 'Zephyr', 'GitHub Copilot', 'ChatGPT']
  },
  {
    id: 'exp-4',
    role: 'QA Automation Engineer',
    company: 'Spindox',
    location: 'Milan',
    period: 'Sep 2019 – Apr 2023',
    description: 'Grew from Junior Tester to core Automation Engineer for high-profile Banking and Automotive clients, delivering end-to-end frameworks and custom QA tooling across mobile and web.',
    achievements: [
      'Co-engineered a Java/Appium/Cucumber mobile framework using Page Object Pattern for Intesa Sanpaolo Android and iOS banking apps.',
      'Built Jenkins pipelines and refactored a Java ALM integration utility from v12 to v16 by reverse-engineering APIs with Postman.',
      'Executed API stress testing with JMeter and used Kibana analysis for root-cause diagnostics during UAT.',
      'Developed internal tools: Java API pre-checker, Python reporting/data validation scripts, and JavaScript ALM-to-Jira defect migration utility.',
      'Delivered automation and UAT support for Ferrari, Banca5, and SIAE while mentoring junior apprentices.'
    ],
    techStack: ['Java', 'JavaScript', 'Python', 'Groovy', 'Appium', 'Cucumber', 'Selenium', 'Katalon', 'UFT (VB)', 'Jenkins', 'ALM', 'Postman', 'JMeter', 'Kibana', 'Sauce Labs', 'SpiraTest', 'Jira']
  }
];

export const SKILLS_DATA: SkillItem[] = [
  // Automation
  { name: 'Playwright', category: 'automation' },
  { name: 'Selenium', category: 'automation' },
  { name: 'Appium', category: 'automation' },
  { name: 'WebdriverIO', category: 'automation' },
  { name: 'Cucumber', category: 'automation' },
  { name: 'REST Assured', category: 'automation' },
  { name: 'TestNG', category: 'automation' },
  { name: 'JMeter', category: 'automation' },
  { name: 'Grafana k6', category: 'automation' },
  { name: 'Chaos Testing', category: 'automation' },
  
  // Backend
  { name: 'Node.js', category: 'backend' },
  { name: 'TypeScript', category: 'backend' },
  { name: 'Fastify', category: 'backend' },
  { name: 'Prisma', category: 'backend' },
  { name: 'SQL', category: 'backend' },
  { name: 'Database Management', category: 'backend' },
  { name: 'RESTful API Development', category: 'backend' },
  
  // Languages
  { name: 'Java', category: 'languages' },
  { name: 'Kotlin', category: 'languages' },
  { name: 'TypeScript', category: 'languages' },
  { name: 'C#', category: 'languages' },
  { name: 'Python', category: 'languages' },
  { name: 'JavaScript', category: 'languages' },
  { name: 'Groovy', category: 'languages' },
  { name: 'Visual Basic', category: 'languages' },

  // Tools & DevOps
  { name: 'Cursor', category: 'tools' },
  { name: 'Playwright-CLI', category: 'tools' },
  { name: 'Atlassian-MCP', category: 'tools' },
  { name: 'Gemini', category: 'tools' },
  { name: 'Copilot', category: 'tools' },
  { name: 'GitHub Actions', category: 'tools' },
  { name: 'Jenkins', category: 'tools' },
  { name: 'Docker', category: 'tools' },
  { name: 'AWS/GCP', category: 'tools' },
  { name: 'AWS S3', category: 'tools' },
  { name: 'Postman', category: 'tools' },
  { name: 'Elasticsearch', category: 'tools' },
  { name: 'HP ALM', category: 'tools' },
  { name: 'SpiraTest', category: 'tools' },
  { name: 'Zephyr', category: 'tools' },
  { name: 'Jira', category: 'tools' }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Agentic Failure Triage Pipeline',
    description: 'Designed AI-agent workflows that triage Playwright failures, perform root-cause analysis, and open high-context Jira tickets through Atlassian-MCP, significantly reducing manual debugging overhead.',
    tags: ['Cursor', 'Playwright-CLI', 'Atlassian-MCP', 'Jira'],
    category: 'AI QA Ops'
  },
  {
    id: 'proj-2',
    title: 'Cross-Platform QA Framework',
    description: 'Engineered a unified automation framework using Playwright and Appium, enabling a single test definition to execute across web and mobile platforms with shared reporting and CI workflows.',
    tags: ['Playwright', 'Appium', 'WebdriverIO', 'GitHub Actions'],
    category: 'Framework Design'
  },
  {
    id: 'proj-3',
    title: 'Backend Modernization on Subbyx',
    description: 'Led migration of hardcoded business configurations to AWS S3 and redesigned access layers with Prisma-powered APIs, improving maintainability, security, and scalability in a monorepo backend.',
    tags: ['Node.js', 'TypeScript', 'Prisma', 'AWS S3'],
    category: 'Backend Dev'
  },
  {
    id: 'proj-4',
    title: 'Enterprise Framework Migration',
    description: 'Migrated 700+ automation scenarios from JavaScript to Kotlin and operationalized enterprise test orchestration via Zephyr + VM execution, accelerating delivery and reducing tooling costs.',
    tags: ['Kotlin', 'Selenium', 'Zephyr', 'ChatGPT'],
    category: 'Tooling'
  }
];

export const CERTIFICATIONS = [
  "ISTQB Certified Tester Foundation Level (2022)",
  "CISCO IT Essentials (2018)"
];

export const LANGUAGES = [
  "Italian (Native)",
  "English (Professional - B2)"
];

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/umershahzaddar/', icon: Linkedin },
  { name: 'GitHub', url: 'https://github.com/umer279', icon: Github },
  { name: 'Email', url: `mailto:${PERSONAL_INFO.email}`, icon: Mail },
];
