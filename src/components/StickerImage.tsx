import { useEffect, useMemo, useState } from 'react'
import { resolveStickerCandidates } from '../utils/stickers'

interface StickerImageProps {
  sticker: string
  alt: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const SIZE_CLASSES: Record<NonNullable<StickerImageProps['size']>, string> = {
  xs: 'w-6 h-6',
  sm: 'w-10 h-10',
  md: 'w-13 h-13',
  lg: 'w-16 h-16',
  xl: 'w-24 h-24',
}

export function StickerImage({
  sticker,
  alt,
  size = 'md',
  className = '',
}: StickerImageProps) {
  const candidates = useMemo(() => resolveStickerCandidates(sticker), [sticker])
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    setAttempt(0)
  }, [sticker])

  const src = candidates[attempt] ?? null

  if (!src) {
    return (
      <div
        className={`${SIZE_CLASSES[size]} flex items-center justify-center rounded-xl bg-[var(--surface-subtle)] text-[var(--ink-secondary)] font-jp font-semibold text-sm select-none shrink-0 ${className}`}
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
      decoding="async"
      draggable={false}
      onError={() => setAttempt((a) => a + 1)}
      className={`${SIZE_CLASSES[size]} jp-sticker object-contain select-none shrink-0 ${className}`}
    />
  )
}
