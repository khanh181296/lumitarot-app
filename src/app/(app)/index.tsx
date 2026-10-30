import * as Haptics from 'expo-haptics'
import { LinearGradient } from 'expo-linear-gradient'
import { router } from 'expo-router'
import { Settings } from 'lucide-react-native'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { BRAND } from '@/brand'
import { Icon, Text } from '@/components/ui'
import { JournalPage, SpreadsPage, TodayPage } from '@/features/tarot'
import { useThemeColors } from '@/lib/theme'
import { cn } from '@/lib/utils'

const PAGES = ['today', 'spreads', 'journal'] as const

/**
 * The reading table: three pages side by side that you swipe between (today's card,
 * spreads, journal), with page dots instead of a tab bar.
 */
export default function TableScreen() {
  const { t } = useTranslation()
  const { width } = useWindowDimensions()
  const { colors, scheme } = useThemeColors()
  const pager = useRef<ScrollView>(null)
  const [page, setPage] = useState(0)
  // Each page needs a fixed height so its own vertical scroll works inside the horizontal pager
  const [pageHeight, setPageHeight] = useState(0)

  const go = (index: number) => {
    void Haptics.selectionAsync()
    setPage(index)
    pager.current?.scrollTo({ x: index * width, animated: true })
  }

  return (
    <View className="flex-1 bg-background">
      <LinearGradient
        colors={
          scheme === 'dark'
            ? ['#4A1226', colors.background, '#1E0710']
            : ['#F1DFC4', colors.background, '#EAD7B8']
        }
        style={{ position: 'absolute', inset: 0 }}
      />
      <SafeAreaView edges={['top']} className="flex-1">
        <View className="flex-row items-center px-5 pb-1 pt-1">
          <Text className="flex-1 font-serif-bold text-2xl text-gold">{BRAND.name}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('tabs.settings')}
            hitSlop={10}
            onPress={() => router.push('/settings')}
            className="size-10 items-center justify-center rounded-full border border-border active:opacity-70"
          >
            <Icon as={Settings} size={18} color="muted-foreground" />
          </Pressable>
        </View>
        <View accessibilityRole="tablist" className="flex-row justify-center gap-5 pb-2 pt-1">
          {PAGES.map((key, index) => (
            <Pressable
              key={key}
              accessibilityRole="tab"
              accessibilityState={{ selected: page === index }}
              onPress={() => go(index)}
              hitSlop={8}
              className="items-center gap-1.5"
            >
              <Text
                variant="label"
                className={cn(
                  'font-serif-bold text-base',
                  page === index ? 'text-gold' : 'text-muted-foreground',
                )}
              >
                {t(`pages.${key}`)}
              </Text>
              <View
                className={cn(
                  'h-1 rounded-full',
                  page === index ? 'w-6 bg-gold' : 'w-1.5 bg-border',
                )}
              />
            </Pressable>
          ))}
        </View>
        <ScrollView
          ref={pager}
          horizontal
          style={{ flex: 1 }}
          onLayout={(event) => setPageHeight(event.nativeEvent.layout.height)}
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={64}
          onScroll={(event) => {
            const next = Math.round(event.nativeEvent.contentOffset.x / width)
            if (next !== page) setPage(next)
          }}
        >
          <View style={{ width, height: pageHeight }}>
            <TodayPage />
          </View>
          <View style={{ width, height: pageHeight }}>
            <SpreadsPage />
          </View>
          <View style={{ width, height: pageHeight }}>
            <JournalPage />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
