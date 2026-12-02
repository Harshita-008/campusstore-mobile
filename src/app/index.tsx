import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import HomeHeader from '@/components/HomeHeader';
import SearchBar from '@/components/SearchBar';
import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="light" />

      <View style={styles.page}>
        <View style={styles.header}>
          <HomeHeader />
          <SearchBar />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.introText}>Everything you need between classes.</Text>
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
    paddingTop: 18,
    paddingBottom: 32,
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
});
