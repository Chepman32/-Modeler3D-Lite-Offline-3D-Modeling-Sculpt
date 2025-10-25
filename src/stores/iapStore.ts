import {create} from 'zustand';
import {ProFeatures, IAPProduct} from '../types';

interface IAPState {
  proFeatures: ProFeatures;
  products: IAPProduct[];
  isLoading: boolean;

  // Actions
  loadProducts: () => Promise<void>;
  purchaseProduct: (productId: string) => Promise<void>;
  restorePurchases: () => Promise<void>;
  unlockProFeatures: () => void;
}

export const useIAPStore = create<IAPState>(set => ({
  proFeatures: {
    unlocked: false,
    advancedBrushes: false,
    booleanOperations: false,
    premiumMaterials: false,
    unlimitedExports: false,
  },
  products: [],
  isLoading: false,

  loadProducts: async () => {
    set({isLoading: true});
    // TODO: Implement react-native-iap
    const mockProducts: IAPProduct[] = [
      {
        productId: 'modeler3d.pro',
        name: 'Modeler3D Pro',
        description: 'Unlock all pro features',
        price: '$9.99',
        type: 'non-consumable',
      },
    ];
    set({products: mockProducts, isLoading: false});
  },

  purchaseProduct: async (productId: string) => {
    set({isLoading: true});
    // TODO: Implement purchase flow
    await new Promise(resolve => setTimeout(resolve, 1000));
    set({isLoading: false});
  },

  restorePurchases: async () => {
    set({isLoading: true});
    // TODO: Implement restore
    await new Promise(resolve => setTimeout(resolve, 1000));
    set({isLoading: false});
  },

  unlockProFeatures: () =>
    set({
      proFeatures: {
        unlocked: true,
        advancedBrushes: true,
        booleanOperations: true,
        premiumMaterials: true,
        unlimitedExports: true,
      },
    }),
}));
