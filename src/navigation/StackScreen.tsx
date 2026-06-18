import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from '../screen/SplashScreen';
import { MainTabNavigator } from './Tabs';

import { Header } from '../component/Header';
import { colors } from '../theme';
import { RootStackParamList } from '../types/type';
import ProductDetailScreen from '../screen/ProductDetailScreen';
import WishlistScreen from '../screen/WishlistScreen';
import AddAddressScreen from '../screen/AddAddressScreen';
import AddressScreen from '../screen/AddressScreen';
import CheckoutScreen from '../screen/CheckOutScreen';
import OrderDetailsScreen from '../screen/OrderDetailScreen';
// import OrderDetailScreen from '../screen/OrderDetailScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootHeader = ({ navigation, route, options }: any) => (
    <Header
        title={options.title || route.name}
        showBack={navigation.canGoBack()}
        onBack={() => navigation.goBack()}
    />
);

export function RootNavigator(): React.JSX.Element {
    return (
        <Stack.Navigator
            screenOptions={{
                header: RootHeader,
                headerStyle: { backgroundColor: colors.surface },
                headerTintColor: colors.text,
                headerShadowVisible: false,
                contentStyle: { backgroundColor: colors.background },
            }}
        >
            <Stack.Screen
                name="Splash"
                component={SplashScreen}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="MainTabs"
                component={MainTabNavigator}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="ProductDetail"
                component={ProductDetailScreen}
                options={{ headerShown: false }}
            />

           <Stack.Screen
                name="CheckoutScreen"
                component={CheckoutScreen}
                options={{ headerShown: true }}
            />

            <Stack.Screen
                name="AddAddress"
                component={AddAddressScreen}
                options={{ title: 'Add Address', headerShown: true }}
            />

            <Stack.Screen name='AddressScreen' component={AddressScreen}
                options={{ title: "Address", headerShown: true }}
            />

            <Stack.Screen
                name='Wishlist'
                component={WishlistScreen}
                options={{ title: "Wishlist", headerShown: true }} />

            <Stack.Screen
                name='OrderDetailScreen'
                component={OrderDetailsScreen}
                options={{ title: "Order Details", headerShown: true }} />

        </Stack.Navigator>
    );
}

export default RootNavigator;

