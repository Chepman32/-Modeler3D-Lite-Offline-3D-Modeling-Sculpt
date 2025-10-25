import {create} from 'zustand';
import {Tool, ToolType, SculptBrush} from '../types';

interface ToolState {
  currentTool: ToolType;
  tools: Tool[];
  currentBrush: SculptBrush | null;
  brushes: SculptBrush[];

  // Actions
  setCurrentTool: (tool: ToolType) => void;
  setCurrentBrush: (brush: SculptBrush | null) => void;
  updateBrushSettings: (settings: Partial<SculptBrush>) => void;
}

const defaultTools: Tool[] = [
  {type: 'select', name: 'Select', icon: 'cursor'},
  {type: 'move', name: 'Move', icon: 'arrows-alt'},
  {type: 'rotate', name: 'Rotate', icon: 'sync'},
  {type: 'scale', name: 'Scale', icon: 'expand'},
  {type: 'sculpt', name: 'Sculpt', icon: 'hand-rock'},
  {type: 'paint', name: 'Paint', icon: 'paint-brush', isPro: true},
  {type: 'primitive', name: 'Primitive', icon: 'cube'},
  {type: 'boolean', name: 'Boolean', icon: 'object-group', isPro: true},
];

const defaultBrushes: SculptBrush[] = [
  {id: '1', name: 'Push', type: 'push', radius: 0.5, strength: 0.5},
  {id: '2', name: 'Pull', type: 'pull', radius: 0.5, strength: 0.5},
  {id: '3', name: 'Smooth', type: 'smooth', radius: 0.5, strength: 0.5},
  {id: '4', name: 'Flatten', type: 'flatten', radius: 0.5, strength: 0.5, isPro: true},
  {id: '5', name: 'Inflate', type: 'inflate', radius: 0.5, strength: 0.5, isPro: true},
  {id: '6', name: 'Grab', type: 'grab', radius: 0.5, strength: 0.5, isPro: true},
];

export const useToolStore = create<ToolState>(set => ({
  currentTool: 'select',
  tools: defaultTools,
  currentBrush: null,
  brushes: defaultBrushes,

  setCurrentTool: (tool: ToolType) => set({currentTool: tool}),

  setCurrentBrush: (brush: SculptBrush | null) => set({currentBrush: brush}),

  updateBrushSettings: (settings: Partial<SculptBrush>) =>
    set(state => ({
      currentBrush: state.currentBrush ? {...state.currentBrush, ...settings} : null,
    })),
}));
