import RNFS from 'react-native-fs';
import {Project, Scene} from '../types';

const PROJECTS_DIR = `${RNFS.DocumentDirectoryPath}/projects`;
const SCENES_DIR = `${RNFS.DocumentDirectoryPath}/scenes`;

export const storage = {
  init: async () => {
    try {
      await RNFS.mkdir(PROJECTS_DIR);
      await RNFS.mkdir(SCENES_DIR);
    } catch (error) {
      console.error('Storage init error:', error);
    }
  },

  saveProject: async (project: Project) => {
    const path = `${PROJECTS_DIR}/${project.id}.json`;
    await RNFS.writeFile(path, JSON.stringify(project), 'utf8');
  },

  loadProject: async (id: string): Promise<Project | null> => {
    try {
      const path = `${PROJECTS_DIR}/${id}.json`;
      const content = await RNFS.readFile(path, 'utf8');
      return JSON.parse(content);
    } catch (error) {
      return null;
    }
  },

  deleteProject: async (id: string) => {
    const path = `${PROJECTS_DIR}/${id}.json`;
    await RNFS.unlink(path);
  },

  saveScene: async (scene: Scene) => {
    const path = `${SCENES_DIR}/${scene.id}.json`;
    await RNFS.writeFile(path, JSON.stringify(scene), 'utf8');
  },

  loadScene: async (id: string): Promise<Scene | null> => {
    try {
      const path = `${SCENES_DIR}/${id}.json`;
      const content = await RNFS.readFile(path, 'utf8');
      return JSON.parse(content);
    } catch (error) {
      return null;
    }
  },
};
