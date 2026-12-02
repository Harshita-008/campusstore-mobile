import { NativeTabs } from 'expo-router/native-tabs';

import { colors } from '@/constants/colors';

export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor={colors.white}
      indicatorColor={colors.orangeBg}
      tintColor={colors.teal}
      labelStyle={{ selected: { color: colors.teal } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
