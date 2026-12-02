import { Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryNotFound from '@/components/CategoryNotFound';
import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';
import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // find gives one category or undefined
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar style="light" />
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.idText}>Category ID: {category.id}</Text>

          <Image
            source={{ uri: category.image }}
            style={styles.banner}
            resizeMode="cover"
            accessibilityLabel={`${category.name} photo`}
          />

          <View style={styles.placeholderBox}>
            <Text style={styles.placeholderTitle}>Products coming next</Text>
            <Text style={styles.placeholderText}>
              Items for {category.name} will be listed here in the next update.
            </Text>
          </View>
        </ScrollView>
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
  content: {
    padding: 18,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 27,
    color: colors.text,
  },
  idText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  banner: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 6,
    backgroundColor: colors.teal,
    marginTop: 16,
  },
  // dashed box to show this part is not ready yet
  placeholderBox: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.orange,
    borderRadius: 6,
    padding: 16,
    marginTop: 18,
  },
  placeholderTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.teal,
  },
  placeholderText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
    marginTop: 4,
  },
});
