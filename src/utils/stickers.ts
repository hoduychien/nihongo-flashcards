/**
 * Resolves a sticker identifier to a displayable image URL.
 * Supports:
 * 1. Direct URLs (https://cdn-icons-png.flaticon.com/..., /stickers/..., data:image/...)
 * 2. Iconify sticker identifiers (e.g., "fluent-emoji-flat:books", "noto:apple")
 *    which render colorful Flaticon-style flat vector stickers via Iconify CDN.
 */
export function resolveStickerUrl(sticker: string): string {
  if (!sticker) {
    return 'https://api.iconify.design/fluent-emoji-flat/sparkles.svg'
  }
  if (
    sticker.startsWith('http://') ||
    sticker.startsWith('https://') ||
    sticker.startsWith('/') ||
    sticker.startsWith('data:')
  ) {
    return sticker
  }
  if (sticker.includes(':')) {
    const [prefix, name] = sticker.split(':')
    return `https://api.iconify.design/${encodeURIComponent(prefix)}/${encodeURIComponent(name)}.svg`
  }
  return `https://api.iconify.design/fluent-emoji-flat/${encodeURIComponent(sticker)}.svg`
}

/** Curated quick-pick stickers for the Add Topic / Add Word UI */
export const QUICK_STICKERS: { label: string; value: string }[] = [
  { label: 'Sách', value: 'fluent-emoji-flat:books' },
  { label: 'Nhật Bản', value: 'twemoji:flag-japan' },
  { label: 'Hoa anh đào', value: 'fluent-emoji-flat:cherry-blossom' },
  { label: 'Núi Phú Sĩ', value: 'fluent-emoji-flat:mount-fuji' },
  { label: 'Đèn lồng', value: 'fluent-emoji-flat:red-paper-lantern' },
  { label: 'Học tập', value: 'fluent-emoji-flat:graduation-cap' },
  { label: 'Giao tiếp', value: 'fluent-emoji-flat:speech-balloon' },
  { label: 'Ẩm thực', value: 'fluent-emoji-flat:bento-box' },
  { label: 'Du lịch', value: 'fluent-emoji-flat:airplane' },
  { label: 'Công việc', value: 'fluent-emoji-flat:briefcase' },
  { label: 'Gia đình', value: 'fluent-emoji-flat:house-with-garden' },
  { label: 'Công nghệ', value: 'fluent-emoji-flat:laptop' },
]
