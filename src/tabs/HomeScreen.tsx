import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  FlatList,
  StatusBar,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { RootStackParamList } from '../types/type';
import Feather from 'react-native-vector-icons/Feather';
import ProductCard from '../component/ProductCard';
import Categories from '../component/Categories';
import { PRODUCTS } from '../data/products';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import { scale, verticalScale, moderateScale } from '../utils/responsive';


const { width } = Dimensions.get('window');

const CATEGORY_DATA = [
  { id: 'c1', name: 'Silk Saree', image: 'https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?w=300&auto=format&fit=crop' },
  { id: 'c2', name: 'Party Saree', image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=300&auto=format&fit=crop' },
  { id: 'c3', name: 'Tops', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&auto=format&fit=crop' },
  { id: 'c4', name: 'Dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&auto=format&fit=crop' },
  { id: 'c5', name: 'Accessories', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300&auto=format&fit=crop' },
];

const newArrivals = PRODUCTS.filter(p => p.isNew);
const popularProducts = PRODUCTS.filter(p => p.isPopular);


const PROMO_BANNERS: any[] = [
  {
    id: 'b1',
    title: 'Festive Season Sale',
    subtitle: 'Exquisite traditional wear designs',
    discount: 'UP TO 30% OFF',
    bgGradient: ['#7c4dff', '#b39ddb'],
  },
  {
    id: 'b2',
    title: 'Summer Tops Collection',
    subtitle: 'Breathable linens and chic knits',
    discount: 'FLAT 15% OFF',
    bgGradient: ['#f57c00', '#f9a825'],
  },
  {
    id: 'b3',
    title: 'Accessories Spotlight',
    subtitle: 'Handcrafted premium jewelry',
    discount: 'EXTRA 10% OFF',
    bgGradient: ['#1a1a1a', '#5f6368'],
  },
];


const HomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  // const cartCount = useAppSelector(selectCartCount); // currently unused
  const insets = useSafeAreaInsets();

  const carouselRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [showSearch, setShowSearch] = useState(false);
  const searchInputRef = useRef<TextInput>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const onViewRef = useRef((info: { viewableItems: any[] }) => {
    if (info.viewableItems.length > 0) {
      setCurrentIndex(info.viewableItems[0].index || 0);
    }
  });
  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });


  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (currentIndex + 1) % PROMO_BANNERS.length;
      carouselRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    }, 3500);
    return () => clearInterval(timer);
  }, [currentIndex]);




  const handleCategoryPress = (category: string) => {
    navigation.navigate('MainTabs', {
      screen: 'MenuTab',
      params: { category },
    });
  };

  const renderBannerItem = ({ item }: { item: typeof PROMO_BANNERS[0] }) => (
    <View style={[styles.bannerCard, { backgroundColor: item.bgGradient[0] }]}>
      <View style={styles.bannerInfo}>
        <Text style={styles.bannerDiscount}>{item.discount}</Text>
        <Text style={styles.bannerTitle}>{item.title}</Text>
        <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
        <TouchableOpacity
          style={styles.bannerButton}
          onPress={() => handleCategoryPress(item.id === 'b2' ? 'Tops' : 'Traditional')}
        >
          <Text style={styles.bannerButtonText}>Shop Now</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.bannerVisual}>
        <Ionicons name="sparkles" size={moderateScale(80)} color="rgba(255,255,255,0.15)" />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent={false} backgroundColor="#ffffff" />

      <View
        style={[
          styles.header,
          { paddingTop: insets.top > 0 ? insets.top + verticalScale(8) : verticalScale(16) },
        ]}
      >
        {!showSearch ? (
          <View style={styles.headerTop}>
            <View style={styles.headerLeft}>
              <TouchableOpacity
                style={styles.avatarPlaceholder}
                onPress={() =>
                  navigation.navigate("MainTabs", {
                    screen: "ProfileTab",
                  })
                }
              >
                <Text style={styles.avatarLetters}>MS</Text>
              </TouchableOpacity>

              <View>
                <Text style={styles.welcomeText}>Good Morning, Maya!</Text>
                <Text style={styles.brandText}>Mahaaguru Boutique</Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity
                style={styles.headerCartButton}
                onPress={() => navigation.navigate('Wishlist')}
              >
                <Feather name="heart" size={moderateScale(18)} color="#000" />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setShowSearch(true);

                  setTimeout(() => {
                    searchInputRef.current?.focus();
                  }, 200);
                }}
              >
                <EvilIcons name="search" size={moderateScale(30)} color="#000" />
              </TouchableOpacity>
            </View>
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
              returnKeyType="search"
              onSubmitEditing={() => {
                if (searchQuery.trim().length > 0) {
                  navigation.navigate('MainTabs', {
                    screen: 'MenuTab',
                    params: { searchQuery: searchQuery.trim() } as any,
                  });
                }
              }}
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

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* Promotion Slider */}
        <View style={styles.carouselContainer}>
          <FlatList
            ref={carouselRef}
            data={PROMO_BANNERS}
            renderItem={renderBannerItem}
            keyExtractor={(item) => item.id}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            snapToInterval={width - scale(32)}
            decelerationRate="fast"
            contentContainerStyle={styles.carouselList}
            onViewableItemsChanged={onViewRef.current}
            viewabilityConfig={viewConfigRef.current}
            onScrollToIndexFailed={(info) => {
              const wait = new Promise<void>(resolve => setTimeout(() => resolve(), 500));
              wait.then(() => {
                carouselRef.current?.scrollToIndex({ index: info.index, animated: true });
              });
            }}
          />

          <View style={styles.paginationDots}>
            {PROMO_BANNERS.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  currentIndex === index ? styles.activeDot : styles.inactiveDot
                ]}
              />
            ))}
          </View>
        </View>

        {/* Categories Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
        </View>


        <FlatList
          data={CATEGORY_DATA}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <Categories id={item.id} name={item.name} image={item.image} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: scale(12), paddingVertical: verticalScale(6) }}
        />

        {/* New Arrivals Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>New Arrivals</Text>
          <TouchableOpacity onPress={() => navigation.navigate('MainTabs', { screen: 'MenuTab' })}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={newArrivals}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <ProductCard product={item as any} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalProducts}
        />


        {/* Popular / Trending Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Trending Collections</Text>
          <TouchableOpacity onPress={() => navigation.navigate('MainTabs', { screen: 'MenuTab' })}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>


        <FlatList
          data={popularProducts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ProductCard
              product={item as any}
              containerStyle={styles.gridCard}
            />
          )}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.productGrid}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(16),
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.05,
    shadowRadius: moderateScale(4),
    elevation: 3,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(16),
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarPlaceholder: {
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: moderateScale(22),
    backgroundColor: '#fdeae7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
  },
  avatarLetters: {
    fontSize: moderateScale(16),
    fontWeight: '800',
    color: colors.accentDark,
  },
  welcomeText: {
    fontSize: moderateScale(13),
    color: colors.textSecondary,
    fontWeight: '600',
  },
  brandText: {
    fontSize: moderateScale(20),
    color: colors.text,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  headerCartButton: {
    width: moderateScale(35),
    height: moderateScale(35),
    gap: scale(6),
    borderRadius: moderateScale(20),
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadge: {
    position: 'absolute',
    top: verticalScale(4),
    right: scale(4),
    backgroundColor: colors.accentDark,
    borderRadius: moderateScale(8),
    minWidth: scale(16),
    height: verticalScale(16),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(2),
  },
  cartBadgeText: {
    color: '#ffffff',
    fontSize: moderateScale(9),
    fontWeight: 'bold',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: moderateScale(12),
    paddingHorizontal: scale(14),
    height: verticalScale(48),
    borderWidth: 1,
    borderColor: '#eaeaea',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: verticalScale(1) },
    shadowOpacity: 0.05,
    shadowRadius: moderateScale(2),
    elevation: 1,
  },
  searchIcon: {
    marginRight: scale(10),
  },
  searchText: {
    fontSize: moderateScale(14),
    color: colors.textSecondary,
    fontWeight: '500',
  },
  scrollContent: {
    paddingBottom: verticalScale(24),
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
  carouselContainer: {
    marginVertical: verticalScale(16),
  },
  carouselList: {
    paddingHorizontal: scale(16),
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(10),
  },
  dot: {
    height: verticalScale(6),
    borderRadius: moderateScale(3),
    marginHorizontal: scale(4),
  },
  activeDot: {
    width: scale(18),
    backgroundColor: colors.accentDark,
  },
  inactiveDot: {
    width: scale(6),
    backgroundColor: colors.border,
  },
  bannerCard: {
    width: width - scale(32),
    height: verticalScale(160),
    borderRadius: moderateScale(16),
    marginRight: scale(12),
    padding: moderateScale(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden',
  },
  bannerInfo: {
    flex: 1,
    zIndex: 2,
  },
  bannerDiscount: {
    color: '#ffffff',
    fontSize: moderateScale(11),
    fontWeight: '900',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(4),
    alignSelf: 'flex-start',
    letterSpacing: 1,
  },
  bannerTitle: {
    color: '#ffffff',
    fontSize: moderateScale(19),
    fontWeight: '800',
    marginTop: verticalScale(8),
  },
  bannerSubtitle: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: moderateScale(12),
    marginTop: verticalScale(2),
    fontWeight: '500',
  },
  bannerButton: {
    backgroundColor: '#ffffff',
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(7),
    borderRadius: moderateScale(8),
    marginTop: verticalScale(12),
    alignSelf: 'flex-start',
  },
  bannerButtonText: {
    color: colors.text,
    fontSize: moderateScale(11),
    fontWeight: '700',
  },
  bannerVisual: {
    position: 'absolute',
    right: -scale(10),
    bottom: -verticalScale(10),
    opacity: 0.8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(16),
    marginTop: verticalScale(18),
    marginBottom: verticalScale(10),
  },
  sectionTitle: {
    fontSize: moderateScale(16),
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.2,
  },
  viewAllText: {
    fontSize: moderateScale(13),
    fontWeight: '700',
    color: colors.accentDark,
  },
  horizontalProducts: {
    paddingLeft: scale(16),
    paddingBottom: verticalScale(8),
  },
  productGrid: {
    paddingHorizontal: scale(12),
    paddingBottom: verticalScale(10),
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: verticalScale(12),
  },
  gridCard: {
    width: '48%',
    marginRight: 0,
  },
});

export default HomeScreen;