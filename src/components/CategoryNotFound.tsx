import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';

type CategoryNotFoundProps = {
  id?: string;
};

export default function CategoryNotFound({ id }: CategoryNotFoundProps) {
  const router = useRouter();

  // if the page was opened directly there is nothing to go back to
  const goHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.bigId}>{id ?? ''}?</Text>
      <Text style={styles.title}>Category not found</Text>
      <Text style={styles.message}>
        There is no category with this ID. Go back and pick one from Home.
      </Text>

      <Pressable style={styles.button} onPress={goHome} accessibilityRole="button">
        <Text style={styles.buttonText}>Back to Home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 26,
  },
  bigId: {
    fontFamily: fonts.heading,
    fontSize: 48,
    color: colors.orange,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.text,
    marginTop: 4,
  },
  message: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
    marginTop: 6,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: colors.teal,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 6,
    marginTop: 18,
  },
  buttonText: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.white,
  },
});
