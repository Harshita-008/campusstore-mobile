import { Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryNotFound from '@/components/CategoryNotFound';
import EmptyCategory from '@/components/EmptyCategory';
import ProductCard from '@/components/ProductCard';
import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { configErrorMessage, isSupabaseReady, supabase } from '../../../utils/supabase';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [category, setCategory] = useState<Category | null>(null);
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorText, setErrorText] = useState('');

  // runs again when the id changes, so switching category reloads
  useEffect(() => {
    let active = true;

    const loadCategory = async () => {
      // clear the old category first so nothing old is shown
      setLoading(true);
      setErrorText('');
      setCategory(null);
      setCategoryProducts([]);

      if (!isSupabaseReady) {
        setErrorText(configErrorMessage);
        setLoading(false);
        return;
      }

      // the two queries do not need each other, so they run together
      const [categoryResult, productsResult] = await Promise.all([
        supabase.from('category').select('id, name, image').eq('id', id).maybeSingle(),
        supabase
          .from('products')
          .select('id, name, image, category_id, quantity, price')
          .eq('category_id', id)
          .order('id'),
      ]);

      // the screen was closed or the id changed while waiting
      if (!active) {
        return;
      }

      if (categoryResult.error || productsResult.error) {
        const message = categoryResult.error?.message ?? productsResult.error?.message ?? '';
        setErrorText('Could not load this category. ' + message);
        setLoading(false);
        return;
      }

      // maybeSingle gives null instead of an error when the id does not exist
      if (categoryResult.data) {
        setCategory({
          id: String(categoryResult.data.id),
          name: categoryResult.data.name,
          image: categoryResult.data.image,
        });

        const rows = productsResult.data ?? [];
        setCategoryProducts(
          rows.map((row) => ({
            id: String(row.id),
            name: row.name,
            image: row.image,
            category_id: String(row.category_id),
            quantity: row.quantity,
            price: Number(row.price),
          })),
        );
      }

      setLoading(false);
    };

    loadCategory();

    return () => {
      active = false;
    };
  }, [id]);

  // only a placeholder, no real cart
  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', product.name + ' can be added once the cart is ready.');
  };

  // an odd list gets one empty box at the end, so the last card keeps its width.
  // null is only for the layout, it is never a product from the database.
  const gridProducts: (Product | null)[] =
    categoryProducts.length % 2 === 1 ? [...categoryProducts, null] : categoryProducts;

  const screenTitle = loading ? 'Loading' : (category?.name ?? 'Category');

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar style="light" />
      <Stack.Screen options={{ title: screenTitle }} />

      {loading && (
        <View style={styles.stateBox}>
          <ActivityIndicator color={colors.teal} />
          <Text style={styles.stateText}>Loading products...</Text>
        </View>
      )}

      {!loading && errorText.length > 0 && (
        <View style={styles.stateBox}>
          <Text style={styles.errorTitle}>Something went wrong</Text>
          <Text style={styles.stateText}>{errorText}</Text>
        </View>
      )}

      {!loading && errorText.length === 0 && !category && <CategoryNotFound id={id} />}

      {!loading && errorText.length === 0 && category && (
        <FlatList
          data={gridProducts}
          keyExtractor={(item, index) => (item ? item.id : 'empty-cell-' + index)}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) =>
            item ? (
              <View style={styles.productWrapper}>
                <ProductCard product={item} onAdd={handleAdd} />
              </View>
            ) : (
              <View style={styles.productWrapper} />
            )
          }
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
  // same box for loading and error
  stateBox: {
    margin: 18,
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.orange,
    alignItems: 'center',
    gap: 6,
  },
  errorTitle: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.text,
  },
  stateText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.muted,
    textAlign: 'center',
  },
});
