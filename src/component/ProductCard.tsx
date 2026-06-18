import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Product, RootStackParamList } from '../types/type';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist, selectIsInWishlist } from '../store/wishlistSlice';
import { SCREEN_WIDTH, scale, verticalScale, moderateScale } from '../utils/responsive';

interface ProductCardProps {
  product: Product;
  containerStyle?: any;
}

const HORIZONTAL_PADDING = scale(12);
const CARD_GAP = scale(4);

const CARD_WIDTH =
  (SCREEN_WIDTH - HORIZONTAL_PADDING * 2 - CARD_GAP) / 2;

const ProductCard = ({ product, containerStyle }: ProductCardProps) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const inWishlist = useAppSelector(selectIsInWishlist(product.id ?? ''));

  if (!product.id) return null;

  return (
    <TouchableOpacity
      style={[styles.productCard, containerStyle]}
      activeOpacity={0.9}
      onPress={() => navigation.navigate('ProductDetail', { product })}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.image }} style={styles.productImage} />
        {product.isNew && (
          <View style={[styles.badgeContainer, { backgroundColor: colors.success }]}>
            <Text style={styles.badgeText}>NEW</Text>
          </View>
        )}
        {product.isPopular && !product.isNew && (
          <View style={[styles.badgeContainer, { backgroundColor: colors.accentDark }]}>
            <Text style={styles.badgeText}>TRENDING</Text>
          </View>
        )}
        <TouchableOpacity
          style={styles.wishlistBtn}
          onPress={() => dispatch(toggleWishlist(product))}
        >
          <Ionicons
            name={inWishlist ? 'heart' : 'heart-outline'}
            size={moderateScale(16)}
            color={inWishlist ? colors.error : colors.textSecondary}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.productInfo}>
        <Text style={styles.productCategory}>{product.category || 'Category'}</Text>
        <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={moderateScale(13)} color={colors.accent} />
          <Text style={styles.ratingText}>{product.rating ? product.rating.toFixed(1) : '0.0'}</Text>
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.productPrice}>₹{product.price || 0}</Text>
          <Text style={styles.OrignalPrice}>₹2500</Text>
          <TouchableOpacity
            style={styles.addToCartBtn}
            onPress={() => {
              const size = (product.sizes && product.sizes[0]) || 'M';
              dispatch(addToCart({ product, size, quantity: 1 }));
              navigation.navigate('MainTabs', { screen: 'CartTab', params: { addedAt: Date.now() } });
            }}
          >
            <Ionicons name="add" size={moderateScale(18)} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  productCard: {
    width: CARD_WIDTH,
    backgroundColor: '#ffffff',
    borderRadius: moderateScale(12),
    marginRight: scale(12),
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  imageContainer: {
    width: '100%',
    height: verticalScale(150),
    backgroundColor: '#f1f3f5',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  badgeContainer: {
    position: 'absolute',
    top: verticalScale(6),
    left: scale(6),
    paddingHorizontal: scale(6),
    paddingVertical: verticalScale(2),
    borderRadius: moderateScale(4),
  },
  badgeText: {
    color: '#ffffff',
    fontSize: moderateScale(8),
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  wishlistBtn: {
    position: 'absolute',
    top: verticalScale(6),
    right: scale(6),
    width: moderateScale(26),
    height: moderateScale(26),
    borderRadius: moderateScale(13),
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(3),
    elevation: 3,
  },
  productInfo: { padding: moderateScale(10) },
  productCategory: {
    fontSize: moderateScale(9),
    color: colors.textMuted,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  productName: {
    fontSize: moderateScale(13),
    color: colors.text,
    fontWeight: '700',
    marginTop: verticalScale(2),
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(4),
  },
  ratingText: {
    fontSize: moderateScale(10),
    fontWeight: '700',
    color: colors.textSecondary,
    marginLeft: scale(3),
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: verticalScale(8),
  },
  productPrice: {
    fontSize: moderateScale(14),
    fontWeight: '900',
    color: colors.text,
  },
  OrignalPrice: {
    fontSize: moderateScale(12),
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  addToCartBtn: {
    width: moderateScale(26),
    height: moderateScale(26),
    borderRadius: moderateScale(13),
    backgroundColor: colors.accentDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
});