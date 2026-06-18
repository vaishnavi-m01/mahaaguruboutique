import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Modal,
  Animated
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { selectCart, selectCartTotal, checkout as checkoutAction } from '../store/cartSlice';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const CheckoutScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  const cart = useSelector(selectCart);
  const subtotal = useSelector(selectCartTotal);

  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [isPaymentModalVisible, setPaymentModalVisible] = useState(false);
  const [isSuccessModalVisible, setSuccessModalVisible] = useState(false);
  const [scaleValue] = useState(new Animated.Value(0));

  // Dummy address for now, user can change
  const shippingDetails = {
    name: 'Vaishnavi M',
    phone: '9876543210',
    address: '12, Anna Nagar, Coimbatore, Tamil Nadu - 641001',
    paymentMethod: paymentMethod
  };

  const delivery = subtotal > 1499 ? 0 : 99;
  const total = subtotal + delivery;

  const handleContinuePayment = () => {
    if (cart.length === 0) {
      Alert.alert('Cart Empty', 'Please add some products before placing an order.');
      return;
    }
    setPaymentModalVisible(true);
  };

  const confirmOrder = () => {
    dispatch(checkoutAction({ ...shippingDetails, paymentMethod }));
    setPaymentModalVisible(false);
    setSuccessModalVisible(true);

    // Animate success icon
    Animated.spring(scaleValue, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const finishOrder = () => {
    setSuccessModalVisible(false);
    navigation.navigate('MainTabs');
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}>

        {/* Address */}
        <View style={styles.deliveryAddressCard}>
          <View style={styles.headerRow}>
            <Text style={styles.sectionTitle}>Delivery Address</Text>
            <TouchableOpacity onPress={() => navigation.navigate("AddressScreen")}>
              <Text style={styles.changeText}>Change</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.addressContainer}>
            <View style={styles.addressIconWrapper}>
              <Icon name="map-marker-outline" size={24} color="#C2185B" />
            </View>
            <View style={styles.addressDetails}>
              <Text style={styles.name}>{shippingDetails.name}</Text>
              <Text style={styles.phone}>{shippingDetails.phone}</Text>
              <Text style={styles.address}>
                {shippingDetails.address}
              </Text>
            </View>
          </View>
        </View>

        {/* Products */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Order Summary ({cart.length})
          </Text>

          {cart.map(item => (
            <View key={item.id} style={styles.productRow}>
              {item.product.images && item.product.images.length > 0 ? (
                <Image
                  source={{ uri: item.product.images[0] }}
                  style={styles.image}
                />
              ) : (
                <View style={[styles.image, { backgroundColor: '#e0e0e0' }]} />
              )}

              <View style={{ flex: 1, marginLeft: 15 }}>
                <Text style={styles.productName} numberOfLines={2}>
                  {item.product.name}
                </Text>

                <View style={styles.productMeta}>
                  <Text style={styles.productInfo}>Size: {item.size}</Text>
                  <Text style={styles.productInfo}>Qty: {item.quantity}</Text>
                </View>

                <Text style={styles.price}>
                  ₹{item.product.price * item.quantity}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Price Details */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Price Details
          </Text>

          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Subtotal</Text>
            <Text style={styles.priceValue}>₹{subtotal}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Delivery Charge</Text>
            <Text style={styles.priceValue}>{delivery === 0 ? 'Free' : `₹${delivery}`}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.priceRow}>
            <Text style={styles.total}>Total Amount</Text>
            <Text style={styles.totalAmount}>₹{total}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottom}>
        <View style={styles.totalContainer}>
          <Text style={styles.bottomTotalLabel}>Total</Text>
          <Text style={styles.bottomTotalValue}>₹{total}</Text>
        </View>
        <TouchableOpacity style={styles.orderButton} onPress={handleContinuePayment}>
          <Text style={styles.orderText}>Proceed</Text>
        </TouchableOpacity>
      </View>

      {/* PAYMENT MODAL */}
      <Modal
        visible={isPaymentModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setPaymentModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.paymentModalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Payment Method</Text>
              <TouchableOpacity onPress={() => setPaymentModalVisible(false)}>
                <Icon name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <View style={styles.paymentOptionsContainer}>
              {[
                { id: 'UPI', label: 'UPI (GPay, PhonePe, Paytm)', icon: 'qrcode-scan' },
                { id: 'Credit/Debit Card', label: 'Credit or Debit Card', icon: 'credit-card-outline' },
                { id: 'Cash on Delivery', label: 'Cash on Delivery', icon: 'cash' }
              ].map((method) => (
                <TouchableOpacity
                  key={method.id}
                  style={[styles.paymentMethodRow, paymentMethod === method.id && styles.paymentMethodRowActive]}
                  onPress={() => setPaymentMethod(method.id)}
                >
                  <Icon name={method.icon} size={24} color={paymentMethod === method.id ? "#C2185B" : "#666"} />
                  <Text style={[styles.paymentMethodText, paymentMethod === method.id && styles.paymentMethodTextActive]}>
                    {method.label}
                  </Text>
                  <View style={[styles.radioOuter, paymentMethod === method.id && styles.radioOuterActive]}>
                    {paymentMethod === method.id && <View style={styles.radioInner} />}
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.confirmButton} onPress={confirmOrder}>
              <Text style={styles.confirmButtonText}>Confirm & Pay ₹{total}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* SUCCESS MODAL */}
      <Modal
        visible={isSuccessModalVisible}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.successModalContainer}>
            <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
              <Icon name="check-circle" size={100} color="#4CAF50" />
            </Animated.View>
            <Text style={styles.successTitle}>Order Placed!</Text>
            <Text style={styles.successMessage}>
              Your order has been placed successfully. You will receive a confirmation email shortly.
            </Text>

            <TouchableOpacity style={styles.continueShoppingBtn} onPress={finishOrder}>
              <Text style={styles.continueShoppingText}>Continue Shopping</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
};

export default CheckoutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  deliveryAddressCard: {
    backgroundColor: '#fff',
    padding: 18,
    marginBottom: 16,
    borderRadius: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
  },
  changeText: {
    color: '#C2185B',
    fontWeight: '700',
    fontSize: 15,
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  addressIconWrapper: {
    backgroundColor: '#FCE4EC',
    padding: 10,
    borderRadius: 12,
    marginRight: 15,
  },
  addressDetails: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },
  phone: {
    color: '#666',
    marginTop: 4,
    fontSize: 14,
  },
  address: {
    marginTop: 6,
    color: '#555',
    lineHeight: 22,
    fontSize: 14,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  image: {
    width: 65,
    height: 85,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  productName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
  },
  productMeta: {
    flexDirection: 'row',
    marginTop: 6,
    marginBottom: 8,
  },
  productInfo: {
    color: '#777',
    fontSize: 13,
    marginRight: 15,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#C2185B',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  priceLabel: {
    color: '#666',
    fontSize: 15,
  },
  priceValue: {
    color: '#222',
    fontSize: 15,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#EFEFEF',
    marginVertical: 18,
  },
  total: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '800',
    color: '#C2185B',
  },
  bottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#EFEFEF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 10,
  },
  totalContainer: {
    flex: 1,
  },
  bottomTotalLabel: {
    fontSize: 12,
    color: '#777',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  bottomTotalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111',
  },
  orderButton: {
    backgroundColor: '#C2185B',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    flex: 1.5,
    marginLeft: 15,
    marginBottom: 8
  },
  orderText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  // MODAL STYLES
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  paymentModalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: 350,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#111',
  },
  paymentOptionsContainer: {
    marginBottom: 25,
  },
  paymentMethodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    borderRadius: 12,
    marginBottom: 12,
  },
  paymentMethodRowActive: {
    borderColor: '#C2185B',
    backgroundColor: '#FFF9FB',
  },
  paymentMethodText: {
    flex: 1,
    fontSize: 16,
    color: '#444',
    marginLeft: 12,
    fontWeight: '500',
  },
  paymentMethodTextActive: {
    color: '#C2185B',
    fontWeight: '700',
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#CCC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterActive: {
    borderColor: '#C2185B',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#C2185B',
  },
  confirmButton: {
    backgroundColor: '#C2185B',
    height: 54,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },

  // SUCCESS MODAL
  successModalContainer: {
    backgroundColor: '#fff',
    margin: 24,
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    marginBottom: '50%',
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111',
    marginTop: 20,
    marginBottom: 10,
  },
  successMessage: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  continueShoppingBtn: {
    backgroundColor: '#C2185B',
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  continueShoppingText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});