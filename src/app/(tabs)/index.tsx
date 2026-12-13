import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import HomeHeader from '@/components/HomeHeader';
import SearchBar from '@/components/SearchBar';
import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';
import type { Category } from '@/types/category';
import { configErrorMessage, isSupabaseReady, supabase } from '../../../utils/supabase';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorText, setErrorText] = useState('');

  // load the categories once when the screen opens
  useEffect(() => {
    let active = true;

    const loadCategories = async () => {
      if (!isSupabaseReady) {
        setErrorText(configErrorMessage);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('category')
        .select('id, name, image')
        .order('id');

      // the screen was closed while waiting, so do not touch its state
      if (!active) {
        return;
      }

      if (error) {
        setErrorText('Could not load the categories. ' + error.message);
      } else {
        // the id is a number in the database but the router needs a string
        const rows = data ?? [];
        setCategories(
          rows.map((row) => ({
            id: String(row.id),
            name: row.name,
            image: row.image,
          })),
        );
      }

      setLoading(false);
    };

    loadCategories();

    return () => {
      active = false;
    };
  }, []);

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

          {loading && (
            <View style={styles.stateBox}>
              <ActivityIndicator color={colors.teal} />
              <Text style={styles.stateText}>Loading categories...</Text>
            </View>
          )}

          {!loading && errorText.length > 0 && (
            <View style={[styles.stateBox, styles.errorBox]}>
              <Text style={styles.errorTitle}>Something went wrong</Text>
              <Text style={styles.stateText}>{errorText}</Text>
            </View>
          )}

          {!loading && errorText.length === 0 && categories.length === 0 && (
            <View style={styles.stateBox}>
              <Text style={styles.errorTitle}>No categories yet</Text>
              <Text style={styles.stateText}>The campus store has not added any category.</Text>
            </View>
          )}

          {!loading && errorText.length === 0 && categories.length > 0 && (
            <View style={styles.grid}>
              {categories.map((category) => (
                <View key={category.id} style={styles.gridItem}>
                  <CategoryCard category={category} onPress={handleCategoryPress} />
                </View>
              ))}
            </View>
          )}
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
  // same box for loading, error and empty
  stateBox: {
    marginTop: 20,
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.orangeLine,
    alignItems: 'center',
    gap: 6,
  },
  errorBox: {
    borderStyle: 'solid',
    borderColor: colors.orange,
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
