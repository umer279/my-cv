import { ExperienceItem, ProjectItem, ProofMetric, SkillItem, WorkflowStage } from './types';
import { Linkedin, Github, Mail } from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Umer Shahzad Dar",
  title: "Senior Test Automation Engineer",
  location: "Milan, Italy",
  email: "umersd1998@gmail.com",
  phone: "+39 3427240153",
  summary: "I engineer reliable software through scalable test architecture, AI-assisted quality workflows, and hands-on backend development. Across more than six years, I have built automation ecosystems from scratch, embedded them into CI/CD, and expanded coverage from browser and mobile journeys to APIs, load, chaos, and production monitoring.",
  availability: "Open to senior individual-contributor roles in quality engineering, AI-augmented testing, and test infrastructure."
};

export const PROOF_METRICS: ProofMetric[] = [
  { value: '6+', label: 'years engineering quality' },
  { value: '700+', label: 'tests migrated with AI' },
  { value: '40%', label: 'less manual test planning' },
  { value: 'Web · Mobile · API', label: 'full-stack coverage' },
];

export const QA_WORKFLOW: WorkflowStage[] = [
  {
    id: 'plan',
    title: 'Plan',
    description: 'Agents turn product context into risk-based scenarios and edge cases.',
    tools: ['Cursor', 'Prompt Engineering'],
  },
  {
    id: 'execute',
    title: 'Execute',
    description: 'Unified automation validates web, mobile, API, load, and resilience paths.',
    tools: ['Playwright', 'Appium', 'k6'],
  },
  {
    id: 'triage',
    title: 'Diagnose',
    description: 'AI workflows inspect failures, isolate probable causes, and preserve evidence.',
    tools: ['Playwright-CLI', 'Elasticsearch'],
  },
  {
    id: 'report',
    title: 'Act',
    description: 'High-context defects and quality signals flow directly into delivery systems.',
    tools: ['Atlassian-MCP', 'Jira', 'GitHub Actions'],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Backend Developer',
    company: 'Subbyx',
    location: 'Milan',
    period: 'Dec 2025 – Present',
    description: 'Contribute hands-on backend changes inside a TypeScript monorepo, modernizing legacy business logic and data access while continuing to strengthen product quality.',
    achievements: [
      'Spearheaded migration of hardcoded configurations to AWS S3 with dedicated APIs for centralized retrieval and real-time updates.',
      'Replaced legacy data management patterns with Prisma queries and S3 API integrations, improving maintainability and security.',
      'Refactored critical business logic with senior engineers, reducing technical debt and improving API performance.',
      'Applied a quality-engineering perspective to backend changes through safer data flows, testability, and maintainable interfaces.'
    ],
    techStack: ['TypeScript', 'Node.js', 'Prisma', 'AWS S3', 'MySQL']
  },
  {
    id: 'exp-2',
    role: 'QA Automation Engineer',
    company: 'Subbyx',
    location: 'Milan',
    period: 'Nov 2024 – Present',
    description: 'Architected the company’s QA ecosystem from scratch and built an AI-augmented testing lifecycle spanning planning, execution, failure triage, and production feedback.',
    achievements: [
      'Designed a risk-based QA strategy and AI-native stack with Cursor and Atlassian-MCP, reducing manual planning overhead by 40%.',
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
    description: 'Designed and shipped a high-performance automation framework that became the company standard and a reusable testing asset for external clients.',
    achievements: [
      'Engineered a custom Kotlin/Selenium/JUnit/Cucumber framework that replaced licensed legacy tools for internal and B2B usage.',
      'Spearheaded migration of 700+ automated scenarios from JavaScript to Kotlin with AI assistance to accelerate delivery and improve type safety.',
      'Integrated Zephyr Enterprise with remote VMs via Vortex and batch scripts to automate execution and result upload.',
      'Solved complex iFrame interaction issues using native Windows DLL integrations.',
      'Acted as the technical reference for framework design, clean automation code, and maintainable test suites.'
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
      'Delivered automation and UAT tooling for Ferrari, Banca5, and SIAE across mobile, web, and defect-management workflows.'
    ],
    techStack: ['Java', 'JavaScript', 'Python', 'Groovy', 'Appium', 'Cucumber', 'Selenium', 'Katalon', 'UFT (VB)', 'Jenkins', 'ALM', 'Postman', 'JMeter', 'Kibana', 'Sauce Labs', 'SpiraTest', 'Jira']
  }
];

export const SKILLS_DATA: SkillItem[] = [
  { name: 'Cursor', category: 'ai-qa' },
  { name: 'Playwright-CLI', category: 'ai-qa' },
  { name: 'Atlassian-MCP', category: 'ai-qa' },
  { name: 'AI Failure Triage', category: 'ai-qa' },
  { name: 'Self-Healing Workflows', category: 'ai-qa' },
  { name: 'Prompt Engineering', category: 'ai-qa' },
  { name: 'ChatGPT', category: 'ai-qa' },
  { name: 'GitHub Copilot', category: 'ai-qa' },

  { name: 'Playwright', category: 'testing' },
  { name: 'Selenium', category: 'testing' },
  { name: 'Appium', category: 'testing' },
  { name: 'WebdriverIO', category: 'testing' },
  { name: 'Cucumber', category: 'testing' },
  { name: 'REST Assured', category: 'testing' },
  { name: 'JMeter', category: 'testing' },
  { name: 'Grafana k6', category: 'testing' },
  { name: 'E2E / API Testing', category: 'testing' },
  { name: 'Load / Chaos Testing', category: 'testing' },

  { name: 'Node.js', category: 'backend' },
  { name: 'TypeScript', category: 'backend' },
  { name: 'Fastify', category: 'backend' },
  { name: 'Prisma', category: 'backend' },
  { name: 'SQL', category: 'backend' },
  { name: 'Database Management', category: 'backend' },
  { name: 'RESTful API Development', category: 'backend' },

  { name: 'GitHub Actions', category: 'delivery' },
  { name: 'Jenkins', category: 'delivery' },
  { name: 'Docker', category: 'delivery' },
  { name: 'AWS / GCP', category: 'delivery' },
  { name: 'Elasticsearch', category: 'delivery' },
  { name: 'Kibana', category: 'delivery' },
  { name: 'Postman', category: 'delivery' },
  { name: 'Jira / Zephyr', category: 'delivery' },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Agentic Failure Triage Pipeline',
    description: 'Designed AI-agent workflows that triage Playwright failures, perform root-cause analysis, and open high-context Jira tickets through Atlassian-MCP, significantly reducing manual debugging overhead.',
    tags: ['Cursor', 'Playwright-CLI', 'Atlassian-MCP', 'Jira'],
    category: 'AI QA Ops',
    outcome: 'Autonomous evidence-to-ticket workflow',
    status: 'production',
  },
  {
    id: 'proj-2',
    title: 'Cross-Platform QA Framework',
    description: 'Engineered a unified automation framework using Playwright and Appium, enabling a single test definition to execute across web and mobile platforms with shared reporting and CI workflows.',
    tags: ['Playwright', 'Appium', 'WebdriverIO', 'GitHub Actions'],
    category: 'Framework Design',
    outcome: 'One definition across web and mobile',
    status: 'production',
  },
  {
    id: 'proj-3',
    title: 'Backend Modernization on Subbyx',
    description: 'Migrated hardcoded business configurations to AWS S3 and redesigned access layers with Prisma-powered APIs, improving maintainability, security, and scalability in a monorepo backend.',
    tags: ['Node.js', 'TypeScript', 'Prisma', 'AWS S3'],
    category: 'Backend Dev',
    outcome: 'Centralized, maintainable configuration APIs',
    status: 'delivered',
  },
  {
    id: 'proj-4',
    title: 'Enterprise Framework Migration',
    description: 'Migrated 700+ automation scenarios from JavaScript to Kotlin and operationalized enterprise test orchestration via Zephyr + VM execution, accelerating delivery and reducing tooling costs.',
    tags: ['Kotlin', 'Selenium', 'Zephyr', 'ChatGPT'],
    category: 'Tooling',
    outcome: '700+ scenarios moved to a type-safe stack',
    status: 'delivered',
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
