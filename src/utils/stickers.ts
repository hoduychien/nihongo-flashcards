const EMOJI_ICONIFY_PREFIXES = new Set([
  'openmoji',
  'fluent-emoji-flat',
  'fluent-emoji',
  'noto',
  'twemoji',
])

/**
 * Returns ordered candidate image URLs for a sticker identifier.
 * Supports:
 * 1. Direct URLs (https://..., /stickers/..., data:image/...)
 * 2. Emoji Iconify identifiers — rendered via OpenMoji (bold-ink hand-drawn
 *    stationery sticker style) with automatic fallback to original set & Twemoji.
 */
export function resolveStickerCandidates(sticker: string): string[] {
  const trimmed = sticker?.trim()
  if (!trimmed) {
    return ['https://api.iconify.design/openmoji/memo.svg']
  }
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:')
  ) {
    return [trimmed]
  }
  if (trimmed.includes(':')) {
    const [prefix, name] = trimmed.split(':')
    const encodedName = encodeURIComponent(name)
    if (EMOJI_ICONIFY_PREFIXES.has(prefix)) {
      const candidates = [
        `https://api.iconify.design/openmoji/${encodedName}.svg`,
      ]
      if (prefix !== 'openmoji') {
        candidates.push(
          `https://api.iconify.design/${encodeURIComponent(prefix)}/${encodedName}.svg`,
        )
      }
      if (prefix !== 'twemoji') {
        candidates.push(
          `https://api.iconify.design/twemoji/${encodedName}.svg`,
        )
      }
      return candidates
    }
    return [
      `https://api.iconify.design/${encodeURIComponent(prefix)}/${encodedName}.svg`,
    ]
  }
  const encoded = encodeURIComponent(trimmed)
  return [
    `https://api.iconify.design/openmoji/${encoded}.svg`,
    `https://api.iconify.design/fluent-emoji/${encoded}.svg`,
    `https://api.iconify.design/twemoji/${encoded}.svg`,
  ]
}

export function resolveStickerUrl(sticker: string): string {
  return resolveStickerCandidates(sticker)[0]
}

/** Curated quick-pick stickers for the Add Topic / Add Word UI */
export const QUICK_STICKERS: { label: string; value: string }[] = [
  { label: 'Sách', value: 'openmoji:books' },
  { label: 'Nhật Bản', value: 'openmoji:flag-japan' },
  { label: 'Hoa anh đào', value: 'openmoji:cherry-blossom' },
  { label: 'Núi Phú Sĩ', value: 'openmoji:mount-fuji' },
  { label: 'Đèn lồng', value: 'openmoji:red-paper-lantern' },
  { label: 'Học tập', value: 'openmoji:graduation-cap' },
  { label: 'Giao tiếp', value: 'openmoji:speech-balloon' },
  { label: 'Ẩm thực', value: 'openmoji:bento-box' },
  { label: 'Du lịch', value: 'openmoji:airplane' },
  { label: 'Công việc', value: 'openmoji:briefcase' },
  { label: 'Gia đình', value: 'openmoji:house-with-garden' },
  { label: 'Công nghệ', value: 'openmoji:laptop' },
]
