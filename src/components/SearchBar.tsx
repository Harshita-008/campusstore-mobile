import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  onClear: () => void;
};

export default function SearchBar({ value, onChangeText, onClear }: SearchBarProps) {
  return (
    <View style={styles.searchBox}>
      <TextInput
        style={styles.input}
        placeholder="Search pens, notebooks, snacks..."
        placeholderTextColor={colors.muted}
        value={value}
        onChangeText={onChangeText}
        autoCorrect={false}
        returnKeyType="search"
        accessibilityLabel="Search campus items"
      />

      {/* clear button only when something is typed */}
      {value.length > 0 && (
        <Pressable onPress={onClear} accessibilityRole="button" accessibilityLabel="Clear search">
          <Text style={styles.clearText}>Clear</Text>
        </Pressable>
      )}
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
  clearText: {
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.orange,
    paddingLeft: 10,
    paddingVertical: 6,
  },
});
