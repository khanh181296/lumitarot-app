import en from '@/translations/en.json'
import es from '@/translations/es.json'
import fr from '@/translations/fr.json'
import pt from '@/translations/pt.json'
import vi from '@/translations/vi.json'

export const resources = {
  en: { translation: en },
  vi: { translation: vi },
  es: { translation: es },
  pt: { translation: pt },
  fr: { translation: fr },
} as const

export type Language = keyof typeof resources

export const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'es', label: 'Español' },
  { code: 'pt', label: 'Português (Brasil)' },
  { code: 'fr', label: 'Français' },
]

export const FALLBACK_LANGUAGE: Language = 'en'

export const isSupportedLanguage = (code: unknown): code is Language =>
  typeof code === 'string' && code in resources
