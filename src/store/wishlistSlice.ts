import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product } from '../types/type';

interface WishlistState {
  wishlist: Product[];
}

const WISHLIST_KEY = '@boutique_wishlist';

const saveWishlist = async (list: Product[]) => {
  try { await AsyncStorage.setItem(WISHLIST_KEY, JSON.stringify(list)); } catch { }
};

export const loadWishlist = createAsyncThunk('wishlist/load', async () => {
  const str = await AsyncStorage.getItem(WISHLIST_KEY);
  return str ? (JSON.parse(str) as Product[]) : [];
});

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { wishlist: [] } as WishlistState,
  reducers: {
    toggleWishlist(state, action: PayloadAction<Product>) {
      const product = action.payload;
      const exists = state.wishlist.some(p => p.id === product.id);
      if (exists) {
        state.wishlist = state.wishlist.filter(p => p.id !== product.id);
      } else {
        state.wishlist.push(product);
      }
      saveWishlist(state.wishlist);
    },
  },
  extraReducers: builder => {
    builder.addCase(loadWishlist.fulfilled, (state, action) => {
      state.wishlist = action.payload;
    });
  },
});

export const { toggleWishlist } = wishlistSlice.actions;

// Selectors
export const selectWishlist = (state: { wishlist: WishlistState }) => state.wishlist.wishlist;
export const selectIsInWishlist = (id: string) => (state: { wishlist: WishlistState }) =>
  state.wishlist.wishlist.some(p => p.id === id);

export default wishlistSlice.reducer;
