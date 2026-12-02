import { BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque';
import { Figtree_400Regular, Figtree_600SemiBold, Figtree_700Bold, useFonts } from '@expo-google-fonts/figtree';
import { Stack } from 'expo-router';

import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';

// root Stack, tabs sit inside it and category screens open on top
export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    BricolageGrotesque_800ExtraBold,
    Figtree_400Regular,
    Figtree_600SemiBold,
    Figtree_700Bold,
  });

  // wait for fonts before showing the app
  if (!fontsLoaded) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.teal },
        headerTintColor: colors.white,
        headerTitleStyle: { fontFamily: fonts.bold },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.orangeBg },
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Home' }} />
    </Stack>
  );
}
