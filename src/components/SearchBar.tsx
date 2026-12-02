import { StyleSheet, TextInput, View } from 'react-native';

import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';

// uncontrolled for now, state comes in A2
export default function SearchBar() {
  return (
    <View style={styles.searchBox}>
      <TextInput
        style={styles.input}
        placeholder="Search pens, notebooks, snacks..."
        placeholderTextColor={colors.muted}
        accessibilityLabel="Search campus items"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 8,
    height: 46,
    paddingHorizontal: 12,
    marginTop: 14,
  },
  input: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 15,
    color: colors.text,
  },
});
