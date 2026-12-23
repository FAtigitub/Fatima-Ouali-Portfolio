import { INITIAL_PROJECTS, SKILL_CATEGORIES, EXPERIENCE } from '../constants';
import { Project, SkillCategory, Experience } from '../types';

const STORAGE_KEY = 'fatima_portfolio_projects_v5';
const SKILLS_STORAGE_KEY = 'fatima_portfolio_skills_v5';
const EXPERIENCE_STORAGE_KEY = 'fatima_portfolio_experience_v5';

// Simulate database operations using LocalStorage
export const getProjects = async (): Promise<Project[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    // Seed initial data
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PROJECTS));
    return INITIAL_PROJECTS;
  }
  return JSON.parse(stored);
};

export const getSkills = async (): Promise<SkillCategory[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const stored = localStorage.getItem(SKILLS_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(SKILLS_STORAGE_KEY, JSON.stringify(SKILL_CATEGORIES));
    return SKILL_CATEGORIES;
  }
  return JSON.parse(stored);
};

export const updateSkills = async (skills: SkillCategory[]): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  localStorage.setItem(SKILLS_STORAGE_KEY, JSON.stringify(skills));
};

export const getExperience = async (): Promise<Experience[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const stored = localStorage.getItem(EXPERIENCE_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(EXPERIENCE_STORAGE_KEY, JSON.stringify(EXPERIENCE));
    return EXPERIENCE;
  }
  return JSON.parse(stored);
};

export const updateExperience = async (experience: Experience[]): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  localStorage.setItem(EXPERIENCE_STORAGE_KEY, JSON.stringify(experience));
};

export const getProjectById = async (id: string): Promise<Project | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const projects = await getProjects();
  return projects.find(p => p.id === id);
};

export const addProject = async (project: Omit<Project, 'id'>): Promise<Project> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const projects = await getProjects();
  const newProject: Project = {
    ...project,
    id: Date.now().toString(), // Simple ID generation
  };
  
  const updatedProjects = [newProject, ...projects];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProjects));
  return newProject;
};

export const updateProject = async (updatedProject: Project): Promise<Project> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const projects = await getProjects();
  const index = projects.findIndex(p => p.id === updatedProject.id);
  
  if (index !== -1) {
    projects[index] = updatedProject;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    return updatedProject;
  }
  throw new Error('Project not found');
};

export const deleteProject = async (id: string): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const projects = await getProjects();
  const filtered = projects.filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};