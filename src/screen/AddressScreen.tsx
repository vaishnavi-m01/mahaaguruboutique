import React, { useState } from 'react';
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme';

interface Address {
    id: string;
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    isDefault?: boolean;
}

const AddressListScreen = () => {
    const [selectedAddress, setSelectedAddress] = useState('1');
    const navigation = useNavigation<any>();
    const [addresses, setAddresses] = useState<Address[]>([
        {
            id: '1',
            name: 'Vaishnavi M',
            phone: '9876543210',
            address: '12, Anna Nagar',
            city: 'Coimbatore',
            state: 'Tamil Nadu',
            pincode: '641001',
            isDefault: true,
        },
        {
            id: '2',
            name: 'Vaishnavi M',
            phone: '9876543210',
            address: '45, Gandhi Street',
            city: 'Chennai',
            state: 'Tamil Nadu',
            pincode: '600001',
        },
        {
            id: '3',
            name: 'Vaishnavi M',
            phone: '9876543210',
            address: '100, Cross Road',
            city: 'Madurai',
            state: 'Tamil Nadu',
            pincode: '625001',
        },
    ]);

    const deleteAddress = (id: string) => {
        Alert.alert(
            'Delete Address',
            'Are you sure you want to delete this address?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        setAddresses(prev =>
                            prev.filter(item => item.id !== id),
                        );
                    },
                },
            ],
        );
    };

    const renderItem = ({ item }: { item: Address }) => (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setSelectedAddress(item.id)}
            style={[
                styles.card,
                selectedAddress === item.id && styles.selectedCard,
            ]}>
            <View style={styles.row}>
                {/* Radio Button */}
                <View style={styles.radioContainer}>
                    <View
                        style={[
                            styles.radioOuter,
                            selectedAddress === item.id &&
                            styles.radioOuterSelected,
                        ]}>
                        {selectedAddress === item.id && (
                            <View style={styles.radioInner} />
                        )}
                    </View>
                </View>

                {/* Content */}
                <View style={styles.details}>
                    {/* Top Row */}
                    <View style={styles.topRow}>
                        <View style={{ flex: 1 }}>
                            <View style={styles.nameRow}>
                                <Text style={styles.name}>{item.name}</Text>

                                {item.isDefault && (
                                    <View style={styles.defaultBadge}>
                                        <Text style={styles.defaultText}>
                                            Default
                                        </Text>
                                    </View>
                                )}
                            </View>

                            <Text style={styles.phone}>{item.phone}</Text>
                        </View>

                        {/* Icons */}
                        <View style={styles.iconRow}>
                            <TouchableOpacity
                                style={styles.iconButton}
                                onPress={() => Alert.alert('Edit')}>
                                <Icon
                                    name="pencil-outline"
                                    size={20}
                                    color="#444"
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.iconButton}
                                onPress={() => deleteAddress(item.id)}>
                                <Icon
                                    name="delete-outline"
                                    size={20}
                                    color={colors.accent}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <Text style={styles.address}>
                        {item.address}
                        {'\n'}
                        {item.city}, {item.state} - {item.pincode}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={addresses}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    padding: 16,
                    paddingBottom: 100,
                }}
            />

            <TouchableOpacity
                style={styles.addButton}
                onPress={() => navigation.navigate("AddAddress")}>
                <Icon
                    name="plus"
                    size={22}
                    color="#fff"
                />
                <Text style={styles.addButtonText}>
                    Add New Address
                </Text>
            </TouchableOpacity>
        </View>
    );
};

export default AddressListScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },

    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#ECECEC',
        elevation: 1,
    },

    selectedCard: {
        borderColor: colors.accent,
        borderWidth: 2,
    },

    row: {
        flexDirection: 'row',
    },

    radioContainer: {
        justifyContent: 'center',
        marginRight: 15,
    },

    radioOuter: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: '#CFCFCF',
        justifyContent: 'center',
        alignItems: 'center',
    },

    radioOuterSelected: {
        borderColor: '#C2185B',
    },

    radioInner: {
        width: 11,
        height: 11,
        borderRadius: 6,
        backgroundColor: colors.accent,
    },

    details: {
        flex: 1,
    },

    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },

    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    name: {
        fontSize: 17,
        fontWeight: '700',
        color: '#222',
    },

    defaultBadge: {
        backgroundColor: '#4CAF50',
        borderRadius: 20,
        paddingHorizontal: 8,
        paddingVertical: 3,
        marginLeft: 8,
    },

    defaultText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '600',
    },

    phone: {
        marginTop: 5,
        fontSize: 14,
        color: '#666',
    },

    address: {
        marginTop: 8,
        fontSize: 14,
        color: '#555',
        lineHeight: 22,
    },

    iconRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    iconButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#F7F7F7',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },

    addButton: {
        position: 'absolute',
        left: 16,
        right: 16,
        bottom: 20,
        height: 55,
        borderRadius: 14,
        backgroundColor: colors.accent,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        elevation: 5,
        marginBottom: 12
    },

    addButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
        marginLeft: 8,
    },
});