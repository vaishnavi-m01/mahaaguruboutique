import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Share,
  Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { RootStackParamList, ColorVariant } from '../types/type';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist, selectIsInWishlist } from '../store/wishlistSlice';
import Entypo from 'react-native-vector-icons/Entypo';
import { scale, verticalScale, moderateScale } from '../utils/responsive';

const { width } = Dimensions.get('window');

const ProductDetailScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<any>();
  const { product } = route.params;
  const dispatch = useAppDispatch();
  const inWishlist = useAppSelector(selectIsInWishlist(product.id ?? ''));
  const insets = useSafeAreaInsets();

  const firstVariant: ColorVariant | null =
    product.colorVariants && product.colorVariants.length > 0
      ? product.colorVariants[0]
      : null;

  const [selectedVariant, setSelectedVariant] = useState<ColorVariant | null>(firstVariant);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes && product.sizes.length > 0 ? product.sizes[0] : 'M'
  );
  
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [isImageModalVisible, setImageModalVisible] = useState(false);

  const displayImage = selectedVariant ? selectedVariant.image : product.image;
  const displayPrice = selectedVariant ? selectedVariant.price : product.price;
  
  const variantKey = selectedVariant ? selectedVariant.colorName : 'default';
  const currentQuantity = quantities[variantKey] || 1;

  const incrementQty = () => {
    setQuantities(prev => ({
      ...prev,
      [variantKey]: (prev[variantKey] || 1) + 1,
    }));
  };

  const decrementQty = () => {
    setQuantities(prev => {
      const current = prev[variantKey] || 1;
      return {
        ...prev,
        [variantKey]: current > 1 ? current - 1 : 1,
      };
    });
  };

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        product: {
          ...product,
          image: displayImage,
          price: displayPrice,
          color: selectedVariant?.colorName,
        },
        size: selectedSize,
        quantity: currentQuantity,
      }),
    );

    navigation.navigate('MainTabs', {
      screen: 'CartTab',
      params: { addedAt: Date.now() },
    });
  };

  const handleBuyNow = () => {
    const variantId = `${product.id}-${selectedVariant?.colorName}-${selectedSize}`;

    dispatch(
      addToCart({
        product: {
          ...product,
          id: variantId,              // unique id
          originalId: product.id,     // optional
          image: displayImage,
          price: displayPrice,
          color: selectedVariant?.colorName,
        },
        size: selectedSize,
        quantity: currentQuantity,
      }),
    );
  };

  const handleShare = async () => {
    try {
      const deepLink = `myshop://product/${product.id}`;
      const webLink = `https://myshop.com/product/${product.id}`;

      const message = `${product.name}\n\nPrice: ₹${displayPrice}\nRating: ${product.rating.toFixed(1)}\n\n${displayImage}\n\nView Product:\n${webLink}\n\nOpen in App:\n${deepLink}`;

      await Share.share({
        title: product.name,
        message,
        url: webLink,
      });

    } catch (error) {
      console.log('Share error:', error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      {/* Detail Header */}
      <View style={[styles.header, { paddingTop: insets.top > 0 ? insets.top + verticalScale(8) : verticalScale(14), paddingBottom: verticalScale(12) }]}>
        <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={moderateScale(24)} color={colors.text} />
        </TouchableOpacity>

        <Text style={styles.headerTitle} numberOfLines={1}>{product.name}</Text>

        <View style={{ flexDirection: "row", gap: scale(6) }}>
          <TouchableOpacity
            style={styles.headerBtn}
            onPress={() => dispatch(toggleWishlist(product))}
          >
            <Ionicons name={inWishlist ? "heart" : "heart-outline"} size={moderateScale(22)} color={inWishlist ? colors.error : colors.text} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.headerBtn}
            onPress={handleShare}
          >
            <Entypo name="share" color="#000" size={moderateScale(21)} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* Large Product Image */}
        <TouchableOpacity style={styles.imageContainer} activeOpacity={0.9} onPress={() => setImageModalVisible(true)}>
          <Image source={{ uri: displayImage }} style={styles.productImage} />
          {product.isNew && (
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>NEW IN</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Product Details Section */}
        <View style={styles.detailsContainer}>
          <View style={styles.metaRow}>
            <Text style={styles.category}>{product.category}</Text>
            <View style={styles.ratingBox}>
              <Ionicons name="star" size={moderateScale(14)} color={colors.accent} />
              <Text style={styles.ratingVal}>{product.rating.toFixed(1)}</Text>
              <Text style={styles.ratingReviews}>(48 reviews)</Text>
            </View>
          </View>

          <Text style={styles.name}>{product.name}</Text>

          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Text style={styles.price}>₹{displayPrice}</Text>

            <View style={styles.qtyControlsInline}>
              <TouchableOpacity style={styles.qtyBtnInline} onPress={decrementQty}>
                <Ionicons name="remove" size={moderateScale(16)} color={colors.text} />
              </TouchableOpacity>
              <Text style={styles.qtyValInline}>{currentQuantity}</Text>
              <TouchableOpacity style={styles.qtyBtnInline} onPress={incrementQty}>
                <Ionicons name="add" size={moderateScale(16)} color={colors.text} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Colour Variant Selector (image-based) */}
          {product.colorVariants && product.colorVariants.length > 0 && (
            <>
              <View style={styles.variantHeaderRow}>
                <Text style={styles.sectionHeading}>Select Colour</Text>
                <View style={[styles.selectedColorDot, { backgroundColor: selectedVariant?.colorHex || '#ccc' }]} />
                <Text style={styles.selectedVariantName}>{selectedVariant?.colorName}</Text>
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.variantsRow}
              >
                {product.colorVariants.map((variant: ColorVariant) => {
                  const isSelected = selectedVariant?.colorHex === variant.colorHex;
                  return (
                    <TouchableOpacity
                      key={variant.colorHex}
                      style={[styles.variantCard, isSelected && styles.selectedVariantCard]}
                      onPress={() => setSelectedVariant(variant)}
                      activeOpacity={0.85}
                    >
                      <Image source={{ uri: variant.image }} style={styles.variantThumb} />
                      {isSelected && (
                        <View style={styles.variantCheckOverlay}>
                          <Ionicons name="checkmark-circle" size={moderateScale(20)} color="#fff" />
                        </View>
                      )}
                      <View style={[styles.variantColorDot, { backgroundColor: variant.colorHex }]} />
                      <Text style={styles.variantLabel} numberOfLines={1}>{variant.colorName}</Text>
                      <Text style={styles.variantPrice}>₹{variant.price}</Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
              <View style={styles.divider} />
            </>
          )}

          {/* Product Description */}
          <Text style={styles.sectionHeading}>Product Description</Text>
          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.divider} />

          {/* Size Selector */}
          <Text style={styles.sectionHeading}>Select Size</Text>
          <View style={styles.sizesRow}>
            {product.sizes.map((size: string) => (
              <TouchableOpacity
                key={size}
                style={[
                  styles.sizePill,
                  selectedSize === size && styles.selectedSizePill,
                ]}
                onPress={() => setSelectedSize(size)}
              >
                <Text
                  style={[
                    styles.sizeText,
                    selectedSize === size && styles.selectedSizeText,
                  ]}
                >
                  {size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.divider} />

          {/* Delivery Details Card */}
          <View style={styles.deliveryCard}>
            <View style={styles.deliveryItem}>
              <Ionicons name="bus-outline" size={moderateScale(20)} color={colors.accentDark} />
              <Text style={styles.deliveryText}>Free delivery on orders above ₹1499</Text>
            </View>
            <View style={styles.deliveryItem}>
              <Ionicons name="refresh-circle-outline" size={moderateScale(20)} color={colors.accentDark} />
              <Text style={styles.deliveryText}>Easy 10-day exchange and returns policy</Text>
            </View>
          </View>

        </View>
      </ScrollView>

      {/* Footer Checkout Buttons */}
      <View style={[styles.footer, { paddingBottom: insets.bottom > 0 ? insets.bottom : verticalScale(16) }]}>
        <TouchableOpacity style={styles.cartAddBtn} onPress={handleAddToCart}>
          <Ionicons name="cart-outline" size={moderateScale(20)} color={colors.accentDark} style={{ marginRight: scale(6) }} />
          <Text style={styles.cartAddBtnText}>Add to Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buyNowBtn} onPress={handleBuyNow}>
          <Text style={styles.buyNowBtnText}>Buy Now</Text>
        </TouchableOpacity>
      </View>

      {/* Full Screen Image Modal */}
      <Modal
        visible={isImageModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setImageModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity 
            style={[styles.modalCloseBtn, { top: insets.top > 0 ? insets.top + verticalScale(10) : verticalScale(30) }]} 
            onPress={() => setImageModalVisible(false)}
          >
            <Ionicons name="close" size={moderateScale(32)} color="#fff" />
          </TouchableOpacity>
          <Image source={{ uri: displayImage }} style={styles.modalImage} resizeMode="contain" />
        </View>
      </Modal>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerBtn: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: moderateScale(16),
    fontWeight: '800',
    color: colors.text,
    flex: 1,
    textAlign: 'center',
    marginHorizontal: scale(12),
  },
  scrollContent: {
    paddingBottom: verticalScale(40),
  },
  imageContainer: {
    width: width,
    height: verticalScale(380),
    backgroundColor: '#f8f9fa',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  newBadge: {
    position: 'absolute',
    top: verticalScale(16),
    left: scale(16),
    backgroundColor: colors.accentDark,
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(4),
  },
  newBadgeText: {
    color: '#ffffff',
    fontSize: moderateScale(9),
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  detailsContainer: {
    padding: moderateScale(16),
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: moderateScale(12),
    color: colors.accentDark,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingVal: {
    fontSize: moderateScale(12),
    fontWeight: '700',
    color: colors.text,
    marginLeft: scale(4),
  },
  ratingReviews: {
    fontSize: moderateScale(11),
    color: colors.textSecondary,
    marginLeft: scale(4),
  },
  name: {
    fontSize: moderateScale(22),
    fontWeight: '900',
    color: colors.text,
    marginTop: verticalScale(8),
    letterSpacing: -0.4,
  },
  price: {
    fontSize: moderateScale(20),
    fontWeight: '900',
    color: colors.accentDark,
    marginTop: verticalScale(6),
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: verticalScale(16),
  },
  sectionHeading: {
    fontSize: moderateScale(14),
    fontWeight: '800',
    color: colors.text,
    marginBottom: verticalScale(8),
  },
  description: {
    fontSize: moderateScale(13),
    color: colors.textSecondary,
    lineHeight: moderateScale(20),
  },
  sizesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: verticalScale(6),
  },
  sizePill: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(8),
    borderWidth: 1.5,
    borderColor: colors.border,
    marginRight: scale(10),
    marginBottom: verticalScale(10),
    minWidth: scale(44),
    alignItems: 'center',
  },
  selectedSizePill: {
    borderColor: colors.accentDark,
    backgroundColor: 'rgba(245, 124, 0, 0.05)',
  },
  sizeText: {
    fontSize: moderateScale(13),
    fontWeight: '700',
    color: colors.textSecondary,
  },
  selectedSizeText: {
    color: colors.accentDark,
  },
  variantHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(10),
  },
  selectedColorDot: {
    width: moderateScale(14),
    height: moderateScale(14),
    borderRadius: moderateScale(7),
    marginLeft: scale(10),
    marginRight: scale(6),
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.15)',
  },
  selectedVariantName: {
    fontSize: moderateScale(13),
    fontWeight: '700',
    color: colors.accentDark,
  },
  variantsRow: {
    paddingBottom: verticalScale(10),
    paddingRight: scale(8),
  },
  variantCard: {
    width: scale(82),
    borderRadius: moderateScale(10),
    borderWidth: 1.5,
    borderColor: colors.border,
    marginRight: scale(10),
    overflow: 'hidden',
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingBottom: verticalScale(8),
  },
  selectedVariantCard: {
    borderColor: colors.accentDark,
    borderWidth: 2,
    shadowColor: colors.accentDark,
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.2,
    shadowRadius: moderateScale(4),
    elevation: 4,
  },
  variantThumb: {
    width: '100%',
    height: verticalScale(80),
    resizeMode: 'cover',
  },
  variantCheckOverlay: {
    position: 'absolute',
    top: verticalScale(4),
    right: scale(4),
    backgroundColor: colors.accentDark,
    borderRadius: moderateScale(12),
    width: moderateScale(22),
    height: moderateScale(22),
    justifyContent: 'center',
    alignItems: 'center',
  },
  variantColorDot: {
    width: moderateScale(10),
    height: moderateScale(10),
    borderRadius: moderateScale(5),
    marginTop: verticalScale(6),
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  variantLabel: {
    fontSize: moderateScale(10),
    fontWeight: '700',
    color: colors.text,
    marginTop: verticalScale(3),
    paddingHorizontal: scale(4),
    textAlign: 'center',
  },
  variantPrice: {
    fontSize: moderateScale(11),
    fontWeight: '800',
    color: colors.accentDark,
    marginTop: verticalScale(2),
  },
  qtyRowInline: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(16),
  },
  qtyLabelInline: {
    fontSize: moderateScale(14),
    fontWeight: '700',
    color: colors.text,
    marginRight: scale(12),
  },
  qtyControlsInline: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: moderateScale(8),
    height: verticalScale(32),
    backgroundColor: colors.background,
  },
  qtyBtnInline: {
    width: scale(32),
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyValInline: {
    fontSize: moderateScale(14),
    fontWeight: '800',
    color: colors.text,
    paddingHorizontal: scale(12),
  },
  deliveryCard: {
    backgroundColor: colors.background,
    borderRadius: moderateScale(12),
    padding: moderateScale(14),
    marginTop: verticalScale(20),
    borderWidth: 1,
    borderColor: colors.border,
  },
  deliveryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: verticalScale(4),
  },
  deliveryText: {
    fontSize: moderateScale(12),
    color: colors.textSecondary,
    fontWeight: '500',
    marginLeft: scale(10),
  },
  footer: {
    flexDirection: 'row',
    padding: moderateScale(16),
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: '#ffffff',
  },
  cartAddBtn: {
    flex: 1,
    flexDirection: 'row',
    height: verticalScale(48),
    borderRadius: moderateScale(10),
    borderWidth: 1.5,
    borderColor: colors.accentDark,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
  },
  cartAddBtnText: {
    color: colors.accentDark,
    fontSize: moderateScale(15),
    fontWeight: '800',
  },
  buyNowBtn: {
    flex: 1.2,
    height: verticalScale(48),
    borderRadius: moderateScale(10),
    backgroundColor: colors.accentDark,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(10)
  },
  buyNowBtnText: {
    color: '#ffffff',
    fontSize: moderateScale(15),
    fontWeight: '800',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseBtn: {
    position: 'absolute',
    right: scale(20),
    zIndex: 10,
    padding: moderateScale(8),
  },
  modalImage: {
    width: '100%',
    height: '80%',
  },
});

export default ProductDetailScreen;
