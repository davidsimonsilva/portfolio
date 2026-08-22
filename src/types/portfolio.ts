import { ReactNode } from 'react';

export interface ProjectMockupRow {
  label: string;
  value: string;
  color?: 'blue' | 'emerald' | 'purple' | 'amber';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  sourceUrl: string;
  liveUrl?: string;
  imageUrl?: string;
  tags: string[];
  mockupHeader: {
    icon: string;
    title: string;
    badge: string;
  };
  mockupRows: ProjectMockupRow[];
  mockupFooter: {
    left: string;
    right: string;
  };
}

export interface Job {
  id: string;
  role: string;
  company: string;
  website?: string;
  logoUrl?: string;
  duration: string;
  location: string;
  highlight: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  course: string;
  institution: string;
  website?: string;
  logoUrl?: string;
  duration: string;
  location: string;
  highlight: string;
  skills: string[];
  isCert?: boolean;
}

export interface SkillItem {
  name: string;
  logoUrl?: string;
  secondaryLogoUrl?: string;
  icon?: ReactNode;
  glowColor: string;
  brandColor: string;
  link: string;
  invertOnDark?: boolean;
}

export interface ContactInfoItem {
  name: string;
  value: string;
  url: string;
  iconName: 'mail' | 'linkedin' | 'github';
}

export interface NavItem {
  id: string;
  label: string;
}
