import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="light" />

      <View style={styles.page}>
        {/* same teal header as Home so the status bar stays readable */}
        <View style={styles.header}>
          <Text style={styles.title}>Explore</Text>
          <Text style={styles.subtitle}>A few things to know about CampusStore.</Text>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.infoRow}>
            <Text style={styles.rowTitle}>Store timings</Text>
            <Text style={styles.rowText}>Open every day from 8 AM to 10 PM, even during exams.</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.rowTitle}>Where to find us</Text>
            <Text style={styles.rowText}>Ground floor of Hostel Block C, next to the reading room.</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.rowTitle}>What you can browse</Text>
            <Text style={styles.rowText}>
              Pens, notebooks, bags, snacks, bottles and small things for your hostel room.
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // teal behind the status bar like on Home
  safeArea: {
    flex: 1,
    backgroundColor: colors.teal,
  },
  page: {
    flex: 1,
    backgroundColor: colors.orangeBg,
  },
  header: {
    backgroundColor: colors.teal,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 18,
    borderBottomWidth: 5,
    borderBottomColor: colors.orange,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 29,
    color: colors.white,
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.tealText,
    marginTop: 2,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 24,
  },
  // simple rows with a line between them
  infoRow: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.orangeLine,
  },
  rowTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.text,
  },
  rowText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
    marginTop: 3,
  },
});
