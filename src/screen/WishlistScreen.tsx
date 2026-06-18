import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Product, RootStackParamList } from '../types/type';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectWishlist, toggleWishlist } from '../store/wishlistSlice';
import { addToCart } from '../store/cartSlice';
import { PRODUCTS } from '../data/products';
import { scale, verticalScale, moderateScale } from '../utils/responsive';

const WishlistScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const wishlist = useAppSelector(selectWishlist);

  const handleRemove = (product: Product) => {
    dispatch(toggleWishlist(product));
  };

  const handleAddToCart = (product: Product) => {
    const selectedSize = (product.sizes && product.sizes[0]) || 'M';
    dispatch(addToCart({ product, size: selectedSize, quantity: 1 }));
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconWrap}>
        <Ionicons name="heart-outline" size={moderateScale(64)} color={colors.border} />
      </View>
      <Text style={styles.emptyTitle}>Your Wishlist is Empty</Text>
      <Text style={styles.emptySubtitle}>
        Save your favourite pieces here and come back to them anytime.
      </Text>
      <TouchableOpacity
        style={styles.exploreBtnMain}
        onPress={() => navigation.navigate('MainTabs', { screen: 'MenuTab' })}
        activeOpacity={0.85}
      >
        <Ionicons name="grid-outline" size={moderateScale(16)} color="#fff" style={{ marginRight: scale(8) }} />
        <Text style={styles.exploreBtnText}>Explore Boutique</Text>
      </TouchableOpacity>
    </View>
  );

  const renderItem = ({ item }: { item: Product }) => {
    // Merge with latest product data to ensure colorVariants are present (fixes cached items)
    const fullProduct = PRODUCTS.find(p => p.id === item.id) || item;

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.92}
        onPress={() => navigation.navigate('ProductDetail', { product: fullProduct })}
      >
        {/* Product Image */}
        <View style={styles.imageBox}>
          <Image source={{ uri: item.image }} style={styles.productImage} />

          {/* Badges */}
          {item.isNew && (
            <View style={[styles.badge, { backgroundColor: colors.success }]}>
              <Text style={styles.badgeText}>NEW</Text>
            </View>
          )}
          {item.isPopular && !item.isNew && (
            <View style={[styles.badge, { backgroundColor: colors.accentDark }]}>
              <Text style={styles.badgeText}>HOT</Text>
            </View>
          )}

          {/* Remove Heart */}
          <TouchableOpacity
            style={styles.heartBtn}
            onPress={() => handleRemove(item)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="heart" size={moderateScale(17)} color={colors.error} />
          </TouchableOpacity>
        </View>

        {/* Product Info */}
        <View style={styles.infoBox}>
          {item.category && (
            <Text style={styles.categoryLabel} numberOfLines={1}>
              {item.category.toUpperCase()}
            </Text>
          )}
          <Text style={styles.productName} numberOfLines={2}>
            {item.name}
          </Text>

          <View style={styles.ratingRow}>
            <Ionicons name="star" size={moderateScale(11)} color={colors.accent} />
            <Text style={styles.ratingText}>{item.rating?.toFixed(1)}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{item.price}</Text>
          </View>

          {/* Add to Cart */}
          <TouchableOpacity
            style={styles.cartBtn}
            onPress={() => handleAddToCart(item)}
            activeOpacity={0.85}
          >
            <Ionicons name="cart-outline" size={moderateScale(14)} color={colors.accentDark} style={{ marginRight: scale(5) }} />
            <Text style={styles.cartBtnText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Subtitle */}
      {wishlist.length > 0 && (
        <View style={styles.subHeader}>
          <Text style={styles.subHeaderText}>
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('MainTabs', { screen: 'MenuTab' })}>
            <Text style={styles.continueShopping}>+ Continue Shopping</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={wishlist}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={[
          styles.listContent,
          wishlist.length === 0 && styles.emptyListContent,
        ]}
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default WishlistScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(14),
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.05,
    shadowRadius: moderateScale(4),
    elevation: 3,
  },
  backBtn: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(10),
  },
  headerCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: moderateScale(20),
    fontWeight: '900',
    color: colors.text,
    letterSpacing: -0.4,
  },
  countPill: {
    marginLeft: scale(8),
    backgroundColor: colors.accentDark,
    borderRadius: moderateScale(10),
    minWidth: scale(20),
    height: verticalScale(20),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(6),
  },
  countPillText: {
    color: '#ffffff',
    fontSize: moderateScale(11),
    fontWeight: '800',
  },
  moveAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(7),
    borderRadius: moderateScale(8),
    borderWidth: 1.5,
    borderColor: colors.accentDark,
    backgroundColor: 'rgba(179,0,46,0.05)',
  },
  moveAllText: {
    color: colors.accentDark,
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(10),
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  subHeaderText: {
    fontSize: moderateScale(13),
    color: colors.textSecondary,
    fontWeight: '600',
  },
  continueShopping: {
    fontSize: moderateScale(13),
    color: colors.accentDark,
    fontWeight: '700',
  },
  listContent: {
    padding: moderateScale(12),
    paddingBottom: verticalScale(40),
  },
  emptyListContent: {
    flexGrow: 1,
  },
  columnWrapper: {
    justifyContent: 'flex-start',
    gap: scale(8),
    marginBottom: verticalScale(8),
    paddingHorizontal: scale(4),
  },
  // Product Card
  card: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: moderateScale(14),
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.06,
    shadowRadius: moderateScale(6),
    elevation: 3,
  },
  imageBox: {
    width: '100%',
    height: verticalScale(110),
    backgroundColor: '#f1f3f5',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  badge: {
    position: 'absolute',
    top: verticalScale(8),
    left: scale(8),
    paddingHorizontal: scale(6),
    paddingVertical: verticalScale(2),
    borderRadius: moderateScale(4),
  },
  badgeText: {
    color: '#fff',
    fontSize: moderateScale(8),
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  heartBtn: {
    position: 'absolute',
    top: verticalScale(8),
    right: scale(8),
    width: moderateScale(30),
    height: moderateScale(30),
    borderRadius: moderateScale(15),
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.15,
    shadowRadius: moderateScale(4),
    elevation: 4,
  },
  infoBox: {
    padding: moderateScale(10),
  },
  categoryLabel: {
    fontSize: moderateScale(9),
    fontWeight: '800',
    color: colors.textMuted,
    letterSpacing: 0.5,
    marginBottom: verticalScale(2),
  },
  productName: {
    fontSize: moderateScale(13),
    fontWeight: '700',
    color: colors.text,
    lineHeight: moderateScale(18),
    minHeight: verticalScale(36),
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(4),
  },
  ratingText: {
    fontSize: moderateScale(11),
    fontWeight: '700',
    color: colors.textSecondary,
    marginLeft: scale(3),
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(6),
  },
  price: {
    fontSize: moderateScale(15),
    fontWeight: '900',
    color: colors.accentDark,
  },
  cartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: verticalScale(10),
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(8),
    borderWidth: 1.5,
    borderColor: colors.accentDark,
    backgroundColor: 'rgba(179,0,46,0.04)',
  },
  cartBtnText: {
    fontSize: moderateScale(12),
    fontWeight: '700',
    color: colors.accentDark,
  },
  // Empty State
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(40),
    paddingVertical: verticalScale(60),
  },
  emptyIconWrap: {
    width: moderateScale(110),
    height: moderateScale(110),
    borderRadius: moderateScale(55),
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(24),
    borderWidth: 2,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: verticalScale(4) },
    shadowOpacity: 0.06,
    shadowRadius: moderateScale(10),
    elevation: 4,
  },
  emptyTitle: {
    fontSize: moderateScale(20),
    fontWeight: '900',
    color: colors.text,
    textAlign: 'center',
    marginBottom: verticalScale(10),
    letterSpacing: -0.3,
  },
  emptySubtitle: {
    fontSize: moderateScale(14),
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: moderateScale(21),
    fontWeight: '500',
    marginBottom: verticalScale(32),
  },
  exploreBtnMain: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accentDark,
    paddingHorizontal: scale(28),
    paddingVertical: verticalScale(14),
    borderRadius: moderateScale(12),
    shadowColor: colors.accentDark,
    shadowOffset: { width: 0, height: verticalScale(4) },
    shadowOpacity: 0.3,
    shadowRadius: moderateScale(8),
    elevation: 6,
  },
  exploreBtnText: {
    color: '#ffffff',
    fontSize: moderateScale(15),
    fontWeight: '800',
  },
});