import {create} from 'zustand';
import {Project, Scene} from '../types';

interface ProjectState {
  projects: Project[];
  currentProject: Project | null;
  currentScene: Scene | null;

  // Actions
  loadProjects: () => Promise<void>;
  createProject: (name: string) => Promise<Project>;
  deleteProject: (id: string) => Promise<void>;
  setCurrentProject: (project: Project | null) => void;
  setCurrentScene: (scene: Scene | null) => void;
  updateProject: (id: string, updates: Partial<Project>) => Promise<void>;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  currentProject: null,
  currentScene: null,

  loadProjects: async () => {
    // TODO: Load from WatermelonDB
    const mockProjects: Project[] = [
      {
        id: '1',
        name: 'My First Model',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        sceneId: 'scene-1',
        offline: true,
      },
    ];
    set({projects: mockProjects});
  },

  createProject: async (name: string) => {
    const newProject: Project = {
      id: Date.now().toString(),
      name,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      sceneId: `scene-${Date.now()}`,
      offline: true,
    };
    set(state => ({projects: [...state.projects, newProject]}));
    return newProject;
  },

  deleteProject: async (id: string) => {
    set(state => ({
      projects: state.projects.filter(p => p.id !== id),
    }));
  },

  setCurrentProject: (project: Project | null) => {
    set({currentProject: project});
  },

  setCurrentScene: (scene: Scene | null) => {
    set({currentScene: scene});
  },

  updateProject: async (id: string, updates: Partial<Project>) => {
    set(state => ({
      projects: state.projects.map(p =>
        p.id === id ? {...p, ...updates, updatedAt: new Date().toISOString()} : p,
      ),
    }));
  },
}));
