export const COLOR_TOKENS = [
  'background',
  'foreground',
  'card',
  'card-foreground',
  'muted',
  'muted-foreground',
  'primary',
  'primary-foreground',
  'secondary',
  'secondary-foreground',
  'destructive',
  'destructive-foreground',
  'success',
  'warning',
  'border',
  'input',
  'ring',
  'overlay',
  'gold',
  'parchment',
  'wine',
  'ink',
  'rose',
] as const

export type ColorToken = (typeof COLOR_TOKENS)[number]
export type ColorSchemeName = 'light' | 'dark'

/** RGB channels, mirrored as CSS variables in src/global.css */
export const palette: Record<ColorSchemeName, Record<ColorToken, string>> = {
  light: {
    background: '247 238 222',
    foreground: '58 13 30',
    card: '255 250 240',
    'card-foreground': '58 13 30',
    muted: '238 224 200',
    'muted-foreground': '122 82 90',
    primary: '142 36 69',
    'primary-foreground': '255 255 255',
    secondary: '236 214 190',
    'secondary-foreground': '58 13 30',
    destructive: '190 40 50',
    'destructive-foreground': '255 255 255',
    success: '40 130 80',
    warning: '180 120 20',
    border: '226 206 178',
    input: '210 185 160',
    ring: '142 36 69',
    overlay: '42 10 22',
    gold: '217 178 106',
    parchment: '243 227 195',
    wine: '91 24 48',
    ink: '42 10 22',
    rose: '232 150 160',
  },
  dark: {
    background: '42 10 22',
    foreground: '243 227 195',
    card: '58 13 30',
    'card-foreground': '243 227 195',
    muted: '74 22 42',
    'muted-foreground': '185 138 146',
    primary: '217 178 106',
    'primary-foreground': '42 10 22',
    secondary: '91 24 48',
    'secondary-foreground': '243 227 195',
    destructive: '255 120 120',
    'destructive-foreground': '42 10 22',
    success: '140 210 160',
    warning: '230 190 110',
    border: '110 42 66',
    input: '122 58 76',
    ring: '217 178 106',
    overlay: '10 2 6',
    gold: '217 178 106',
    parchment: '243 227 195',
    wine: '91 24 48',
    ink: '42 10 22',
    rose: '232 150 160',
  },
}

export function toRgb(channels: string, alpha = 1) {
  const [r, g, b] = channels.split(' ')
  return alpha === 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function getColors(scheme: ColorSchemeName) {
  return Object.fromEntries(
    COLOR_TOKENS.map((token) => [token, toRgb(palette[scheme][token])]),
  ) as Record<ColorToken, string>
}
