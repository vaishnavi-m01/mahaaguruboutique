import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import { colors } from '../theme';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CategoryData, RootStackParamList } from '../types/type';
import { scale, verticalScale, moderateScale } from '../utils/responsive';


const Categories = ({ name, image }: CategoryData) => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const handleCategoryPress = (categoryName: string) => {
        const paramCategory = categoryName.includes('Saree') ? 'Traditional' : categoryName;
        navigation.navigate('MainTabs', {
            screen: 'MenuTab',
            params: { category: paramCategory },
        });
    };

    return (
        <TouchableOpacity
            style={styles.categoryItem}
            activeOpacity={0.8}
            onPress={() => handleCategoryPress(name)}
        >
            <View style={styles.imageWrapper}>
                <Image source={{ uri: image }} style={styles.categoryImage} />
            </View>
            <Text style={styles.categoryLabel}>{name}</Text>
        </TouchableOpacity>
    );
};

export default Categories;

const styles = StyleSheet.create({
    categoriesWrapper: {
        marginVertical: verticalScale(10),
    },
    categoryContainer: {
        paddingHorizontal: scale(12),
    },
    categoryItem: {
        alignItems: 'center',
        marginHorizontal: scale(10),
        width: scale(72),
    },
    imageWrapper: {
        width: moderateScale(68),
        height: moderateScale(68),
        borderRadius: moderateScale(34),
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: verticalScale(2) },
        shadowOpacity: 0.1,
        shadowRadius: moderateScale(3),
        elevation: 3,
        overflow: 'hidden',
    },
    categoryImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    categoryLabel: {
        fontSize: moderateScale(12),
        color: colors.text,
        marginTop: verticalScale(8),
        fontWeight: '700',
        textAlign: 'center',
    },
});