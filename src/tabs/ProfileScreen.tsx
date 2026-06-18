import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
  Image,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors } from '../theme';
import { useAppSelector } from '../store/hooks';
import { selectOrders, selectCartCount } from '../store/cartSlice';
import { RootStackParamList } from '../types/type';
import { scale, verticalScale, moderateScale } from '../utils/responsive';

import {
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';

const ProfileScreen = () => {
  const orders = useAppSelector(selectOrders);
  const cartCount = useAppSelector(selectCartCount);
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [profileImage, setProfileImage] = useState<string | null>(null);
  // Simulated points logic: 150 points per order, minimum of 100 on signup
  const loyaltyPoints = 100 + orders.length * 150;
  const membershipLevel = loyaltyPoints >= 500 ? 'Platinum Member' : 'Gold Member';

  const menuOptions = [
    { icon: 'location-outline', label: 'Manage Shipping Address', action: 'AddressScreen' },
    { icon: 'card-outline', label: 'Payment Methods', action: 'payments' },
    { icon: 'notifications-outline', label: 'Notification Preferences', action: 'notifications' },
    { icon: 'help-circle-outline', label: 'Support & Help Center', action: 'help' },
    { icon: 'shield-checkmark-outline', label: 'Privacy & Security', action: 'privacy' },
  ];

  const handleMenuPress = (label: string, action?: string) => {
    if (action === 'AddressScreen') {
      navigation.navigate('AddressScreen');
      return;
    }
    Alert.alert('Boutique Settings', `${label} is currently a simulated feature for demo purposes.`);
  };

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out of Mahaaguru Boutique?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', onPress: () => Alert.alert('Signed Out', 'You have been signed out successfully.') },
    ]);
  };

  const openGallery = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 0.8,
      },
      response => {
        if (response.didCancel) return;

        if (response.assets?.length) {
          setProfileImage(response.assets[0].uri || null);
        }
      },
    );
  };

  const openCamera = () => {
    launchCamera(
      {
        mediaType: 'photo',
        quality: 0.8,
        saveToPhotos: true,
      },
      response => {
        if (response.didCancel) return;

        if (response.assets?.length) {
          setProfileImage(response.assets[0].uri || null);
        }
      },
    );
  };


  const showImagePicker = () => {
    Alert.alert(
      'Select Image',
      'Choose an option',
      [
        {
          text: 'Camera',
          onPress: openCamera,
        },
        {
          text: 'Gallery',
          onPress: openGallery,
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
    );
  };


  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      {/* Screen Header */}
      <View style={[styles.header, { paddingTop: insets.top > 0 ? insets.top + verticalScale(8) : verticalScale(14), paddingBottom: verticalScale(14) }]}>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity onPress={() => handleMenuPress('Edit Profile')}>
          <Ionicons name="create-outline" size={moderateScale(22)} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* User Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            {profileImage ? (
              <Image
                source={{ uri: profileImage }}
                style={styles.avatarImage}
              />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarLetters}>MS</Text>
              </View>
            )}

            <TouchableOpacity
              style={styles.editBadge}
              onPress={showImagePicker}
            >
              <Ionicons
                name="camera"
                size={moderateScale(12)}
                color="#fff"
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>Maya Sharma</Text>
          <Text style={styles.userEmail}>maya.sharma@example.com</Text>

          {/* Membership Badge */}
          <View style={[
            styles.membershipBadge,
            membershipLevel === 'Platinum Member' ? styles.platinumBadge : styles.goldBadge
          ]}>
            <Ionicons
              name="sparkles"
              size={moderateScale(12)}
              color={membershipLevel === 'Platinum Member' ? colors.text : colors.accentDark}
              style={{ marginRight: scale(4) }}
            />
            <Text style={[
              styles.membershipText,
              membershipLevel === 'Platinum Member' ? styles.platinumText : styles.goldText
            ]}>
              {membershipLevel}
            </Text>
          </View>
        </View>

        {/* Dynamic Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{orders.length}</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{cartCount}</Text>
            <Text style={styles.statLabel}>In Cart</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{loyaltyPoints}</Text>
            <Text style={styles.statLabel}>Points</Text>
          </View>
        </View>

        {/* Menu Options */}
        <View style={styles.menuContainer}>
          {menuOptions.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => handleMenuPress(option.label, option.action)}
            >
              <View style={styles.menuLeft}>
                <View style={styles.iconWrapper}>
                  <Ionicons name={option.icon} size={moderateScale(20)} color={colors.accentDark} />
                </View>
                <Text style={styles.menuLabel}>{option.label}</Text>
              </View>
              <Ionicons name="chevron-forward" size={moderateScale(16)} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={moderateScale(20)} color={colors.badge} style={{ marginRight: scale(8) }} />
          <Text style={styles.logoutBtnText}>Sign Out</Text>
        </TouchableOpacity>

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
  scrollContent: {
    paddingBottom: verticalScale(30),
  },
  profileCard: {
    backgroundColor: '#ffffff',
    alignItems: 'center',
    paddingVertical: verticalScale(24),
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: verticalScale(12),
  },
  avatarPlaceholder: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(40),
    backgroundColor: '#eedcfc', // light purple highlight
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(4),
    elevation: 3,
  },
  avatarLetters: {
    fontSize: moderateScale(28),
    fontWeight: '900',
    color: colors.theater,
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: colors.accentDark,
    width: moderateScale(24),
    height: moderateScale(24),
    borderRadius: moderateScale(12),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#ffffff',
  },
  userName: {
    fontSize: moderateScale(18),
    fontWeight: '800',
    color: colors.text,
  },
  userEmail: {
    fontSize: moderateScale(13),
    color: colors.textSecondary,
    marginTop: verticalScale(2),
    fontWeight: '500',
  },
  membershipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(5),
    borderRadius: moderateScale(12),
    marginTop: verticalScale(12),
  },
  goldBadge: {
    backgroundColor: 'rgba(255, 213, 79, 0.15)',
  },
  platinumBadge: {
    backgroundColor: '#f1f3f5',
    borderWidth: 1,
    borderColor: colors.border,
  },
  membershipText: {
    fontSize: moderateScale(11),
    fontWeight: '700',
  },
  goldText: {
    color: colors.accentDark,
  },
  platinumText: {
    color: colors.text,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    marginVertical: verticalScale(14),
    paddingVertical: verticalScale(16),
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: moderateScale(12),
    marginHorizontal: scale(16),
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statVal: {
    fontSize: moderateScale(18),
    fontWeight: '900',
    color: colors.text,
  },
  statLabel: {
    fontSize: moderateScale(11),
    color: colors.textSecondary,
    fontWeight: '600',
    marginTop: verticalScale(4),
  },
  statDivider: {
    width: 1,
    height: verticalScale(30),
    backgroundColor: colors.border,
  },
  menuContainer: {
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: scale(16),
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: verticalScale(14),
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: moderateScale(8),
    backgroundColor: '#fff3e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
  },
  menuLabel: {
    fontSize: moderateScale(13.5),
    fontWeight: '600',
    color: colors.text,
  },
  logoutBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    marginTop: verticalScale(20),
    marginHorizontal: scale(16),
    height: verticalScale(48),
    borderRadius: moderateScale(12),
    borderWidth: 1.5,
    borderColor: colors.badge,
  },
  logoutBtnText: {
    color: colors.badge,
    fontSize: moderateScale(14.5),
    fontWeight: '800',
  },
  avatarImage: {
    width: moderateScale(100),
    height: moderateScale(100),
    borderRadius: moderateScale(50),
  },
});

export default ProfileScreen;