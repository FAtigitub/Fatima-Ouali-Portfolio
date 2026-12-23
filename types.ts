import React from 'react';

export interface ProjectStep {
  title: string;
  detail: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  detailedOverview?: string[];
  features?: string[];
  architectureSteps?: ProjectStep[];
  reliability?: string[];
  technologies: string[];
  imageUrl?: string;
  liveDemoUrl?: string;
  sourceCodeUrl?: string;
  category: 'AI/ML' | 'Web Dev' | 'AI Automation' | 'Mobile';
  role?: string;
  focus?: string;
}

export interface Skill {
  name: string;
  proficiency: number; // 0-100
  icon?: React.ReactNode;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Experience {
  company: string;
  role: string;
  employmentType: 'Full-Time' | 'Internship';
  duration: string;
  summary?: string;
  description: string[];
}

export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
}