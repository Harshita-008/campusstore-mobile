import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';
import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View>
      <View>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={`${product.name} photo`}
        />
        {/* price sticker on the top left of the photo */}
        <View style={styles.priceTag}>
          <Text style={styles.priceText}>₹{product.price}</Text>
        </View>
      </View>

      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>

      <Pressable
        style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
        onPress={() => onAdd(product)}
        accessibilityRole="button"
        accessibilityLabel={`Add ${product.name}`}>
        <Text style={styles.addText}>ADD</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 6,
    backgroundColor: colors.orangeLine,
  },
  priceTag: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: colors.orange,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderTopLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  priceText: {
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.white,
  },
  // minHeight keeps cards same size for 1 or 2 line names
  name: {
    fontFamily: fonts.bold,
    fontSize: 14,
    lineHeight: 18,
    minHeight: 36,
    color: colors.text,
    marginTop: 8,
  },
  quantity: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.muted,
    marginTop: 2,
  },
  addButton: {
    borderWidth: 1.5,
    borderColor: colors.teal,
    borderRadius: 6,
    paddingVertical: 7,
    alignItems: 'center',
    marginTop: 8,
  },
  pressed: {
    backgroundColor: colors.orangeLine,
  },
  addText: {
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.teal,
  },
});
