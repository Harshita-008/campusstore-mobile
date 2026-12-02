import { Image, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';

export default function HomeHeader() {
  return (
    <View>
      <View style={styles.topRow}>
        <Text style={styles.appName}>CampusStore</Text>
        <Image
          source={require('@/assets/images/logo.png')}
          style={styles.logo}
          accessibilityLabel="CampusStore logo"
        />
      </View>
      <Text style={styles.tagline}>Ready for your next class</Text>

      <View style={styles.locationBox}>
        <Text style={styles.locationText}>
          <Text style={styles.locationBold}>Hostel Block C</Text>, North Campus
        </Text>
        <Text style={styles.locationText}>Open every day, 8 AM to 10 PM</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appName: {
    flex: 1,
    fontFamily: fonts.heading,
    fontSize: 29,
    color: colors.white,
  },
  logo: {
    width: 36,
    height: 36,
    marginLeft: 8,
  },
  tagline: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.tealText,
    marginTop: 2,
  },
  // orange line on the left side of the location
  locationBox: {
    borderLeftWidth: 3,
    borderLeftColor: colors.orange,
    paddingLeft: 9,
    marginTop: 14,
  },
  locationText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.tealText,
  },
  locationBold: {
    fontFamily: fonts.bold,
    color: colors.white,
  },
});
