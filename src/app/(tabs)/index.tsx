import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import HomeHeader from '@/components/HomeHeader';
import SearchBar from '@/components/SearchBar';
import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';
import { categories, type Category } from '@/data/categories';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const clearSearch = () => {
    setSearchQuery('');
  };

  // open the category screen with its id
  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="light" />

      <View style={styles.page}>
        <View style={styles.header}>
          <HomeHeader />
          <SearchBar value={searchQuery} onChangeText={setSearchQuery} onClear={clearSearch} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          {searchQuery.trim().length > 0 && (
            <Text style={styles.searchPreview}>
              Searching for: <Text style={styles.searchWord}>{searchQuery.trim()}</Text>
            </Text>
          )}

          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.introText}>Everything you need between classes.</Text>

          <View style={styles.grid}>
            {categories.map((category) => (
              <View key={category.id} style={styles.gridItem}>
                <CategoryCard category={category} onPress={handleCategoryPress} />
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // teal behind the status bar so it matches the header
  safeArea: {
    flex: 1,
    backgroundColor: colors.teal,
  },
  page: {
    flex: 1,
    backgroundColor: colors.orangeBg,
  },
  // orange strip at the bottom of the header
  header: {
    backgroundColor: colors.teal,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 18,
    borderBottomWidth: 5,
    borderBottomColor: colors.orange,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 32,
  },
  searchPreview: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.muted,
    marginBottom: 12,
  },
  searchWord: {
    fontFamily: fonts.bold,
    color: colors.teal,
  },
  sectionTitle: {
    fontFamily: fonts.heading,
    fontSize: 21,
    color: colors.text,
  },
  introText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.muted,
    marginTop: 3,
  },
  // 2 tiles per row using flexWrap
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  gridItem: {
    width: '48%',
    marginBottom: 12,
  },
});
