import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  Alert,
  Pressable,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { RootStackParamList } from '../types/type';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { selectCart, selectCartTotal, updateQuantity, removeFromCart, checkout, CartItem } from '../store/cartSlice';

const { width } = Dimensions.get('window');

const CartScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<any>();
  const dispatch = useAppDispatch();
  const cart = useAppSelector(selectCart);
  const cartTotal = useAppSelector(selectCartTotal);
  const insets = useSafeAreaInsets();

  const [cartToast, setCartToast] = useState(false);
  const toastAnim = useRef(new Animated.Value(0)).current;

  // Show toast whenever addedAt timestamp changes (new item added to cart)
  useEffect(() => {
    if (route.params?.addedAt) {
      setCartToast(true);
      toastAnim.setValue(0);
      Animated.sequence([
        Animated.timing(toastAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.delay(2000),
        Animated.timing(toastAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
      ]).start(() => {
        setCartToast(false);
      });
    }
  }, [route.params?.addedAt]);

  const [checkoutVisible, setCheckoutVisible] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);

  // Checkout Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  const shippingFee = cartTotal > 1499 ? 0 : 99;
  const grandTotal = cartTotal + shippingFee;

  const handleCheckoutSubmit = async () => {
    if (!name || !phone || !address) {
      Alert.alert('Details Required', 'Please fill out all delivery fields');
      return;
    }
    dispatch(checkout({ name, phone, address, paymentMethod }));
    setCheckoutVisible(false);
    setSuccessVisible(true);
    // Clear form inputs
    setName('');
    setPhone('');
    setAddress('');
  };

  const handleStartShopping = () => {
    navigation.navigate('MainTabs', { screen: 'MenuTab' });
  };

  const renderCartItem = (item: CartItem) => (
    <Pressable key={item.id} style={styles.cartCard} onPress={() => navigation.navigate('ProductDetail', { product: item.product })}>
      <Image source={{ uri: item.product.image }} style={styles.cardImage} />
      <View style={styles.cardInfo}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardName} numberOfLines={1}>
            {item.product.name}
          </Text>
          <TouchableOpacity
            onPress={() => dispatch(removeFromCart(item.id))}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="trash-outline" size={18} color={colors.badge} />
          </TouchableOpacity>
        </View>

        <Text style={styles.cardDetailText}>Size: <Text style={styles.boldText}>{item.size}</Text></Text>
        <Text style={styles.cardDetailText}>Price: <Text style={styles.boldText}>₹{item.product.price}</Text></Text>

        <View style={styles.cardFooterRow}>
          <Text style={styles.cardSubtotal}>₹{item.product.price * item.quantity}</Text>

          <View style={styles.qtyControls}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => dispatch(updateQuantity({ cartItemId: item.id, quantity: item.quantity - 1 }))}
            >
              <Ionicons name="remove" size={14} color={colors.text} />
            </TouchableOpacity>
            <Text style={styles.qtyVal}>{item.quantity}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => dispatch(updateQuantity({ cartItemId: item.id, quantity: item.quantity + 1 }))}
            >
              <Ionicons name="add" size={14} color={colors.text} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      {/* Screen Header */}
      <View style={[styles.header, { paddingTop: insets.top > 0 ? insets.top + 8 : 14, paddingBottom: 14 }]}>
        <Text style={styles.headerTitle}>Shopping Cart</Text>
        <Text style={styles.headerCount}>{cart.length} Items</Text>
      </View>

      {cart.length > 0 ? (
        <View style={styles.mainWrapper}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.itemList}>
            {cart.map(renderCartItem)}

            {/* Discount Promo Code Simulation */}
            <View style={styles.promoCard}>
              <Ionicons name="pricetag-outline" size={20} color={colors.accentDark} />
              <TextInput
                placeholder="Enter promo or coupon code"
                placeholderTextColor={colors.textMuted}
                style={styles.promoInput}
              />
              <TouchableOpacity style={styles.promoBtn}>
                <Text style={styles.promoBtnText}>Apply</Text>
              </TouchableOpacity>
            </View>

            {/* Order Summary Cards */}
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Bill Details</Text>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryVal}>₹{cartTotal}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Delivery Fee</Text>
                <Text style={styles.summaryVal}>
                  {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                </Text>
              </View>
              {shippingFee > 0 && (
                <Text style={styles.freeShippingTip}>
                  Add ₹{1500 - cartTotal} more for FREE delivery
                </Text>
              )}
              <View style={styles.summaryDivider} />
              <View style={styles.summaryRow}>
                <Text style={styles.grandTotalLabel}>Grand Total</Text>
                <Text style={styles.grandTotalVal}>₹{grandTotal}</Text>
              </View>
            </View>
          </ScrollView>

          {/* Place Order Footer Button */}
          <View style={[styles.footer, { paddingBottom: insets.bottom > 0 ? insets.bottom : 16 }]}>
            <View style={styles.footerPriceCol}>
              <Text style={styles.footerPriceLabel}>Total Amount</Text>
              <Text style={styles.footerPriceVal}>₹{grandTotal}</Text>
            </View>
            <TouchableOpacity
              style={styles.checkoutBtn}
              // onPress={() => setCheckoutVisible(true)}
              onPress={() => navigation.navigate("CheckoutScreen")}
            >
              <Text style={styles.checkoutBtnText}>Checkout Now</Text>
              <Ionicons name="arrow-forward-outline" size={18} color="#ffffff" style={{ marginLeft: 6 }} />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="cart-outline" size={72} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
          <Text style={styles.emptySubtitle}>
            Looks like you haven't added anything to your cart yet. Let's browse boutique items!
          </Text>
          <TouchableOpacity style={styles.shopBtn} onPress={handleStartShopping}>
            <Text style={styles.shopBtnText}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* CHECKOUT MODAL FORM */}

      <Modal
        animationType="slide"
        transparent={true}
        visible={checkoutVisible}
        onRequestClose={() => setCheckoutVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={styles.checkoutModalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Delivery Address</Text>
              <TouchableOpacity onPress={() => setCheckoutVisible(false)}>
                {/* <TouchableOpacity onPress={() => navigation.navigate("Address")} > */}
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Full Name</Text>
                <TextInput
                  placeholder="e.g. John Doe"
                  placeholderTextColor={colors.textMuted}
                  style={styles.textInput}
                  value={name}
                  onChangeText={setName}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Phone Number</Text>
                <TextInput
                  placeholder="e.g. +91 98765 43210"
                  placeholderTextColor={colors.textMuted}
                  style={styles.textInput}
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Shipping Address</Text>
                <TextInput
                  placeholder="Street, Flat No, Landmark, City & Pincode"
                  placeholderTextColor={colors.textMuted}
                  style={[styles.textInput, styles.addressInput]}
                  multiline
                  numberOfLines={3}
                  value={address}
                  onChangeText={setAddress}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Payment Method</Text>
                <View style={styles.paymentSelector}>
                  <TouchableOpacity
                    style={[styles.paymentOption, paymentMethod === 'UPI' && styles.activePaymentOption]}
                    onPress={() => setPaymentMethod('UPI')}
                  >
                    <Ionicons name="phone-portrait-outline" size={18} color={paymentMethod === 'UPI' ? colors.accentDark : colors.textSecondary} />
                    <Text style={[styles.paymentText, paymentMethod === 'UPI' && styles.activePaymentText]}>UPI / Cards</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.paymentOption, paymentMethod === 'COD' && styles.activePaymentOption]}
                    onPress={() => setPaymentMethod('COD')}
                  >
                    <Ionicons name="cash-outline" size={18} color={paymentMethod === 'COD' ? colors.accentDark : colors.textSecondary} />
                    <Text style={[styles.paymentText, paymentMethod === 'COD' && styles.activePaymentText]}>Cash on Delivery</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.orderSummarySummary}>
                <Text style={styles.summaryLabel}>Order Total: <Text style={styles.summaryPriceBold}>₹{grandTotal}</Text></Text>
              </View>
            </ScrollView>

            <TouchableOpacity style={styles.placeOrderBtn} onPress={handleCheckoutSubmit}>
              <Text style={styles.placeOrderBtnText}>Place Your Order</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* SUCCESS MODAL */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={successVisible}
        onRequestClose={() => setSuccessVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.successModalContent}>
            <View style={styles.successBadge}>
              <Ionicons name="checkmark-done" size={40} color="#ffffff" />
            </View>
            <Text style={styles.successTitle}>Order Placed Successfully!</Text>
            <Text style={styles.successSubtitle}>
              Thank you for shopping at Mahaaguru Boutique! Your order is processing and will arrive in 3-5 days.
            </Text>

            <TouchableOpacity
              style={styles.goToOrdersBtn}
              onPress={() => {
                setSuccessVisible(false);
                navigation.navigate('MainTabs', { screen: 'OrdersTab' });
              }}
            >
              <Text style={styles.goToOrdersBtnText}>Track Order</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      {/* Add to Cart success toast */}
      {cartToast && (
        <Animated.View
          style={[
            styles.cartToast,
            {
              opacity: toastAnim,
              transform: [{
                translateY: toastAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                }),
              }],
            },
          ]}
        >
          <Ionicons name="checkmark-circle" size={18} color="#ffffff" style={{ marginRight: 8 }} />
          <Text style={styles.cartToastText}>Successfully added to cart!</Text>
        </Animated.View>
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
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.text,
  },
  headerCount: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.accentDark,
  },
  mainWrapper: {
    flex: 1,
  },
  itemList: {
    padding: 16,
    paddingBottom: 40,
  },
  cartCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 12,
  },
  cardImage: {
    width: 80,
    height: 90,
    borderRadius: 8,
    resizeMode: 'cover',
    backgroundColor: '#f1f3f5',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardName: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.text,
    flex: 0.9,
  },
  cardDetailText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  boldText: {
    fontWeight: '700',
    color: colors.text,
  },
  cardFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  cardSubtotal: {
    fontSize: 15,
    fontWeight: '900',
    color: colors.accentDark,
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    height: 28,
  },
  qtyBtn: {
    width: 28,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyVal: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.text,
    paddingHorizontal: 8,
  },
  promoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    height: 48,
    marginVertical: 4,
  },
  promoInput: {
    flex: 1,
    fontSize: 13,
    color: colors.text,
    marginLeft: 8,
    padding: 0,
  },
  promoBtn: {
    backgroundColor: 'rgba(245, 124, 0, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  promoBtnText: {
    color: colors.accentDark,
    fontSize: 12,
    fontWeight: '700',
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginTop: 16,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  summaryLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  summaryVal: {
    fontSize: 13,
    color: colors.text,
    fontWeight: '700',
  },
  freeShippingTip: {
    fontSize: 10.5,
    color: colors.accentDark,
    fontWeight: '600',
    marginTop: 4,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 10,
  },
  grandTotalLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.text,
  },
  grandTotalVal: {
    fontSize: 16,
    fontWeight: '900',
    color: colors.accentDark,
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  footerPriceCol: {
    flex: 1,
  },
  footerPriceLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  footerPriceVal: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.accentDark,
  },
  checkoutBtn: {
    flex: 1.5,
    height: 46,
    backgroundColor: colors.accentDark,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkoutBtnText: {
    color: '#ffffff',
    fontSize: 14.5,
    fontWeight: '800',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
  shopBtn: {
    backgroundColor: colors.accentDark,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 20,
  },
  shopBtnText: {
    color: '#ffffff',
    fontSize: 13.5,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  checkoutModalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  inputGroup: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textSecondary,
    marginBottom: 6,
  },
  textInput: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    fontSize: 13.5,
    color: colors.text,
  },
  addressInput: {
    height: 70,
    textAlignVertical: 'top',
    paddingVertical: 8,
  },
  paymentSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  paymentOption: {
    flex: 1,
    flexDirection: 'row',
    height: 44,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  activePaymentOption: {
    borderColor: colors.accentDark,
    backgroundColor: 'rgba(245, 124, 0, 0.05)',
  },
  paymentText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textSecondary,
    marginLeft: 6,
  },
  activePaymentText: {
    color: colors.accentDark,
    fontWeight: '700',
  },
  orderSummarySummary: {
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    marginBottom: 16,
    alignItems: 'center',
  },
  summaryPriceBold: {
    fontSize: 15,
    fontWeight: '900',
    color: colors.accentDark,
  },
  placeOrderBtn: {
    backgroundColor: colors.accentDark,
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 15,
  },
  placeOrderBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '800',
  },
  successModalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    marginHorizontal: 24,
    alignItems: 'center',
    alignSelf: 'center',
    width: width - 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  successBadge: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.text,
    textAlign: 'center',
  },
  successSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 18,
  },
  goToOrdersBtn: {
    backgroundColor: colors.accentDark,
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },
  goToOrdersBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },
  cartToast: {
    position: 'absolute',
    bottom: 96,
    alignSelf: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 999,
  },
  cartToastText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
});

export default CartScreen;