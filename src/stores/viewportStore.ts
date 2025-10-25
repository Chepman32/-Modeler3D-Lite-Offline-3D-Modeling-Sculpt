import {create} from 'zustand';
import {Camera, Transform} from '../types';

interface ViewportState {
  camera: Camera;
  gridVisible: boolean;
  axisVisible: boolean;
  wireframeMode: boolean;

  // Actions
  setCamera: (camera: Camera) => void;
  updateCameraTransform: (transform: Partial<Transform>) => void;
  toggleGrid: () => void;
  toggleAxis: () => void;
  toggleWireframe: () => void;
  resetCamera: () => void;
}

const defaultCamera: Camera = {
  fov: 60,
  near: 0.1,
  far: 1000,
  transform: {
    position: {x: 0, y: 5, z: 10},
    rotation: {x: 0, y: 0, z: 0, w: 1},
    scale: {x: 1, y: 1, z: 1},
  },
};

export const useViewportStore = create<ViewportState>(set => ({
  camera: defaultCamera,
  gridVisible: true,
  axisVisible: true,
  wireframeMode: false,

  setCamera: (camera: Camera) => set({camera}),

  updateCameraTransform: (transform: Partial<Transform>) =>
    set(state => ({
      camera: {
        ...state.camera,
        transform: {...state.camera.transform, ...transform},
      },
    })),

  toggleGrid: () => set(state => ({gridVisible: !state.gridVisible})),
  toggleAxis: () => set(state => ({axisVisible: !state.axisVisible})),
  toggleWireframe: () => set(state => ({wireframeMode: !state.wireframeMode})),

  resetCamera: () => set({camera: defaultCamera}),
}));
