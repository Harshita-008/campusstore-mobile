import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';

type EmptyCategoryProps = {
  categoryName: string;
};

// shown when the category is real but has 0 products
export default function EmptyCategory({ categoryName }: EmptyCategoryProps) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>No products yet</Text>
      <Text style={styles.message}>
        Nothing in {categoryName} right now. Check back after the next restock.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.orange,
    borderRadius: 6,
    paddingVertical: 28,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 19,
    color: colors.teal,
  },
  message: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 6,
  },
});
