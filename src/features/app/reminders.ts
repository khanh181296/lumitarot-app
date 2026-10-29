import { BRAND } from '@/brand'
import { useTarotStore } from '@/features/tarot'
import { i18n } from '@/lib/i18n'
import { dailyReminders } from '@/lib/reminders'
import { localDateKey } from '@/lib/utils'

/** The morning card nudge for the next week; today's is dropped once the card is turned */
export const appReminders = (now = new Date()) => {
  const today = localDateKey(now)
  const turned = useTarotStore.getState().daily[today]?.revealed ?? false
  return dailyReminders(
    BRAND.reminderTimes,
    {
      title: i18n.t('reminders.title', { app: BRAND.name }),
      body: i18n.t('reminders.body', { app: BRAND.name }),
      url: '/',
    },
    now,
  ).filter((reminder) => !turned || localDateKey(reminder.date) !== today)
}
