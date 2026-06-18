
export type RootStackParamList = {
    Splash: undefined;
    MainTabs: { screen?: string; params?: any } | undefined;
    ProductDetail: { product: Product };
    AddAddress: undefined;
    AddressScreen: undefined;
    Wishlist : undefined;
    CheckoutScreen : undefined;
    OrderDetailScreen: { orderId: string };
};

export interface ColorVariant {
  colorName: string;
  colorHex: string;
  image: string;
  price: number;
  qty?: number;
}

export interface Product {
  id: string;
  name: string;
  category?: 'Tops' | 'Dresses' | 'Bottoms' | 'Traditional' | 'Accessories';
  price: number;
  rating: number;
  description: string;
  image: string;
  sizes: string[];
  colors?: string[];
  colorVariants?: ColorVariant[];
  isNew?: boolean;
  isPopular?: boolean;
}


export interface CategoryData {
  id: string;
  name: string;
  image: string;
}