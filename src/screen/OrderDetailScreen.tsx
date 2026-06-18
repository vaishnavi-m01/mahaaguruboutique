import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
  StatusBar,
} from 'react-native';
import { PDFDocument, PDFPage } from 'react-native-pdf-lib';
import Pdf from 'react-native-pdf';
import RNFS from 'react-native-fs';
import { useRoute, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useAppSelector } from '../store/hooks';
import { selectOrders } from '../store/cartSlice';
import { scale, verticalScale, moderateScale } from '../utils/responsive';

const OrderDetailScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { orderId } = route.params;

  const orders = useAppSelector(selectOrders);
  const order = orders.find(o => o.id === orderId);

  const [reviewModalVisible, setReviewModalVisible] = useState(false);
  const [invoiceUri, setInvoiceUri] = useState<string | null>(null);
  const [invoiceModalVisible, setInvoiceModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');

  if (!order) {
    return (
      <View style={styles.errorContainer}>
        <Icon name="package-variant" size={moderateScale(64)} color="#DDD" />
        <Text style={styles.errorTitle}>Order Not Found</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>← Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // --- Dynamic Status ---
  let statusBg = '#1A237E';
  let statusIcon = 'clipboard-check';
  let statusTitle = 'Order Confirmed';
  let statusSub = 'Your order has been placed successfully.';
  let displayIndex = 0;

  if (order.status === 'Shipped') {
    statusBg = '#BF360C';
    statusIcon = 'truck-fast';
    statusTitle = 'On The Way!';
    statusSub = 'Your package is out for delivery.';
    displayIndex = 2;
  } else if (order.status === 'Delivered') {
    statusBg = '#1B5E20';
    statusIcon = 'check-decagram';
    statusTitle = 'Delivered!';
    statusSub = 'Your package was delivered successfully.';
    displayIndex = 3;
  }

  const trackingSteps = [
    { label: 'Order Placed', icon: 'receipt', time: order.date },
    { label: 'Confirmed', icon: 'clipboard-check', time: order.date },
    { label: 'Shipped', icon: 'truck-fast', time: order.date },
    { label: 'Delivered', icon: 'home-circle', time: order.date },
  ];

  const itemsTotal = order.items.reduce(
    (sum: number, item: any) => sum + item.product.price * item.quantity,
    0
  );

  const openReview = (product: any) => {
    setSelectedProduct(product);
    setRating(0);
    setReviewText('');
    setReviewModalVisible(true);
  };

  const submitReview = () => {
    Alert.alert('Thank you!', 'Your review has been submitted.');
    setReviewModalVisible(false);
  };

  const mockAction = (label: string) => {
    Alert.alert(label, `The "${label}" flow would open in a live app.`);
  };
  const handleDownloadInvoice = async () => {
    try {
      if (!order) { console.log('Order not found'); return; }
      const filePath = `${RNFS.DocumentDirectoryPath}/invoice_${order.id}.pdf`;
      const pdf = PDFDocument.create(filePath);
      const page = PDFPage.create()
        .setMediaBox(300, 400)
        .drawText(`Invoice for Order #${order.id}`, { x: 20, y: 360, fontSize: 20, color: '#000000' })
        .drawText(`Total: ₹${order.total}`, { x: 20, y: 340, fontSize: 16, color: '#000000' })
        .drawText(`Date: ${order.date}`, { x: 20, y: 320, fontSize: 14, color: '#555555' });
      await pdf.addPages(page).write();
      setInvoiceUri(`file://${filePath}`);
      setInvoiceModalVisible(true);
    } catch (e) {
      console.log('Invoice generation error', e);
    }
  };
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={statusBg} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ── HERO STATUS BANNER ── */}
        <View style={[styles.heroBanner, { backgroundColor: statusBg }]}>
          <View style={styles.heroLeft}>
            <Text style={styles.heroTitle}>{statusTitle}</Text>
            <Text style={styles.heroSub}>{statusSub}</Text>
            <Text style={styles.heroOrderId}>Order #{order.id}</Text>
          </View>
          <Icon name={statusIcon} size={moderateScale(64)} color="rgba(255,255,255,0.3)" />
        </View>

        {/* ── TRACKING TIMELINE ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Order Tracking</Text>

          {/* Horizontal Step Bar */}
          <View style={styles.stepsRow}>
            {trackingSteps.map((step, i) => {
              const done = i <= displayIndex;
              const isLast = i === trackingSteps.length - 1;
              return (
                <View key={i} style={styles.stepWrapper}>
                  <View style={styles.stepIconRow}>
                    <View style={[styles.stepCircle, done && styles.stepCircleDone]}>
                      <Icon name={step.icon} size={moderateScale(16)} color={done ? '#fff' : '#bbb'} />
                    </View>
                    {!isLast && (
                      <View style={[styles.stepConnector, i < displayIndex && styles.stepConnectorDone]} />
                    )}
                  </View>
                  <Text style={[styles.stepLabel, done && styles.stepLabelDone]} numberOfLines={1}>
                    {step.label}
                  </Text>
                </View>
              );
            })}
          </View>

          {/* Current Status Info Box */}
          <View style={[styles.statusInfoBox, { borderLeftColor: statusBg }]}>
            <Text style={[styles.statusInfoTitle, { color: statusBg }]}>
              {trackingSteps[displayIndex].label}
            </Text>
            <Text style={styles.statusInfoTime}>{order.date}</Text>
            <Text style={styles.statusInfoSub}>{statusSub}</Text>
          </View>
        </View>

        {/* ── ITEMS ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Items Ordered ({order.items.length})
          </Text>

          {order.items.map((item: any, idx: number) => (
            <View
              key={item.id}
              style={[styles.itemRow, idx < order.items.length - 1 && styles.itemBorder]}>
              {/* Image */}
              {(item.product.images?.[0] || item.product.image) ? (
                <Image
                  source={{ uri: item.product.images?.[0] || item.product.image }}
                  style={styles.itemImage}
                />
              ) : (
                <View style={[styles.itemImage, styles.imageFallback]}>
                  <Icon name="image-off" size={moderateScale(24)} color="#ccc" />
                </View>
              )}

              {/* Info */}
              <View style={styles.itemInfo}>
                <Text style={styles.itemName} numberOfLines={2}>{item.product.name}</Text>
                <Text style={styles.itemMeta}>Size: {item.size}  ·  Qty: {item.quantity}</Text>
                <Text style={styles.itemPrice}>₹{item.product.price * item.quantity}</Text>

                {/* Action Buttons */}
                <View style={styles.itemBtns}>
                  {order.status === 'Delivered' ? (
                    <>
                      <TouchableOpacity
                        style={styles.btnOutline}
                        onPress={() => openReview(item.product)}>
                        <Icon name="star-outline" size={moderateScale(14)} color="#C2185B" />
                        <Text style={styles.btnOutlineText}>Rate</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.btnOutline}
                        onPress={() => mockAction('Return / Exchange')}>
                        <Icon name="refresh" size={moderateScale(14)} color="#555" />
                        <Text style={[styles.btnOutlineText, { color: '#555' }]}>Return</Text>
                      </TouchableOpacity>
                    </>
                  ) : (
                    <TouchableOpacity
                      style={styles.btnOutline}
                      onPress={() => mockAction('Cancel Item')}>
                      <Text style={[styles.btnOutlineText, { color: '#E53935' }]}>Cancel Item</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* ── BILL SUMMARY ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Bill Summary</Text>

          <View style={styles.billRow}>
            <Text style={styles.billKey}>Items Total</Text>
            <Text style={styles.billVal}>₹{itemsTotal}</Text>
          </View>
          <View style={styles.billRow}>
            <Text style={styles.billKey}>Delivery Charge</Text>
            <View style={styles.billFreeRow}>
              <Text style={styles.billStrike}>₹40</Text>
              <Text style={styles.billFree}>FREE</Text>
            </View>
          </View>
          <View style={styles.billRow}>
            <Text style={styles.billKey}>Taxes &amp; GST</Text>
            <Text style={styles.billVal}>₹0.00</Text>
          </View>

          <View style={styles.billDivider} />

          <View style={styles.billRow}>
            <Text style={styles.billTotal}>Grand Total</Text>
            <Text style={styles.billTotalVal}>₹{order.total}</Text>
          </View>

          {/* Payment badge */}
          <View style={styles.paidBadge}>
            <Icon name="check-circle" size={moderateScale(16)} color="#2E7D32" />
            <Text style={styles.paidText}>
              Paid via {order.shippingDetails.paymentMethod || 'Cash on Delivery'}
            </Text>
          </View>
        </View>

        {/* ── DELIVERY ADDRESS ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Delivery Address</Text>
          <View style={styles.addressRow}>
            <Icon name="map-marker" size={moderateScale(20)} color="#C2185B" style={{ marginTop: verticalScale(2) }} />
            <View style={{ flex: 1, marginLeft: scale(10) }}>
              <Text style={styles.addressName}>{order.shippingDetails.name}</Text>
              <Text style={styles.addressText}>{order.shippingDetails.address}</Text>
              <Text style={styles.addressText}>{order.shippingDetails.phone}</Text>
            </View>
          </View>
        </View>

        {/* ── HELP & SUPPORT ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Help &amp; Support</Text>

          <TouchableOpacity style={styles.supportItem} onPress={handleDownloadInvoice}>
            <View style={styles.supportLeft}>
              <View style={[styles.supportIconBg, { backgroundColor: '#E8EAF6' }]}>
                <Icon name="file-pdf-box" size={moderateScale(20)} color="#3F51B5" />
              </View>
              <Text style={styles.supportLabel}>Download Invoice</Text>
            </View>
            <Icon name="chevron-right" size={moderateScale(22)} color="#ccc" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.supportItem} onPress={() => mockAction('Chat with Support')}>
            <View style={styles.supportLeft}>
              <View style={[styles.supportIconBg, { backgroundColor: '#E8F5E9' }]}>
                <Icon name="headset" size={moderateScale(20)} color="#2E7D32" />
              </View>
              <View>
                <Text style={styles.supportLabel}>Need Help?</Text>
                <Text style={styles.supportSub}>Chat with Support</Text>
              </View>
            </View>
            <Icon name="chevron-right" size={moderateScale(22)} color="#ccc" />
          </TouchableOpacity>

          {order.status !== 'Delivered' && (
            <TouchableOpacity style={styles.supportItem} onPress={() => mockAction('Cancel Order')}>
              <View style={styles.supportLeft}>
                <View style={[styles.supportIconBg, { backgroundColor: '#FFEBEE' }]}>
                  <Icon name="close-circle-outline" size={moderateScale(20)} color="#C62828" />
                </View>
                <Text style={[styles.supportLabel, { color: '#C62828' }]}>Cancel Order</Text>
              </View>
              <Icon name="chevron-right" size={moderateScale(22)} color="#ccc" />
            </TouchableOpacity>
          )}
        </View>

      </ScrollView>

      {/* ── REVIEW MODAL ── */}
      <Modal
        visible={reviewModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setReviewModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            {/* Handle Bar */}
            <View style={styles.modalHandle} />

            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Rate this Product</Text>
              <TouchableOpacity onPress={() => setReviewModalVisible(false)}>
                <Icon name="close" size={moderateScale(26)} color="#333" />
              </TouchableOpacity>
            </View>

            {selectedProduct && (
              <Text style={styles.modalProductName} numberOfLines={1}>
                {selectedProduct.name}
              </Text>
            )}

            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map(s => (
                <TouchableOpacity key={s} onPress={() => setRating(s)}>
                  <Icon
                    name={s <= rating ? 'star' : 'star-outline'}
                    size={moderateScale(44)}
                    color={s <= rating ? '#FFC107' : '#DDD'}
                  />
                </TouchableOpacity>
              ))}
            </View>

            <TextInput
              style={styles.reviewInput}
              placeholder="Share your experience..."
              placeholderTextColor="#999"
              multiline
              numberOfLines={4}
              value={reviewText}
              onChangeText={setReviewText}
              textAlignVertical="top"
            />

            <TouchableOpacity
              style={[styles.submitBtn, rating === 0 && styles.submitBtnDisabled]}
              onPress={submitReview}
              disabled={rating === 0}>
              <Text style={styles.submitBtnText}>Submit Review</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};



const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F2F3F5',
  },
  scroll: {
    paddingBottom: verticalScale(40),
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  errorTitle: {
    marginTop: verticalScale(16),
    fontSize: moderateScale(18),
    fontWeight: '700',
    color: '#666',
  },
  backBtn: {
    marginTop: verticalScale(20),
    paddingHorizontal: scale(24),
    paddingVertical: verticalScale(12),
    backgroundColor: '#C2185B',
    borderRadius: moderateScale(8),
  },
  backBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: moderateScale(15),
  },

  // --- Hero Banner ---
  heroBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(28),
    paddingBottom: verticalScale(28),
  },
  heroLeft: {
    flex: 1,
    paddingRight: scale(16),
  },
  heroTitle: {
    fontSize: moderateScale(26),
    fontWeight: '900',
    color: '#fff',
    letterSpacing: -0.5,
  },
  heroSub: {
    fontSize: moderateScale(14),
    color: 'rgba(255,255,255,0.7)',
    marginTop: verticalScale(6),
  },
  heroOrderId: {
    fontSize: moderateScale(13),
    color: 'rgba(255,255,255,0.5)',
    marginTop: verticalScale(10),
    fontFamily: 'monospace',
  },

  // --- Card ---
  card: {
    backgroundColor: '#FFF',
    marginTop: verticalScale(10),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(20),
  },
  cardTitle: {
    fontSize: moderateScale(17),
    fontWeight: '800',
    color: '#111',
    marginBottom: verticalScale(18),
  },

  // --- Tracking Steps ---
  stepsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: verticalScale(20),
  },
  stepWrapper: {
    flex: 1,
    alignItems: 'center',
  },
  stepIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  stepCircle: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: moderateScale(16),
    backgroundColor: '#EEE',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  stepCircleDone: {
    backgroundColor: '#C2185B',
  },
  stepConnector: {
    flex: 1,
    height: verticalScale(3),
    backgroundColor: '#EEE',
    marginHorizontal: scale(-2),
  },
  stepConnectorDone: {
    backgroundColor: '#C2185B',
  },
  stepLabel: {
    fontSize: moderateScale(11),
    color: '#AAA',
    marginTop: verticalScale(6),
    textAlign: 'center',
    fontWeight: '600',
  },
  stepLabelDone: {
    color: '#C2185B',
  },
  statusInfoBox: {
    borderLeftWidth: 4,
    borderRadius: moderateScale(4),
    backgroundColor: '#F9F9F9',
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(12),
  },
  statusInfoTitle: {
    fontSize: moderateScale(15),
    fontWeight: '800',
    marginBottom: verticalScale(2),
  },
  statusInfoTime: {
    fontSize: moderateScale(12),
    color: '#888',
  },
  statusInfoSub: {
    fontSize: moderateScale(13),
    color: '#555',
    marginTop: verticalScale(4),
  },

  // --- Items ---
  itemRow: {
    flexDirection: 'row',
    paddingVertical: verticalScale(14),
  },
  itemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  itemImage: {
    width: moderateScale(80),
    height: verticalScale(100),
    borderRadius: moderateScale(10),
    resizeMode: 'cover',
    backgroundColor: '#F5F5F5',
  },
  imageFallback: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemInfo: {
    flex: 1,
    marginLeft: scale(14),
  },
  itemName: {
    fontSize: moderateScale(14),
    fontWeight: '700',
    color: '#222',
    lineHeight: moderateScale(20),
  },
  itemMeta: {
    fontSize: moderateScale(13),
    color: '#888',
    marginTop: verticalScale(5),
  },
  itemPrice: {
    fontSize: moderateScale(16),
    fontWeight: '800',
    color: '#111',
    marginTop: verticalScale(6),
  },
  itemBtns: {
    flexDirection: 'row',
    marginTop: verticalScale(12),
    gap: scale(8),
  },
  btnOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: moderateScale(6),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    backgroundColor: '#FAFAFA',
  },
  btnOutlineText: {
    marginLeft: scale(5),
    fontSize: moderateScale(13),
    fontWeight: '600',
    color: '#C2185B',
  },

  // --- Bill ---
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(12),
  },
  billKey: {
    fontSize: moderateScale(14),
    color: '#555',
  },
  billVal: {
    fontSize: moderateScale(14),
    fontWeight: '600',
    color: '#222',
  },
  billFreeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  billStrike: {
    fontSize: moderateScale(13),
    color: '#AAA',
    textDecorationLine: 'line-through',
    marginRight: scale(6),
  },
  billFree: {
    fontSize: moderateScale(13),
    fontWeight: '700',
    color: '#2E7D32',
  },
  billDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: verticalScale(12),
  },
  billTotal: {
    fontSize: moderateScale(16),
    fontWeight: '800',
    color: '#111',
  },
  billTotalVal: {
    fontSize: moderateScale(18),
    fontWeight: '900',
    color: '#111',
  },
  paidBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(8),
    marginTop: verticalScale(14),
  },
  paidText: {
    marginLeft: scale(8),
    fontSize: moderateScale(13),
    fontWeight: '600',
    color: '#2E7D32',
  },

  // --- Address ---
  addressRow: {
    flexDirection: 'row',
  },
  addressName: {
    fontSize: moderateScale(15),
    fontWeight: '700',
    color: '#222',
  },
  addressText: {
    fontSize: moderateScale(14),
    color: '#555',
    lineHeight: moderateScale(22),
    marginTop: verticalScale(2),
  },

  // --- Support ---
  supportItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(14),
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  supportLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  supportIconBg: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(14),
  },
  supportLabel: {
    fontSize: moderateScale(15),
    fontWeight: '600',
    color: '#222',
  },
  supportSub: {
    fontSize: moderateScale(12),
    color: '#888',
    marginTop: verticalScale(2),
  },

  // --- Modal ---
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: moderateScale(24),
    borderTopRightRadius: moderateScale(24),
    paddingHorizontal: scale(24),
    paddingBottom: verticalScale(40),
    paddingTop: verticalScale(12),
  },
  modalHandle: {
    width: moderateScale(40),
    height: verticalScale(4),
    borderRadius: moderateScale(2),
    backgroundColor: '#DDD',
    alignSelf: 'center',
    marginBottom: verticalScale(20),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(10),
  },
  modalTitle: {
    fontSize: moderateScale(20),
    fontWeight: '800',
    color: '#111',
  },
  modalProductName: {
    fontSize: moderateScale(14),
    color: '#666',
    marginBottom: verticalScale(20),
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: scale(8),
    marginBottom: verticalScale(24),
  },
  reviewInput: {
    backgroundColor: '#F7F7F7',
    borderRadius: moderateScale(12),
    padding: moderateScale(16),
    fontSize: moderateScale(15),
    height: verticalScale(110),
    color: '#222',
    marginBottom: verticalScale(24),
  },
  submitBtn: {
    backgroundColor: '#C2185B',
    height: verticalScale(54),
    borderRadius: moderateScale(14),
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitBtnDisabled: {
    backgroundColor: '#E0E0E0',
  },
  submitBtnText: {
    color: '#FFF',
    fontSize: moderateScale(16),
    fontWeight: '700',
  },
});

{/* Invoice Preview Modal */}
{invoiceUri && (
  <Modal
    visible={invoiceModalVisible}
    transparent={false}
    animationType="slide"
    onRequestClose={() => setInvoiceModalVisible(false)}
  >
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <TouchableOpacity
        style={{ padding: moderateScale(12), alignSelf: 'flex-end' }}
        onPress={() => setInvoiceModalVisible(false)}
      >
        <Ionicons name="close" size={moderateScale(28)} color="#000" />
      </TouchableOpacity>
      <Pdf
        source={{ uri: invoiceUri }}
        style={{ flex: 1, width: '100%' }}
      />
    </View>
  </Modal>
)}