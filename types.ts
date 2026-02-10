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

export interface SkillItem {
  name: string;
  category: 'automation' | 'backend' | 'tools' | 'languages';
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string; // Lucide icon name placeholder
}