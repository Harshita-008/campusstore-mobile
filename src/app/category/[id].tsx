import { Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryNotFound from '@/components/CategoryNotFound';
import EmptyCategory from '@/components/EmptyCategory';
import ProductCard from '@/components/ProductCard';
import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // find gives one category, filter gives all its products
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // only a placeholder, no real cart
  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', product.name + ' can be added once the cart is ready.');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar style="light" />
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <FlatList
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.productWrapper}>
              <ProductCard product={item} onAdd={handleAdd} />
            </View>
          )}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.countText}>
                <Text style={styles.countNumber}>{categoryProducts.length}</Text>{' '}
                {categoryProducts.length === 1 ? 'product' : 'products'} on the shelf
              </Text>
            </View>
          }
          ListEmptyComponent={<EmptyCategory categoryName={category.name} />}
        />
      ) : (
        <CategoryNotFound id={id} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.orangeBg,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  header: {
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.orangeLine,
    marginBottom: 16,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 27,
    color: colors.text,
  },
  countText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  countNumber: {
    fontFamily: fonts.bold,
    color: colors.orange,
  },
  // 2 cards per row, fixed width so a single last card does not stretch
  row: {
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  productWrapper: {
    width: '47%',
  },
});
