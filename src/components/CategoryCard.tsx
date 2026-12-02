import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';
import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name}`}>
      {/* photo fills the tile, tile colour shows if it does not load */}
      <Image
        source={{ uri: category.image }}
        style={styles.image}
        resizeMode="cover"
        accessibilityLabel={`${category.name} photo`}
      />

      <View style={styles.nameBand}>
        <Text style={styles.name} numberOfLines={1}>
          {category.name}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    height: 120,
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: colors.teal,
  },
  pressed: {
    opacity: 0.8,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  // dark see-through band so the name is readable on any photo
  nameBand: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(11, 40, 39, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  name: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.white,
  },
});
