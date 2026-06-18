import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { colors } from "../theme"
import Ionicons from 'react-native-vector-icons/Ionicons';
import type { CartItem as CartItemType } from "../store/cartSlice";
import { useAppDispatch } from "../store/hooks";
import { updateQuantity, removeFromCart } from "../store/cartSlice";
import { scale, verticalScale, moderateScale } from '../utils/responsive';

const CartItem = (item: CartItemType) => {
    const dispatch = useAppDispatch();

    return (
        <View key={item.id} style={styles.cartCard}>
            <Image source={{ uri: item.product.image }} style={styles.cardImage} />
            <View style={styles.cardInfo}>
                <View style={styles.cardHeaderRow}>
                    <Text style={styles.cardName} numberOfLines={1}>
                        {item.product.name}
                    </Text>
                    <TouchableOpacity onPress={() => dispatch(removeFromCart(item.id))}>
                        <Ionicons name="trash-outline" size={moderateScale(18)} color={colors.badge} />
                    </TouchableOpacity>
                </View>

                <Text style={styles.cardDetailText}>Size: <Text style={styles.boldText}>{item.size}</Text></Text>
                <Text style={styles.cardDetailText}>Price: <Text style={styles.boldText}>₹{item.product.price}</Text></Text>

                <View style={styles.cardFooterRow}>
                    <Text style={styles.cardSubtotal}>₹{item.product.price * item.quantity}</Text>

                    <View style={styles.qtyControls}>
                        <TouchableOpacity
                            style={styles.qtyBtn}
                            onPress={() => dispatch(updateQuantity({ cartItemId: item.id, quantity: item.quantity - 1 }))}
                        >
                            <Ionicons name="remove" size={moderateScale(14)} color={colors.text} />
                        </TouchableOpacity>
                        <Text style={styles.qtyVal}>{item.quantity}</Text>
                        <TouchableOpacity
                            style={styles.qtyBtn}
                            onPress={() => dispatch(updateQuantity({ cartItemId: item.id, quantity: item.quantity + 1 }))}
                        >
                            <Ionicons name="add" size={moderateScale(14)} color={colors.text} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    )
}
export default CartItem

const styles = StyleSheet.create({
    cartCard: {
        flexDirection: 'row',
        backgroundColor: '#ffffff',
        borderRadius: moderateScale(12),
        borderWidth: 1,
        borderColor: colors.border,
        padding: moderateScale(12),
        marginBottom: verticalScale(12),
    },
    cardImage: {
        width: scale(80),
        height: verticalScale(90),
        borderRadius: moderateScale(8),
        resizeMode: 'cover',
        backgroundColor: '#f1f3f5',
    },
    cardInfo: {
        flex: 1,
        marginLeft: scale(12),
        justifyContent: 'space-between',
    },
    cardHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardName: {
        fontSize: moderateScale(14),
        fontWeight: '800',
        color: colors.text,
        flex: 0.9,
    },
    cardDetailText: {
        fontSize: moderateScale(12),
        color: colors.textSecondary,
        marginTop: verticalScale(2),
    },
    boldText: {
        fontWeight: '700',
        color: colors.text,
    },
    cardFooterRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: verticalScale(6),
    },
    cardSubtotal: {
        fontSize: moderateScale(15),
        fontWeight: '900',
        color: colors.accentDark,
    },
    qtyControls: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: moderateScale(6),
        height: verticalScale(28),
    },
    qtyBtn: {
        width: scale(28),
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    qtyVal: {
        fontSize: moderateScale(12),
        fontWeight: '800',
        color: colors.text,
        paddingHorizontal: scale(8),
    },
})