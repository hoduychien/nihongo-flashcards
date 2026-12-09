import { useEffect, useState } from 'react'
import { resolveStickerUrl } from '../utils/stickers'

interface StickerImageProps {
  sticker: string
  alt: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const SIZE_CLASSES: Record<NonNullable<StickerImageProps['size']>, string> = {
  sm: 'w-9 h-9',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-24 h-24',
}

export function StickerImage({
  sticker,
  alt,
  size = 'md',
  className = '',
}: StickerImageProps) {
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    setAttempt(0)
  }, [sticker])

  const getSrc = (): string | null => {
    if (attempt === 0) return resolveStickerUrl(sticker)
    // Secondary automatic fallback to twemoji if a fluent-emoji-flat/noto slug fails
    if (attempt === 1 && sticker.includes(':') && !sticker.startsWith('http')) {
      const name = sticker.split(':')[1]
      return `https://api.iconify.design/twemoji/${encodeURIComponent(name)}.svg`
    }
    return null
  }

  const src = getSrc()

  if (!src) {
    return (
      <div
        className={`${SIZE_CLASSES[size]} flex items-center justify-center rounded-2xl bg-[#EFE9DC] text-[#5B554C] font-jp font-bold text-lg select-none shrink-0 ${className}`}
        title={alt}
      >
        {alt.slice(0, 1)}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setAttempt((a) => a + 1)}
      className={`${SIZE_CLASSES[size]} object-contain select-none shrink-0 drop-shadow-[0_2px_4px_rgba(31,28,24,0.08)] ${className}`}
    />
  )
}
