import { IRASUTOYA_LOCAL_FILES } from 'virtual:irasutoya-manifest'

const EMOJI_ICONIFY_PREFIXES = new Set([
  'irasutoya',
  'openmoji',
  'fluent-emoji-flat',
  'fluent-emoji',
  'noto',
  'twemoji',
])

export function extractStickerSlug(sticker: string): string {
  const trimmed = sticker?.trim() ?? ''
  if (!trimmed) return 'memo'
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:')
  ) {
    return ''
  }
  if (trimmed.includes(':')) {
    const [, name] = trimmed.split(':')
    return (name ?? '').trim().toLowerCase()
  }
  return trimmed.toLowerCase()
}

export function isLocalIrasutoyaUrl(url: string | null): boolean {
  return Boolean(url && url.startsWith('/stickers/irasutoya/'))
}

export function getInstalledIrasutoyaCount(): number {
  return Object.keys(IRASUTOYA_LOCAL_FILES).length
}

/**
 * Returns ordered candidate image URLs for a sticker identifier.
 * Resolution priority:
 * 1. Direct URLs (https://..., /stickers/..., data:image/...)
 * 2. Local self-hosted Irasutoya PNG/WebP/SVG in `public/stickers/irasutoya/`:
 *    - Exact match by wordHints (e.g. vocab id, kanji `病院.png`, or hiragana `びょういん.png`)
 *    - Match by shared sticker slug (e.g. `hospital.png`, `books.png`)
 *    (Checked via build/dev-time virtual manifest -> zero 404 network errors!)
 * 3. Seamless fallback to Fluent 3D Color Emoji (or Noto/Twemoji for national flags).
 */
export function resolveStickerCandidates(
  sticker: string,
  wordHints?: (string | undefined)[],
): string[] {
  const trimmed = sticker?.trim() ?? ''
  const localHits: string[] = []

  // Check per-word overrides first (e.g., `病院.png` or `minna-b1-v1.png`)
  if (wordHints && wordHints.length > 0) {
    for (const hint of wordHints) {
      const key = hint?.trim().toLowerCase()
      if (key && IRASUTOYA_LOCAL_FILES[key] && !localHits.includes(IRASUTOYA_LOCAL_FILES[key])) {
        localHits.push(IRASUTOYA_LOCAL_FILES[key])
      }
    }
  }

  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:')
  ) {
    return [...localHits, trimmed]
  }

  const slug = extractStickerSlug(trimmed)
  if (slug && IRASUTOYA_LOCAL_FILES[slug] && !localHits.includes(IRASUTOYA_LOCAL_FILES[slug])) {
    localHits.push(IRASUTOYA_LOCAL_FILES[slug])
  }

  if (!trimmed) {
    return [
      ...localHits,
      'https://api.iconify.design/fluent-emoji/memo.svg',
      'https://api.iconify.design/noto/memo.svg',
    ]
  }

  if (trimmed.includes(':')) {
    const [prefix, name] = trimmed.split(':')
    const encodedName = encodeURIComponent(name)
    if (EMOJI_ICONIFY_PREFIXES.has(prefix)) {
      const isFlag = name.startsWith('flag-')
      const order = isFlag
        ? ['noto', 'twemoji', prefix]
        : ['fluent-emoji', 'fluent-emoji-flat', 'noto', 'twemoji', prefix]

      const uniqueSets = Array.from(
        new Set(order.filter((s) => s !== 'openmoji' && s !== 'irasutoya')),
      )
      return [
        ...localHits,
        ...uniqueSets.map(
          (set) => `https://api.iconify.design/${encodeURIComponent(set)}/${encodedName}.svg`,
        ),
      ]
    }
    return [
      ...localHits,
      `https://api.iconify.design/${encodeURIComponent(prefix)}/${encodedName}.svg`,
    ]
  }

  const encoded = encodeURIComponent(trimmed)
  if (trimmed.startsWith('flag-')) {
    return [
      ...localHits,
      `https://api.iconify.design/noto/${encoded}.svg`,
      `https://api.iconify.design/twemoji/${encoded}.svg`,
    ]
  }
  return [
    ...localHits,
    `https://api.iconify.design/fluent-emoji/${encoded}.svg`,
    `https://api.iconify.design/fluent-emoji-flat/${encoded}.svg`,
    `https://api.iconify.design/noto/${encoded}.svg`,
    `https://api.iconify.design/twemoji/${encoded}.svg`,
  ]
}

export function resolveStickerUrl(
  sticker: string,
  wordHints?: (string | undefined)[],
): string {
  return resolveStickerCandidates(sticker, wordHints)[0]
}

/** Curated quick-pick stickers for the Add Topic / Add Word UI */
export const QUICK_STICKERS: { label: string; value: string }[] = [
  { label: 'Sách', value: 'fluent-emoji:books' },
  { label: 'Nhật Bản', value: 'noto:flag-japan' },
  { label: 'Hoa anh đào', value: 'fluent-emoji:cherry-blossom' },
  { label: 'Núi Phú Sĩ', value: 'fluent-emoji:mount-fuji' },
  { label: 'Đèn lồng', value: 'fluent-emoji:red-paper-lantern' },
  { label: 'Học tập', value: 'fluent-emoji:graduation-cap' },
  { label: 'Giao tiếp', value: 'fluent-emoji:speech-balloon' },
  { label: 'Ẩm thực', value: 'fluent-emoji:bento-box' },
  { label: 'Du lịch', value: 'fluent-emoji:airplane' },
  { label: 'Công việc', value: 'fluent-emoji:briefcase' },
  { label: 'Gia đình', value: 'fluent-emoji:house-with-garden' },
  { label: 'Công nghệ', value: 'fluent-emoji:laptop' },
]
