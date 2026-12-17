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
 * 2. Emoji Iconify identifiers — rendered via Fluent 3D Color Emoji (smooth,
 *    outline-free dimensional vectors matching Apple / Things 3 aesthetics),
 *    with Noto/Twemoji prioritized for national flags and seamless fallbacks.
 */
export function resolveStickerCandidates(sticker: string): string[] {
  const trimmed = sticker?.trim()
  if (!trimmed) {
    return [
      'https://api.iconify.design/fluent-emoji/memo.svg',
      'https://api.iconify.design/noto/memo.svg',
    ]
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
      const isFlag = name.startsWith('flag-')
      const order = isFlag
        ? ['noto', 'twemoji', prefix]
        : ['fluent-emoji', 'fluent-emoji-flat', 'noto', 'twemoji', prefix]

      const uniqueSets = Array.from(new Set(order.filter((s) => s !== 'openmoji')))
      return uniqueSets.map(
        (set) => `https://api.iconify.design/${encodeURIComponent(set)}/${encodedName}.svg`,
      )
    }
    return [
      `https://api.iconify.design/${encodeURIComponent(prefix)}/${encodedName}.svg`,
    ]
  }
  const encoded = encodeURIComponent(trimmed)
  if (trimmed.startsWith('flag-')) {
    return [
      `https://api.iconify.design/noto/${encoded}.svg`,
      `https://api.iconify.design/twemoji/${encoded}.svg`,
    ]
  }
  return [
    `https://api.iconify.design/fluent-emoji/${encoded}.svg`,
    `https://api.iconify.design/fluent-emoji-flat/${encoded}.svg`,
    `https://api.iconify.design/noto/${encoded}.svg`,
    `https://api.iconify.design/twemoji/${encoded}.svg`,
  ]
}

export function resolveStickerUrl(sticker: string): string {
  return resolveStickerCandidates(sticker)[0]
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
