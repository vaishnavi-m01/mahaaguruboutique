import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { useAppSelector } from '../store/hooks';
import { selectOrders, Order } from '../store/cartSlice';
import { RootStackParamList } from '../types/type';
import { scale, verticalScale, moderateScale } from '../utils/responsive';

const OrdersScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const orders = useAppSelector(selectOrders);
  const insets = useSafeAreaInsets();

  const handleGoShopping = () => {
    navigation.navigate('MainTabs', { screen: 'MenuTab' });
  };

  const handleOrderPress = (orderId: string) => {
    navigation.navigate('OrderDetailScreen', { orderId });
  };

  const renderOrderCard = (order: Order) => (
    <TouchableOpacity
      key={order.id}
      style={styles.orderCard}
      activeOpacity={0.7}
      onPress={() => handleOrderPress(order.id)}
    >
      {/* Card Header */}
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.orderIdText}>{order.id}</Text>
          <Text style={styles.orderDateText}>Ordered on {order.date}</Text>
        </View>
        <View style={styles.statusBadge}>
          <View style={styles.statusIndicator} />
          <Text style={styles.statusText}>{order.status}</Text>
        </View>
      </View>

      {/* Card Items List */}
      <View style={styles.itemsWrapper}>
        {order.items.map((item) => (
          <View key={item.id} style={styles.itemRow}>
            <Image source={{ uri: item.product.image }} style={styles.itemImage} />
            <View style={styles.itemDetails}>
              <Text style={styles.itemName} numberOfLines={1}>
                {item.product.name}
              </Text>
              <Text style={styles.itemMeta}>
                Size: {item.size}  •  Qty: {item.quantity}
              </Text>
            </View>
            <Text style={styles.itemPrice}>₹{item.product.price * item.quantity}</Text>
          </View>
        ))}
      </View>

      <View style={styles.divider} />

      {/* Card Footer */}
      <View style={styles.cardFooter}>
        <View style={styles.addressCol}>
          <Text style={styles.addressTitle}>Ship To:</Text>
          <Text style={styles.addressText} numberOfLines={1}>
            {order.shippingDetails.name}, {order.shippingDetails.address}
          </Text>
        </View>
        <View style={styles.priceCol}>
          <Text style={styles.totalLabel}>Total Price</Text>
          <Text style={styles.totalVal}>₹{order.total}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      {/* Screen Header */}
      <View style={[styles.header, { paddingTop: insets.top > 0 ? insets.top + verticalScale(8) : verticalScale(14), paddingBottom: verticalScale(14) }]}>
        <Text style={styles.headerTitle}>My Orders</Text>
        <Text style={styles.headerCount}>{orders.length} Placed</Text>
      </View>

      {orders.length > 0 ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {orders.map(renderOrderCard)}
        </ScrollView>
      ) : (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconCircle}>
            <Ionicons name="receipt-outline" size={moderateScale(54)} color={colors.textMuted} />
          </View>
          <Text style={styles.emptyTitle}>No Orders Yet</Text>
          <Text style={styles.emptySubtitle}>
            When you place an order, it will appear here. Start shopping our premium designer outfits!
          </Text>
          <TouchableOpacity style={styles.shopBtn} onPress={handleGoShopping}>
            <Text style={styles.shopBtnText}>Shop Catalogue</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(14),
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: moderateScale(18),
    fontWeight: '900',
    color: colors.text,
  },
  headerCount: {
    fontSize: moderateScale(13),
    fontWeight: '600',
    color: colors.accentDark,
  },
  scrollContent: {
    padding: moderateScale(16),
    paddingBottom: verticalScale(30),
  },
  orderCard: {
    backgroundColor: '#ffffff',
    borderRadius: moderateScale(14),
    borderWidth: 1,
    borderColor: colors.border,
    padding: moderateScale(16),
    marginBottom: verticalScale(16),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: verticalScale(1) },
    shadowOpacity: 0.03,
    shadowRadius: moderateScale(2),
    elevation: 1.5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingBottom: verticalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  orderIdText: {
    fontSize: moderateScale(14),
    fontWeight: '800',
    color: colors.text,
  },
  orderDateText: {
    fontSize: moderateScale(11),
    color: colors.textSecondary,
    marginTop: verticalScale(2),
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(76, 175, 80, 0.1)', // transparent success green
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(6),
  },
  statusIndicator: {
    width: moderateScale(6),
    height: moderateScale(6),
    borderRadius: moderateScale(3),
    backgroundColor: colors.success,
    marginRight: scale(6),
  },
  statusText: {
    fontSize: moderateScale(10),
    fontWeight: '700',
    color: colors.success,
    textTransform: 'uppercase',
  },
  itemsWrapper: {
    paddingVertical: verticalScale(12),
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: verticalScale(6),
  },
  itemImage: {
    width: moderateScale(44),
    height: moderateScale(48),
    borderRadius: moderateScale(6),
    backgroundColor: '#f1f3f5',
    resizeMode: 'cover',
  },
  itemDetails: {
    flex: 1,
    marginLeft: scale(12),
  },
  itemName: {
    fontSize: moderateScale(13),
    fontWeight: '700',
    color: colors.text,
  },
  itemMeta: {
    fontSize: moderateScale(11),
    color: colors.textSecondary,
    marginTop: verticalScale(2),
  },
  itemPrice: {
    fontSize: moderateScale(13),
    fontWeight: '800',
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: verticalScale(12),
  },
  addressCol: {
    flex: 1.2,
    marginRight: scale(12),
  },
  addressTitle: {
    fontSize: moderateScale(10),
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
  },
  addressText: {
    fontSize: moderateScale(12),
    color: colors.text,
    marginTop: verticalScale(2),
  },
  priceCol: {
    alignItems: 'flex-end',
    flex: 0.8,
  },
  totalLabel: {
    fontSize: moderateScale(10),
    color: colors.textSecondary,
    fontWeight: '500',
  },
  totalVal: {
    fontSize: moderateScale(16),
    fontWeight: '900',
    color: colors.accentDark,
    marginTop: verticalScale(1),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(32),
  },
  emptyIconCircle: {
    width: moderateScale(90),
    height: moderateScale(90),
    borderRadius: moderateScale(45),
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  emptyTitle: {
    fontSize: moderateScale(18),
    fontWeight: '800',
    color: colors.text,
    marginTop: verticalScale(20),
  },
  emptySubtitle: {
    fontSize: moderateScale(13),
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: verticalScale(6),
    lineHeight: moderateScale(18),
  },
  shopBtn: {
    backgroundColor: colors.accentDark,
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(8),
    marginTop: verticalScale(20),
  },
  shopBtnText: {
    color: '#ffffff',
    fontSize: moderateScale(13.5),
    fontWeight: '700',
  },
});

export default OrdersScreen;