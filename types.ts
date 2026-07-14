export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
  techStack: string[];
}

export type SkillCategory = 'ai-qa' | 'testing' | 'backend' | 'delivery';

export interface SkillItem {
  name: string;
  category: SkillCategory;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
  outcome: string;
  status: 'production' | 'delivered';
}

export interface ProofMetric {
  value: string;
  label: string;
}

export interface WorkflowStage {
  id: string;
  title: string;
  description: string;
  tools: string[];
}