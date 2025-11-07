import { create } from 'zustand';
import { type Product, ProductService } from '@/services/product.service';

export type ProductState = {
  products: Product[];
  setProducts: (products: Product[]) => void;
  fetchProducts: () => Promise<Product[]>;
  createProduct: (product: Omit<Product, 'id'>) => Promise<Product>;
  updateProduct: (product: Product) => Promise<Product>;
  deleteProduct: (id: number) => Promise<void>;
};

const sandboxProducts: Product[] = [
  {
    id: 1,
    name: 'Sandbox Product 1',
    price: 10.0,
    description: 'This is a sandbox product for testing purposes.',
  },
  {
    id: 2,
    name: 'Sandbox Product 2',
    price: 20.0,
    description: 'This is another sandbox product for testing purposes.',
  },
];

export const useProductStore = create<ProductState>((set) => {
  const productService = new ProductService();

  return {
    products: [],
    fetchProducts: async () => {
      try {
        const products = await productService.getProducts();
        set({ products });
        return products;
      } catch (error) {
        console.error('Failed to fetch products:', error);
        set({ products: sandboxProducts });
        return sandboxProducts;
      }
    },
    setProducts: (products: Product[]) => set({ products }),
    createProduct: async (product: Omit<Product, 'id'>) => {
      set((state) => ({
        products: [...state.products, { ...product, id: Date.now() }],
      }));
      return { ...product, id: Date.now() };
    },
    updateProduct: async (product: Product) => {
      set((state) => ({
        products: state.products.map((p) => (p.id === product.id ? product : p)),
      }));
      return product;
    },
    deleteProduct: async (id: number) => {
      set((state) => ({
        products: state.products.filter((p) => p.id !== id),
      }));
    },
  };
});
