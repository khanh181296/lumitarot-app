import { Redirect, Stack } from 'expo-router'

import { useAppStore } from '@/features/app'

/** One table with three pages you swipe between, and the settings on top of it */
export default function AppLayout() {
  const onboarded = useAppStore((state) => state.onboarded)
  if (!onboarded) return <Redirect href="/welcome" />
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="settings" />
    </Stack>
  )
}
