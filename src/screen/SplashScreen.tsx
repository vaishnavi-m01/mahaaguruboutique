import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/type';
import { colors } from '../theme';
import { scale, verticalScale, moderateScale } from '../utils/responsive';

const SplashScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    //  Run premium entry animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
    ]).start();

    // Auto-navigate to MainTabs after 2.5 seconds
    const timer = setTimeout(() => {
      navigation.replace('MainTabs');
    }, 2500);

    return () => clearTimeout(timer);
  }, [fadeAnim, scaleAnim, navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* Decorative luxury circles */}
      <View style={[styles.circle, styles.circleTop]} />
      <View style={[styles.circle, styles.circleBottom]} />

      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        {/* Elegant Logo Emblem */}
        <View style={styles.logoBadge}>
          <Text style={styles.logoText}>M</Text>
        </View>

        <Text style={styles.title}>MAHAAGURU</Text>
        <Text style={styles.subtitle}>BOUTIQUE</Text>
        
        <View style={styles.divider} />
        
        <Text style={styles.tagline}>PREMIUM STYLE & TRADITION</Text>
      </Animated.View>

      <Text style={styles.version}>v1.0.0</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111315', // Premium dark aesthetic background
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    position: 'absolute',
    width: moderateScale(250),
    height: moderateScale(250),
    borderRadius: moderateScale(125),
    backgroundColor: colors.accent,
    opacity: 0.03,
  },
  circleTop: {
    top: verticalScale(-50),
    left: scale(-50),
  },
  circleBottom: {
    bottom: verticalScale(-50),
    right: scale(-50),
  },
  content: {
    alignItems: 'center',
  },
  logoBadge: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(40),
    backgroundColor: 'rgba(249, 168, 37, 0.15)', // transparent gold
    borderWidth: 2,
    borderColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(20),
  },
  logoText: {
    color: colors.accent,
    fontSize: moderateScale(40),
    fontWeight: '900',
    fontStyle: 'italic',
  },
  title: {
    color: '#ffffff',
    fontSize: moderateScale(28),
    fontWeight: '900',
    letterSpacing: moderateScale(6),
    textAlign: 'center',
  },
  subtitle: {
    color: colors.accent,
    fontSize: moderateScale(22),
    fontWeight: '300',
    letterSpacing: moderateScale(10),
    marginTop: verticalScale(4),
    textAlign: 'center',
  },
  divider: {
    width: scale(40),
    height: verticalScale(2),
    backgroundColor: colors.accent,
    marginVertical: verticalScale(20),
  },
  tagline: {
    color: '#9aa0a6',
    fontSize: moderateScale(10),
    letterSpacing: moderateScale(3),
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  version: {
    position: 'absolute',
    bottom: verticalScale(30),
    color: '#5f6368',
    fontSize: moderateScale(12),
    letterSpacing: 1,
  },
});

export default SplashScreen;