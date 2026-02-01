import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  ReactNode,
} from 'react';
import type { Cart, CartItem, Product } from '../types';

// Cart Actions
type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; size: string; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { itemId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: Cart };

// Cart Context Type
interface CartContextType {
  cart: Cart;
  addItem: (product: Product, size: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Initial cart state
const createInitialCart = (): Cart => ({
  id: crypto.randomUUID(),
  sessionId: crypto.randomUUID(),
  items: [],
  total: 0,
  itemCount: 0,
  createdAt: new Date(),
  updatedAt: new Date(),
  expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
});

// Cart Reducer
const cartReducer = (state: Cart, action: CartAction): Cart => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, size, quantity } = action.payload;
      
      // Check if item already exists
      const existingItemIndex = state.items.findIndex(
        (item) => item.productId === product.id && item.size === size
      );

      let newItems: CartItem[];
      
      if (existingItemIndex > -1) {
        // Update quantity of existing item
        newItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? {
                ...item,
                quantity: item.quantity + quantity,
                subtotal: (item.quantity + quantity) * item.price,
              }
            : item
        );
      } else {
        // Add new item
        const price = product.onSale && product.salePrice ? product.salePrice : product.price;
        const newItem: CartItem = {
          id: crypto.randomUUID(),
          productId: product.id,
          product,
          quantity,
          size,
          price,
          subtotal: price * quantity,
        };
        newItems = [...state.items, newItem];
      }

      const total = newItems.reduce((sum, item) => sum + item.subtotal, 0);
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

      return {
        ...state,
        items: newItems,
        total,
        itemCount,
        updatedAt: new Date(),
      };
    }

    case 'REMOVE_ITEM': {
      const newItems = state.items.filter((item) => item.id !== action.payload);
      const total = newItems.reduce((sum, item) => sum + item.subtotal, 0);
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

      return {
        ...state,
        items: newItems,
        total,
        itemCount,
        updatedAt: new Date(),
      };
    }

    case 'UPDATE_QUANTITY': {
      const { itemId, quantity } = action.payload;
      
      if (quantity <= 0) {
        // Remove item if quantity is 0 or negative
        return cartReducer(state, { type: 'REMOVE_ITEM', payload: itemId });
      }

      const newItems = state.items.map((item) =>
        item.id === itemId
          ? {
              ...item,
              quantity,
              subtotal: item.price * quantity,
            }
          : item
      );

      const total = newItems.reduce((sum, item) => sum + item.subtotal, 0);
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

      return {
        ...state,
        items: newItems,
        total,
        itemCount,
        updatedAt: new Date(),
      };
    }

    case 'CLEAR_CART':
      return createInitialCart();

    case 'LOAD_CART':
      return action.payload;

    default:
      return state;
  }
};

// Cart Provider Component
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, dispatch] = useReducer(cartReducer, createInitialCart());

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('posterized_cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        // Check if cart has expired
        const expiresAt = new Date(parsedCart.expiresAt);
        if (expiresAt > new Date()) {
          // Convert date strings back to Date objects
          parsedCart.createdAt = new Date(parsedCart.createdAt);
          parsedCart.updatedAt = new Date(parsedCart.updatedAt);
          parsedCart.expiresAt = new Date(parsedCart.expiresAt);
          parsedCart.items = parsedCart.items.map((item: CartItem) => ({
            ...item,
            product: {
              ...item.product,
              createdAt: new Date(item.product.createdAt),
              updatedAt: new Date(item.product.updatedAt),
            },
          }));
          dispatch({ type: 'LOAD_CART', payload: parsedCart });
        } else {
          // Cart expired, clear it
          localStorage.removeItem('posterized_cart');
        }
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        localStorage.removeItem('posterized_cart');
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('posterized_cart', JSON.stringify(cart));
  }, [cart]);

  const addItem = (product: Product, size: string, quantity: number) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, size, quantity } });
  };

  const removeItem = (itemId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: itemId });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { itemId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
