import {create} from 'zustand';
import {Asset} from '../types';

interface AssetState {
  materials: Asset[];
  textures: Asset[];
  models: Asset[];

  // Actions
  loadAssets: () => Promise<void>;
  addAsset: (asset: Asset) => void;
  removeAsset: (id: string) => void;
}

export const useAssetStore = create<AssetState>(set => ({
  materials: [],
  textures: [],
  models: [],

  loadAssets: async () => {
    // TODO: Load from local storage
    const mockMaterials: Asset[] = [
      {
        id: '1',
        name: 'Default',
        type: 'material',
        data: {albedo: {r: 0.8, g: 0.8, b: 0.8, a: 1}},
      },
      {
        id: '2',
        name: 'Metal',
        type: 'material',
        data: {albedo: {r: 0.7, g: 0.7, b: 0.7, a: 1}, metallic: 1},
        isPro: true,
      },
    ];
    set({materials: mockMaterials});
  },

  addAsset: (asset: Asset) =>
    set(state => {
      const key = `${asset.type}s` as 'materials' | 'textures' | 'models';
      return {[key]: [...state[key], asset]};
    }),

  removeAsset: (id: string) =>
    set(state => ({
      materials: state.materials.filter(a => a.id !== id),
      textures: state.textures.filter(a => a.id !== id),
      models: state.models.filter(a => a.id !== id),
    })),
}));
