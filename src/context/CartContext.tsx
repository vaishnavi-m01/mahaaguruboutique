import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product } from '../types/type';

export interface CartItem {
  id: string; 
  product: Product;
  size: string;
  quantity: number;
}

export interface ShippingDetails {
  name: string;
  phone: string;
  address: string;
  paymentMethod: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  shippingDetails: ShippingDetails;
  status: 'Processing' | 'Shipped' | 'Delivered';
}

interface CartContextType {
  cart: CartItem[];
  orders: Order[];
  addToCart: (product: Product, size: string, quantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  checkout: (details: ShippingDetails) => Promise<boolean>;
  cartTotal: number;
  cartCount: number;
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);

  // Load cart and orders from AsyncStorage on startup
  useEffect(() => {
    const loadData = async () => {
      try {
        const storedCart = await AsyncStorage.getItem('@boutique_cart');
        const storedOrders = await AsyncStorage.getItem('@boutique_orders');
        const storedWishlist = await AsyncStorage.getItem('@boutique_wishlist');
        if (storedCart) setCart(JSON.parse(storedCart));
        if (storedOrders) setOrders(JSON.parse(storedOrders));
        if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
      } catch (e) {
        console.error('Failed to load cart/orders data from storage:', e);
      }
    };
    loadData();
  }, []);

  // Save cart to AsyncStorage whenever it changes
  const saveCart = async (newCart: CartItem[]) => {
    try {
      await AsyncStorage.setItem('@boutique_cart', JSON.stringify(newCart));
    } catch (e) {
      console.error('Failed to save cart to storage:', e);
    }
  };

  // Save orders to AsyncStorage whenever they change
  const saveOrders = async (newOrders: Order[]) => {
    try {
      await AsyncStorage.setItem('@boutique_orders', JSON.stringify(newOrders));
    } catch (e) {
      console.error('Failed to save orders to storage:', e);
    }
  };

  // Save wishlist to AsyncStorage whenever it changes
  const saveWishlist = async (newWishlist: Product[]) => {
    try {
      await AsyncStorage.setItem('@boutique_wishlist', JSON.stringify(newWishlist));
    } catch (e) {
      console.error('Failed to save wishlist to storage:', e);
    }
  };

  const addToCart = (product: Product, size: string, quantity: number) => {
    setCart((prevCart) => {
      const itemId = `${product.id}_${size}`;
      const existingItemIndex = prevCart.findIndex((item) => item.id === itemId);

      let updatedCart: CartItem[];
      if (existingItemIndex > -1) {
        // Increment quantity of existing item
        updatedCart = prevCart.map((item, idx) =>
          idx === existingItemIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
    
        updatedCart = [...prevCart, { id: itemId, product, size, quantity }];
      }
      saveCart(updatedCart);
      return updatedCart;
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prevCart) => {
      const updatedCart = prevCart.filter((item) => item.id !== cartItemId);
      saveCart(updatedCart);
      return updatedCart;
    });
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prevCart) => {
      const updatedCart = prevCart.map((item) =>
        item.id === cartItemId ? { ...item, quantity } : item
      );
      saveCart(updatedCart);
      return updatedCart;
    });
  };

  const clearCart = () => {
    setCart([]);
    saveCart([]);
  };

  const checkout = async (details: ShippingDetails): Promise<boolean> => {
    if (cart.length === 0) return false;

    const newOrder: Order = {
      id: `ORD_${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      items: [...cart],
      total: cartTotal + 99, 
      shippingDetails: details,
      status: 'Processing',
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    await saveOrders(updatedOrders);

    // clear the cart after checkout
    clearCart();
    return true;
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prevWishlist) => {
      const isExist = prevWishlist.find((p) => p.id === product.id);
      let updatedWishlist;
      if (isExist) {
        updatedWishlist = prevWishlist.filter((p) => p.id !== product.id);
      } else {
        updatedWishlist = [...prevWishlist, product];
      }
      saveWishlist(updatedWishlist);
      return updatedWishlist;
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((p) => p.id === productId);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        checkout,
        cartTotal,
        cartCount,
        wishlist,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
