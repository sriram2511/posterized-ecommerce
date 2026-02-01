// Product Types
export interface Product {
  id: string;
  title: string;
  description: string;
  collection: string;
  type: 'poster' | 'set' | 'sticker' | 'collage';
  pieceCount?: number;
  images: string[];
  price: number;
  salePrice?: number;
  onSale: boolean;
  sizes: Size[];
  stockQuantity: number;
  featured: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Size {
  name: string;
  price: number;
  available: boolean;
}

// Cart Types
export interface Cart {
  id: string;
  sessionId: string;
  userId?: string;
  items: CartItem[];
  total: number;
  itemCount: number;
  createdAt: Date;
  updatedAt: Date;
  expiresAt: Date;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  size: string;
  customization?: {
    imageUrl: string;
    imageId: string;
  };
  price: number;
  subtotal: number;
}

// Order Types
export interface Order {
  id: string;
  orderId: string;
  trackingId: string;
  userId?: string;
  items: OrderItem[];
  shippingAddress: Address;
  contactInfo: {
    name: string;
    phone: string;
    email: string;
  };
  paymentMethod: 'prepaid' | 'cod';
  paymentStatus: 'pending' | 'completed' | 'failed';
  paymentDetails?: {
    transactionId: string;
    gateway: string;
    amount: number;
  };
  subtotal: number;
  shippingCost: number;
  total: number;
  status: OrderStatus;
  statusHistory: StatusUpdate[];
  createdAt: Date;
  updatedAt: Date;
  estimatedDelivery: Date;
}

export interface OrderItem {
  productId: string;
  title: string;
  image: string;
  quantity: number;
  size: string;
  price: number;
  subtotal: number;
  customization?: {
    imageUrl: string;
  };
}

export interface Address {
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface StatusUpdate {
  status: OrderStatus;
  timestamp: Date;
  note?: string;
}

// Collection Types
export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon?: string;
  productCount: number;
}

// User Types (Optional)
export interface User {
  id: string;
  email: string;
  phone: string;
  name: string;
  addresses: Address[];
  orders: string[];
  createdAt: Date;
}

// Filter Types
export interface ProductFilters {
  collection?: string;
  search?: string;
  priceMin?: number;
  priceMax?: number;
  type?: 'poster' | 'set' | 'sticker' | 'collage';
  page?: number;
  limit?: number;
}

export interface ProductResponse {
  products: Product[];
  total: number;
  page: number;
}
