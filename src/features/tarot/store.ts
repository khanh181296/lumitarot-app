import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import { zustandStorage } from '@/lib/storage'

import { type Drawn, type Reading, type SpreadId } from './model'

/** Readings kept on the device */
const MAX_READINGS = 2000

type TarotState = {
  /** Makes each device's card of the day its own */
  deviceSeed: number
  reversals: boolean
  readings: Reading[]
  /** Days (YYYY-MM-DD) the card of the day was turned over, with the user's note */
  daily: Record<string, { revealed: boolean; note: string }>
  revealDaily: (day: string) => void
  setDailyNote: (day: string, note: string) => void
  saveReading: (reading: { spread: SpreadId; question: string; cards: Drawn[] }) => string
  updateReading: (id: string, patch: Partial<Pick<Reading, 'note' | 'favorite'>>) => void
  deleteReading: (id: string) => void
  setReversals: (value: boolean) => void
}

const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`

export const useTarotStore = create<TarotState>()(
  persist(
    (set) => ({
      deviceSeed: Math.floor(Math.random() * 2 ** 31),
      reversals: true,
      readings: [],
      daily: {},
      revealDaily: (day) =>
        set((state) => ({
          daily: { ...state.daily, [day]: { note: state.daily[day]?.note ?? '', revealed: true } },
        })),
      setDailyNote: (day, note) =>
        set((state) => ({
          daily: { ...state.daily, [day]: { revealed: true, note } },
        })),
      saveReading: ({ spread, question, cards }) => {
        const id = newId()
        set((state) => ({
          readings: [
            ...state.readings,
            { id, spread, question, cards, createdAt: Date.now(), note: '', favorite: false },
          ].slice(-MAX_READINGS),
        }))
        return id
      },
      updateReading: (id, patch) =>
        set((state) => ({
          readings: state.readings.map((reading) =>
            reading.id === id ? { ...reading, ...patch } : reading,
          ),
        })),
      deleteReading: (id) =>
        set((state) => ({ readings: state.readings.filter((reading) => reading.id !== id) })),
      setReversals: (reversals) => set({ reversals }),
    }),
    { name: 'tarot', version: 1, storage: createJSONStorage(() => zustandStorage) },
  ),
)
