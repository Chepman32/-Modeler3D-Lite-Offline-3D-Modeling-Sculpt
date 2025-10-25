// Core Data Types

export interface Scene {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  nodes: Node[];
  camera: Camera;
  lighting: Lighting;
}

export interface Node {
  id: string;
  name: string;
  type: 'mesh' | 'light' | 'camera' | 'group';
  transform: Transform;
  mesh?: Mesh;
  material?: Material;
  children: Node[];
}

export interface Mesh {
  id: string;
  vertices: Float32Array;
  normals: Float32Array;
  uvs: Float32Array;
  indices: Uint32Array;
  primitiveType: 'cube' | 'sphere' | 'cylinder' | 'plane' | 'custom';
}

export interface Material {
  id: string;
  name: string;
  type: 'standard' | 'pbr' | 'unlit';
  albedo: Color;
  metallic: number;
  roughness: number;
  emissive?: Color;
  textureIds?: string[];
}

export interface Transform {
  position: Vector3;
  rotation: Quaternion;
  scale: Vector3;
}

export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface Quaternion {
  x: number;
  y: number;
  z: number;
  w: number;
}

export interface Color {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface Camera {
  fov: number;
  near: number;
  far: number;
  transform: Transform;
}

export interface Lighting {
  ambient: Color;
  directional: DirectionalLight[];
  point: PointLight[];
}

export interface DirectionalLight {
  direction: Vector3;
  color: Color;
  intensity: number;
}

export interface PointLight {
  position: Vector3;
  color: Color;
  intensity: number;
  radius: number;
}

// Project Types
export interface Project {
  id: string;
  name: string;
  thumbnail?: string;
  createdAt: string;
  updatedAt: string;
  sceneId: string;
  offline: boolean;
}

// Tool Types
export type ToolType =
  | 'select'
  | 'move'
  | 'rotate'
  | 'scale'
  | 'sculpt'
  | 'paint'
  | 'primitive'
  | 'boolean';

export interface Tool {
  type: ToolType;
  name: string;
  icon: string;
  isPro?: boolean;
}

export interface SculptBrush {
  id: string;
  name: string;
  type: 'push' | 'pull' | 'smooth' | 'flatten' | 'inflate' | 'grab';
  radius: number;
  strength: number;
  isPro?: boolean;
}

// Asset Types
export interface Asset {
  id: string;
  name: string;
  type: 'material' | 'texture' | 'model';
  preview?: string;
  data: any;
  isPro?: boolean;
}

// Export Types
export type ExportFormat = 'obj' | 'gltf' | 'glb';

export interface ExportOptions {
  format: ExportFormat;
  includeTextures: boolean;
  optimizeMesh: boolean;
  scale: number;
}

// IAP Types
export interface IAPProduct {
  productId: string;
  name: string;
  description: string;
  price: string;
  type: 'consumable' | 'non-consumable' | 'subscription';
}

export interface ProFeatures {
  unlocked: boolean;
  advancedBrushes: boolean;
  booleanOperations: boolean;
  premiumMaterials: boolean;
  unlimitedExports: boolean;
}

// UI Component Props
export interface AnimatedProps {
  onFocusTransition?: () => void;
  onPressScaleSpring?: () => void;
  onDismissSwipe?: () => void;
  onRevealFling?: () => void;
}

// Gesture Types
export type GestureType =
  | 'tap'
  | 'doubleTap'
  | 'longPress'
  | 'pressAndHold'
  | 'pan'
  | 'pinch'
  | 'rotate'
  | 'swipe'
  | 'edgeSwipe'
  | 'fling'
  | 'drag'
  | 'scroll'
  | 'hover';
