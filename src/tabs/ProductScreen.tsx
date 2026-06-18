import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
  StatusBar,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Product, RootStackParamList } from '../types/type';
import ProductCard from '../component/ProductCard';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import { scale, verticalScale, moderateScale } from '../utils/responsive';
import { PRODUCTS } from '../data/products';

const CATEGORY_DATA = [
  { id: 'all', name: 'All', category: 'All', image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=300&auto=format&fit=crop' },
  { id: 'c1', name: 'Silk Saree', category: 'Traditional', image: 'https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?w=300&auto=format&fit=crop' },
  { id: 'c2', name: 'Party Saree', category: 'Traditional', image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=300&auto=format&fit=crop' },
  { id: 'c3', name: 'Tops', category: 'Tops', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&auto=format&fit=crop' },
  { id: 'c4', name: 'Dresses', category: 'Dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&auto=format&fit=crop' },
  { id: 'c5', name: 'Accessories', category: 'Accessories', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300&auto=format&fit=crop' },
  { id: 'c6', name: 'Bottoms', category: 'Bottoms', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&auto=format&fit=crop' },
];

const ProductScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'default' | 'lowHigh' | 'highLow' | 'rating'>('default');

  const [showSearch, setShowSearch] = useState(false);
  const searchInputRef = useRef<TextInput>(null);

  useEffect(() => {
    let updateParams = false;
    let newParams: any = {};
    if (route.params?.category) {
      setSelectedCategory(route.params.category);
      newParams.category = undefined;
      updateParams = true;
    }
    if (route.params?.searchQuery !== undefined) {
      setSearchQuery(route.params.searchQuery);
      if (route.params.searchQuery !== '') {
        setShowSearch(true);
      }
      newParams.searchQuery = undefined;
      updateParams = true;
    }
    if (updateParams) {
      navigation.setParams(newParams);
    }
  }, [route.params?.category, route.params?.searchQuery, navigation]);

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'lowHigh') return (a.price ?? 0) - (b.price ?? 0);
    if (sortBy === 'highLow') return (b.price ?? 0) - (a.price ?? 0);
    if (sortBy === 'rating') return (b.rating ?? 0) - (a.rating ?? 0);
    return 0;
  });

  const renderHeader = () => (
    <View>
      <View style={styles.categoriesWrapper}>
        <FlatList
          data={CATEGORY_DATA}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.categoryItem}
              activeOpacity={0.8}
              onPress={() => setSelectedCategory(item.category)}
            >
              <View
                style={[
                  styles.categoryImageWrapper,
                  selectedCategory === item.category && styles.activeCategoryImageWrapper,
                ]}
              >
                <Image source={{ uri: item.image }} style={styles.categoryImage} />
                {selectedCategory === item.category && (
                  <View style={styles.categoryActiveOverlay} />
                )}
              </View>
              <Text
                style={[
                  styles.categoryLabel,
                  selectedCategory === item.category && styles.activeCategoryLabel,
                ]}
                numberOfLines={1}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <View style={styles.sortWrapper}>
        <Text style={styles.resultsCount}>{sortedProducts.length} Items Found</Text>
        <View style={styles.sortButtons}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              style={[styles.sortButton, sortBy === 'default' && styles.activeSortButton]}
              onPress={() => setSortBy('default')}
            >
              <Text style={[styles.sortButtonText, sortBy === 'default' && styles.activeSortButtonText]}>Featured</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.sortButton, sortBy === 'lowHigh' && styles.activeSortButton]}
              onPress={() => setSortBy('lowHigh')}
            >
              <Text style={[styles.sortButtonText, sortBy === 'lowHigh' && styles.activeSortButtonText]}>₹ Low-High</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.sortButton, sortBy === 'highLow' && styles.activeSortButton]}
              onPress={() => setSortBy('highLow')}
            >
              <Text style={[styles.sortButtonText, sortBy === 'highLow' && styles.activeSortButtonText]}>₹ High-Low</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.sortButton, sortBy === 'rating' && styles.activeSortButton]}
              onPress={() => setSortBy('rating')}
            >
              <Text style={[styles.sortButtonText, sortBy === 'rating' && styles.activeSortButtonText]}>★ Rating</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent={false} backgroundColor="#ffffff" />

      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top > 0 ? insets.top + verticalScale(8) : verticalScale(16),
            paddingBottom: verticalScale(12),
          },
        ]}
      >
        {!showSearch ? (
          <View style={styles.row}>
            <Text style={styles.headerTitle}>Boutique Catalogue</Text>
            <TouchableOpacity
              onPress={() => {
                setShowSearch(true);
                setTimeout(() => {
                  searchInputRef.current?.focus();
                }, 200);
              }}
            >
              <View style={styles.headerCartButton}>
                <EvilIcons name="search" size={moderateScale(30)} color="#000" />
              </View>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.searchContainer}>
            <EvilIcons name="search" size={moderateScale(26)} color="#777" />
            <TextInput
              ref={searchInputRef}
              style={styles.searchInput}
              placeholder="Search products..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#999"
            />
            <TouchableOpacity
              onPress={() => {
                setSearchQuery('');
                setShowSearch(false);
              }}
            >
              <EvilIcons name="close" size={moderateScale(28)} color="#000" />
            </TouchableOpacity>
          </View>
        )}
      </View>

      {sortedProducts.length > 0 ? (
        <FlatList
          ListHeaderComponent={renderHeader}
          data={sortedProducts}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              containerStyle={{ width: '48%', marginRight: 0 }}
            />
          )}
          keyExtractor={(item) => item.id ?? ''}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.gridList}
          columnWrapperStyle={styles.columnWrapper}
        />
      ) : (
        <ScrollView>
          {renderHeader()}
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={moderateScale(64)} color={colors.textMuted} />
            <Text style={styles.emptyTitle}>No Products Found</Text>
            <Text style={styles.emptySubtitle}>Try modifying your search or select another category.</Text>
            <TouchableOpacity
              style={styles.resetBtn}
              onPress={() => { setSelectedCategory('All'); setSearchQuery(''); setSortBy('default'); }}
            >
              <Text style={styles.resetBtnText}>Reset Filters</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
    backgroundColor: '#ffffff',
    paddingHorizontal: scale(16),
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.05,
    shadowRadius: moderateScale(4),
    elevation: 3,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: moderateScale(20),
    fontWeight: '900',
    color: colors.text,
    letterSpacing: -0.5,
  },
  headerCartButton: {
    width: moderateScale(35),
    height: moderateScale(35),
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: moderateScale(10),
    paddingHorizontal: scale(12),
    height: verticalScale(45),
  },
  searchInput: {
    flex: 1,
    fontSize: moderateScale(16),
    marginLeft: scale(8),
    color: '#000',
  },
  categoriesWrapper: {
    backgroundColor: '#ffffff',
    paddingVertical: verticalScale(10),
  },
  categoriesList: {
    paddingHorizontal: scale(12),
  },
  categoryItem: {
    alignItems: 'center',
    marginHorizontal: scale(8),
    width: scale(68),
  },
  categoryImageWrapper: {
    width: moderateScale(64),
    height: moderateScale(64),
    borderRadius: moderateScale(32),
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.08,
    shadowRadius: moderateScale(4),
    elevation: 3,
    overflow: 'hidden',
  },
  activeCategoryImageWrapper: {
    borderColor: colors.accentDark,
    borderWidth: 2.5,
  },
  categoryActiveOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(179, 0, 46, 0.18)',
  },
  categoryImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  categoryLabel: {
    fontSize: moderateScale(10),
    color: colors.textSecondary,
    marginTop: verticalScale(5),
    fontWeight: '600',
    textAlign: 'center',
  },
  activeCategoryLabel: {
    color: colors.accentDark,
    fontWeight: '800',
  },
  sortWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(10),
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: verticalScale(8),
  },
  resultsCount: {
    fontSize: moderateScale(12),
    fontWeight: '700',
    color: colors.textSecondary,
    width: scale(90),
  },
  sortButtons: {
    flex: 1,
    marginLeft: scale(8),
  },
  sortButton: {
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(6),
    backgroundColor: colors.background,
    marginRight: scale(6),
    borderWidth: 1,
    borderColor: colors.border,
  },
  activeSortButton: {
    backgroundColor: 'rgba(245, 124, 0, 0.1)',
    borderColor: colors.accentDark,
  },
  sortButtonText: {
    fontSize: moderateScale(11),
    fontWeight: '600',
    color: colors.textSecondary,
  },
  activeSortButtonText: {
    color: colors.accentDark,
    fontWeight: '700',
  },
  gridList: {
    paddingHorizontal: scale(12),
    paddingBottom: verticalScale(24),
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: verticalScale(12),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(32),
    marginTop: verticalScale(60),
  },
  emptyTitle: {
    fontSize: moderateScale(18),
    fontWeight: '800',
    color: colors.text,
    marginTop: verticalScale(16),
  },
  emptySubtitle: {
    fontSize: moderateScale(13),
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: verticalScale(6),
    lineHeight: moderateScale(18),
  },
  resetBtn: {
    backgroundColor: colors.accentDark,
    paddingHorizontal: scale(18),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(8),
    marginTop: verticalScale(20),
  },
  resetBtnText: {
    color: '#ffffff',
    fontSize: moderateScale(13),
    fontWeight: '700',
  },
});

export default ProductScreen;