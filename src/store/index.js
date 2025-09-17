import { create } from 'zustand'

export const useAppStore = create((set, get) => ({
  // User state
  user: null,
  isAuthenticated: false,
  subscriptionTier: 'starter',
  
  // Stores
  stores: [
    {
      storeId: '1',
      storeName: 'My Creative Store',
      domain: 'mycreativestore.convertflow.app',
      theme: 'modern',
      isHeadless: true,
      createdAt: new Date().toISOString(),
    }
  ],
  currentStore: null,
  
  // Products
  products: [
    {
      productId: '1',
      storeId: '1',
      name: 'Premium Art Print',
      description: 'High-quality art print perfect for your space',
      price: 29.99,
      images: ['/api/placeholder/300/300'],
      inventory: 50,
    },
    {
      productId: '2',
      storeId: '1',
      name: 'Digital Artwork Bundle',
      description: 'Collection of digital artworks for instant download',
      price: 19.99,
      images: ['/api/placeholder/300/300'],
      inventory: 999,
    }
  ],
  
  // Pages/Components for builder
  pages: [],
  builderComponents: [
    { id: 'hero', name: 'Hero Section', category: 'sections', icon: 'Layout' },
    { id: 'product-grid', name: 'Product Grid', category: 'commerce', icon: 'Grid3X3' },
    { id: 'testimonials', name: 'Testimonials', category: 'social-proof', icon: 'Quote' },
    { id: 'newsletter', name: 'Newsletter', category: 'marketing', icon: 'Mail' },
    { id: 'button', name: 'Button', category: 'elements', icon: 'MousePointer' },
    { id: 'text', name: 'Text Block', category: 'elements', icon: 'Type' },
    { id: 'image', name: 'Image', category: 'elements', icon: 'Image' },
  ],
  
  // A/B Tests
  abTests: [
    {
      testId: '1',
      storeId: '1',
      element: 'CTA Button Color',
      variants: ['Blue', 'Orange', 'Green'],
      status: 'running',
      startDate: new Date().toISOString(),
      conversions: { 'Blue': 24, 'Orange': 31, 'Green': 19 },
      visitors: { 'Blue': 320, 'Orange': 315, 'Green': 298 }
    }
  ],
  
  // Social Channels
  socialChannels: [
    {
      channelId: '1',
      storeId: '1',
      platform: 'Instagram',
      connected: false,
      syncStatus: 'pending'
    },
    {
      channelId: '2',
      storeId: '1',
      platform: 'Facebook',
      connected: true,
      syncStatus: 'synced'
    }
  ],
  
  // Templates
  templates: [
    {
      id: '1',
      name: 'Modern Minimalist',
      category: 'Fashion',
      preview: '/api/placeholder/400/300',
      isPremium: false
    },
    {
      id: '2',
      name: 'Bold Creative',
      category: 'Art & Design',
      preview: '/api/placeholder/400/300',
      isPremium: true
    },
    {
      id: '3',
      name: 'Clean Professional',
      category: 'Business',
      preview: '/api/placeholder/400/300',
      isPremium: false
    }
  ],
  
  // Actions
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setCurrentStore: (store) => set({ currentStore: store }),
  addStore: (store) => set((state) => ({ stores: [...state.stores, store] })),
  updateStore: (storeId, updates) => set((state) => ({
    stores: state.stores.map(store => 
      store.storeId === storeId ? { ...store, ...updates } : store
    )
  })),
  addProduct: (product) => set((state) => ({ products: [...state.products, product] })),
  updateProduct: (productId, updates) => set((state) => ({
    products: state.products.map(product => 
      product.productId === productId ? { ...product, ...updates } : product
    )
  })),
  addABTest: (test) => set((state) => ({ abTests: [...state.abTests, test] })),
  updateABTest: (testId, updates) => set((state) => ({
    abTests: state.abTests.map(test => 
      test.testId === testId ? { ...test, ...updates } : test
    )
  })),
  connectSocialChannel: (channelId) => set((state) => ({
    socialChannels: state.socialChannels.map(channel =>
      channel.channelId === channelId 
        ? { ...channel, connected: true, syncStatus: 'synced' }
        : channel
    )
  })),
}))