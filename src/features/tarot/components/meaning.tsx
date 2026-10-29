import { Briefcase, Heart, Lightbulb } from 'lucide-react-native'
import { useTranslation } from 'react-i18next'
import { View } from 'react-native'

import { Icon, Text } from '@/components/ui'
import { cn } from '@/lib/utils'

import { cardText } from '../content'
import type { Drawn } from '../model'

/** A row of small keyword tags */
export function Keywords({ words, muted }: { words: string[]; muted?: boolean }) {
  return (
    <View className="flex-row flex-wrap justify-center gap-1.5">
      {words.map((word) => (
        <View
          key={word}
          className={cn(
            'rounded-full border px-3 py-1',
            muted ? 'border-border' : 'border-gold/60 bg-gold/10',
          )}
        >
          <Text variant="caption" className={muted ? 'text-muted-foreground' : 'text-foreground'}>
            {word}
          </Text>
        </View>
      ))}
    </View>
  )
}

/** One line of guidance with its icon: love, work or advice */
function Guidance({ icon, label, text }: { icon: typeof Heart; label: string; text: string }) {
  return (
    <View className="flex-row gap-3">
      <View className="mt-0.5 size-8 items-center justify-center rounded-full bg-secondary">
        <Icon as={icon} size={16} color="primary" />
      </View>
      <View className="flex-1">
        <Text variant="label" tone="muted">
          {label}
        </Text>
        <Text className="leading-6">{text}</Text>
      </View>
    </View>
  )
}

/**
 * What a drawn card says: its name and orientation, keywords and the meaning that fits how
 * it fell, then love, work and advice. `position` labels its place in a spread.
 */
export function CardMeaning({
  drawn,
  position,
  compact = false,
}: {
  drawn: Drawn
  position?: string
  compact?: boolean
}) {
  const { t, i18n } = useTranslation()
  const text = cardText(drawn.id, i18n.language)
  return (
    <View className="gap-4">
      <View className="items-center gap-1">
        {position && (
          <Text variant="label" className="uppercase tracking-[2px] text-gold">
            {position}
          </Text>
        )}
        <Text variant="h2" className="text-center">
          {text.name}
        </Text>
        <Text variant="caption" tone="muted">
          {drawn.reversed ? t('tarot.reversed') : t('tarot.upright')}
        </Text>
      </View>
      <Keywords words={drawn.reversed ? text.rev : text.up} />
      <Text className="text-center font-serif text-xl leading-8">
        {drawn.reversed ? text.reversed : text.upright}
      </Text>
      {!compact && (
        <View className="gap-4 rounded-2xl border border-border bg-card/60 p-4">
          <Guidance icon={Heart} label={t('tarot.love')} text={text.love} />
          <Guidance icon={Briefcase} label={t('tarot.work')} text={text.work} />
          <Guidance icon={Lightbulb} label={t('tarot.advice')} text={text.advice} />
        </View>
      )}
    </View>
  )
}
