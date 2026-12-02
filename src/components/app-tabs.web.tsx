import { TabList, TabSlot, TabTrigger, Tabs, TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '@/constants/colors';
import { fonts } from '@/constants/fonts';

// simple bottom tabs for the web version
export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={styles.slot} />
      <TabList style={styles.tabBar}>
        <TabTrigger name="index" href="/" asChild>
          <TabButton>Home</TabButton>
        </TabTrigger>
        <TabTrigger name="explore" href="/explore" asChild>
          <TabButton>Explore</TabButton>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

function TabButton({ children, isFocused, onPress }: TabTriggerSlotProps) {
  return (
    <Pressable onPress={onPress} style={[styles.tab, isFocused && styles.activeTab]}>
      <Text style={[styles.tabText, isFocused && styles.activeText]}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  slot: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.orangeLine,
    paddingVertical: 10,
  },
  tab: {
    paddingVertical: 4,
    paddingHorizontal: 6,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: colors.orange,
  },
  tabText: {
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.muted,
  },
  activeText: {
    color: colors.teal,
  },
});
