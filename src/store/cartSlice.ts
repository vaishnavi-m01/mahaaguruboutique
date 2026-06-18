import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product } from '../types/type';

export interface CartItem {
  id: string;
  product: Product;
  size: string;
  quantity: number;
  image?: any;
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

interface CartState {
  cart: CartItem[];
  orders: Order[];
}

const CART_KEY = '@boutique_cart';
const ORDERS_KEY = '@boutique_orders';

const saveCart = async (cart: CartItem[]) => {
  try { await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
};
const saveOrders = async (orders: Order[]) => {
  try { await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); } catch {}
};

// Thunk: load persisted data on app start
export const loadCartData = createAsyncThunk('cart/load', async () => {
  const [cartStr, ordersStr] = await Promise.all([
    AsyncStorage.getItem(CART_KEY),
    AsyncStorage.getItem(ORDERS_KEY),
  ]);
  return {
    cart: cartStr ? (JSON.parse(cartStr) as CartItem[]) : [],
    orders: ordersStr ? (JSON.parse(ordersStr) as Order[]) : [],
  };
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: { cart: [], orders: [] } as CartState,
  reducers: {
    addToCart(state, action: PayloadAction<{ product: Product; size: string; quantity: number }>) {
      const { product, size, quantity } = action.payload;
      const itemId = `${product.id}_${size}`;
      const existing = state.cart.find(i => i.id === itemId);
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.cart.push({ id: itemId, product, size, quantity });
      }
      saveCart(state.cart);
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.cart = state.cart.filter(i => i.id !== action.payload);
      saveCart(state.cart);
    },
    updateQuantity(state, action: PayloadAction<{ cartItemId: string; quantity: number }>) {
      const { cartItemId, quantity } = action.payload;
      if (quantity <= 0) {
        state.cart = state.cart.filter(i => i.id !== cartItemId);
      } else {
        const item = state.cart.find(i => i.id === cartItemId);
        if (item) item.quantity = quantity;
      }
      saveCart(state.cart);
    },
    clearCart(state) {
      state.cart = [];
      saveCart([]);
    },
    checkout(state, action: PayloadAction<ShippingDetails>) {
      const subtotal = state.cart.reduce(
        (sum, i) => sum + i.product.price * i.quantity,
        0,
      );
      const shipping = subtotal > 1499 ? 0 : 99;
      const newOrder: Order = {
        id: `ORD_${Date.now().toString().slice(-6)}`,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
        items: [...state.cart],
        total: subtotal + shipping,
        shippingDetails: action.payload,
        status: 'Processing',
      };
      state.orders.unshift(newOrder);
      state.cart = [];
      saveOrders(state.orders);
      saveCart([]);
    },
  },
  extraReducers: builder => {
    builder.addCase(loadCartData.fulfilled, (state, action) => {
      state.cart = action.payload.cart;
      state.orders = action.payload.orders;
    });
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, checkout } = cartSlice.actions;

// Selectors
export const selectCart = (state: { cart: CartState }) => state.cart.cart;
export const selectOrders = (state: { cart: CartState }) => state.cart.orders;
export const selectCartCount = (state: { cart: CartState }) =>
  state.cart.cart.reduce((sum, i) => sum + i.quantity, 0);
export const selectCartTotal = (state: { cart: CartState }) =>
  state.cart.cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

export default cartSlice.reducer;
