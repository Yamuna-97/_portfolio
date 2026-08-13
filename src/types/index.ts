export interface Project {
  id: string;
  number: string;
  title: string;
  category: 'AI/ML' | 'Web' | 'Vision' | 'Security';
  categoryLabel: string;
  description: string;
  role?: string;
  year?: string;
  tags?: {
    name: string;
    variant?: 'primary' | 'secondary' | 'neutral' | 'accent';
  }[];
  techStack?: {
    name: string;
    variant?: 'primary' | 'secondary' | 'neutral';
  }[];
  githubUrl?: string;
  demoUrl?: string;
  image?: string;
  altText?: string;
}

export interface SkillItem {
  name: string;
  level?: number;
  highlight?: boolean;
  icon?: string;
  description?: string;
}

export interface SkillCategory {
  id: string;
  blockId: string;
  title: string;
  icon?: string;
  type?: 'chips' | 'meters' | 'list' | 'grid';
  accentColor?: string;
  skills: SkillItem[];
}

export interface PersonalInfo {
  name: string;
  handle: string;
  title: string;
  tagline: string;
  location: string;
  degree: string;
  aboutText: string[];
  terminalData: {
    name: string;
    role: string;
    focus: string;
    status: string;
  };
}
