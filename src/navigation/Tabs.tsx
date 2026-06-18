import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { colors } from '../theme';
import HomeScreen from '../tabs/HomeScreen';
import MenuScreen from '../tabs/ProductScreen';
import CartScreen from '../screen/CartScreen';
import OrdersScreen from '../screen/OrdersScreen';
import ProfileScreen from '../tabs/ProfileScreen';
import { useAppSelector } from '../store/hooks';
import { selectCartCount } from '../store/cartSlice';

export type MainTabParamList = {
  HomeTab: { category?: string } | undefined;
  MenuTab: { category?: string } | undefined;
  CartTab: { addedAt?: number } | undefined;
  OrdersTab: undefined;
  ProfileTab: undefined;
};
const Tab = createBottomTabNavigator<MainTabParamList>();

const TabIcon = ({ name, color, focused }: { name: string; color: string; focused?: boolean }) => (
  <Ionicons name={focused ? name : `${name}-outline`} size={24} color={color} />
);

const HomeIcon = ({ color, focused }: any) => <TabIcon name="home" color={color} focused={focused} />;
const MenuIcon = ({ color }: any) => <TabIcon name="grid" color={color} />;
const CartIcon = ({ color, focused }: any) => <TabIcon name="cart" color={color} focused={focused} />;
const OrdersIcon = ({ color, focused }: any) => <TabIcon name="receipt" color={color} focused={focused} />;
const ProfileIcon = ({ color, focused }: any) => <TabIcon name="person" color={color} focused={focused} />;

export function MainTabNavigator(): React.JSX.Element {
  const cartCount = useAppSelector(selectCartCount);
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accentDark,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 60 + insets.bottom,
          paddingBottom: insets.bottom > 0 ? insets.bottom : 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: HomeIcon,
        }}
      />
      <Tab.Screen
        name="MenuTab"
        component={MenuScreen}
        options={{
          tabBarLabel: 'Boutique',
          tabBarIcon: MenuIcon,
        }}
      />
      <Tab.Screen
        name="CartTab"
        component={CartScreen}
        options={{
          tabBarLabel: 'Cart',
          tabBarIcon: CartIcon,
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: colors.accentDark,
            color: '#ffffff',
            fontSize: 10,
            lineHeight: 14,
            fontWeight: 'bold',
          }
        }}
      />
      <Tab.Screen
        name="OrdersTab"
        component={OrdersScreen}
        options={{
          tabBarLabel: 'Orders',
          tabBarIcon: OrdersIcon,
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ProfileIcon,
        }}
      />
    </Tab.Navigator>
  );
}

export default MainTabNavigator;
