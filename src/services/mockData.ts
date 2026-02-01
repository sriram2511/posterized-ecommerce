import type {
  Product,
  ProductFilters,
  ProductResponse,
  Collection,
} from '../types';
import productsData from '../data/products.json';
import collectionsData from '../data/collections.json';

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

class MockDataService {
  private products: Product[];
  private collections: Collection[];

  constructor() {
    // Parse dates from JSON
    this.products = productsData.map((p) => ({
      ...p,
      createdAt: new Date(p.createdAt),
      updatedAt: new Date(p.updatedAt),
    })) as Product[];

    this.collections = collectionsData as Collection[];
  }

  // Get all products with optional filters
  async getProducts(filters?: ProductFilters): Promise<ProductResponse> {
    await delay(300); // Simulate network delay

    let filtered = [...this.products];

    // Apply collection filter
    if (filters?.collection) {
      filtered = filtered.filter((p) => p.collection === filters.collection);
    }

    // Apply search filter
    if (filters?.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower) ||
          p.tags.some((tag) => tag.toLowerCase().includes(searchLower))
      );
    }

    // Apply price range filter
    if (filters?.priceMin !== undefined) {
      filtered = filtered.filter((p) => {
        const price = p.onSale && p.salePrice ? p.salePrice : p.price;
        return price >= filters.priceMin!;
      });
    }

    if (filters?.priceMax !== undefined) {
      filtered = filtered.filter((p) => {
        const price = p.onSale && p.salePrice ? p.salePrice : p.price;
        return price <= filters.priceMax!;
      });
    }

    // Apply type filter
    if (filters?.type) {
      filtered = filtered.filter((p) => p.type === filters.type);
    }

    // Pagination
    const page = filters?.page || 1;
    const limit = filters?.limit || 12;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filtered.slice(startIndex, endIndex);

    return {
      products: paginatedProducts,
      total: filtered.length,
      page,
    };
  }

  // Get single product by ID
  async getProductById(id: string): Promise<Product | null> {
    await delay(200);
    return this.products.find((p) => p.id === id) || null;
  }

  // Get all collections
  async getCollections(): Promise<Collection[]> {
    await delay(100);
    return this.collections;
  }

  // Get featured products
  async getFeaturedProducts(): Promise<Product[]> {
    await delay(200);
    return this.products.filter((p) => p.featured);
  }

  // Get products on sale
  async getSaleProducts(): Promise<Product[]> {
    await delay(200);
    return this.products.filter((p) => p.onSale);
  }

  // Get products by collection
  async getProductsByCollection(collectionSlug: string): Promise<Product[]> {
    await delay(250);
    return this.products.filter((p) => p.collection === collectionSlug);
  }

  // Search products
  async searchProducts(query: string): Promise<Product[]> {
    await delay(300);
    const searchLower = query.toLowerCase();
    return this.products.filter(
      (p) =>
        p.title.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower) ||
        p.tags.some((tag) => tag.toLowerCase().includes(searchLower))
    );
  }
}

// Export singleton instance
export const mockDataService = new MockDataService();
