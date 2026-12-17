import { useEffect, useMemo, useState } from 'react'
import { isLocalIrasutoyaUrl, resolveStickerCandidates } from '../utils/stickers'

interface StickerImageProps {
  sticker: string
  alt: string
  /** Optional Japanese word / vocab ID hints for per-word Irasutoya overrides (e.g. `病院.png`) */
  wordHints?: (string | undefined)[]
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const SIZE_CLASSES: Record<NonNullable<StickerImageProps['size']>, string> = {
  xs: 'w-7 h-7',
  sm: 'w-12 h-12',
  md: 'w-16 h-16',
  lg: 'w-20 h-20',
  xl: 'w-28 h-28 sm:w-32 sm:h-32',
}

export function StickerImage({
  sticker,
  alt,
  wordHints,
  size = 'md',
  className = '',
}: StickerImageProps) {
  const hintKey = wordHints?.filter(Boolean).join('|') ?? ''
  const candidates = useMemo(
    () => resolveStickerCandidates(sticker, wordHints),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sticker, hintKey],
  )
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    setAttempt(0)
  }, [sticker, hintKey])

  const src = candidates[attempt] ?? null
  const isIrasutoya = isLocalIrasutoyaUrl(src)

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
      className={`${SIZE_CLASSES[size]} ${
        isIrasutoya ? 'irasutoya-img' : 'jp-sticker'
      } object-contain select-none shrink-0 ${className}`}
    />
  )
}
