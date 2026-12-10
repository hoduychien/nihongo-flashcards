import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { resolveStickerCandidates } from '../utils/stickers'

interface StickerImageProps {
  sticker: string
  alt: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  tilt?: boolean
  className?: string
}

const SIZE_CLASSES: Record<NonNullable<StickerImageProps['size']>, string> = {
  xs: 'w-6 h-6',
  sm: 'w-9 h-9',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-20 h-20',
}

const CONTOUR_CLASSES: Record<NonNullable<StickerImageProps['size']>, string> = {
  xs: 'jp-sticker-xs',
  sm: 'jp-sticker-sm',
  md: 'jp-sticker-md',
  lg: 'jp-sticker-lg',
  xl: 'jp-sticker-lg',
}

const TILT_ANGLES = [-4, -2.5, -1.5, 1.5, 2.5, 4] as const
const SUBTLE_TILT_ANGLES = [-2.5, -1.5, 1.5, 2.5] as const

function getStickerTilt(seed: string, subtle: boolean): number {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0
  }
  const palette = subtle ? SUBTLE_TILT_ANGLES : TILT_ANGLES
  return palette[Math.abs(hash) % palette.length]
}

export function StickerImage({
  sticker,
  alt,
  size = 'md',
  tilt = true,
  className = '',
}: StickerImageProps) {
  const candidates = useMemo(() => resolveStickerCandidates(sticker), [sticker])
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    setAttempt(0)
  }, [sticker])

  const tiltDeg = useMemo(
    () => (tilt ? getStickerTilt(`${sticker}|${alt}`, size === 'xs') : 0),
    [tilt, sticker, alt, size],
  )

  const stickerStyle = {
    '--sticker-tilt': `${tiltDeg}deg`,
  } as CSSProperties

  const src = candidates[attempt] ?? null

  if (!src) {
    return (
      <div
        style={stickerStyle}
        className={`${SIZE_CLASSES[size]} jp-sticker flex items-center justify-center rounded-full bg-[#FFFDF9] border-2 border-white ring-1 ring-[#DDD4C3] shadow-[0_2px_6px_rgba(31,28,24,0.14)] text-[#5B554C] font-jp font-bold text-base select-none shrink-0 ${className}`}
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
      style={stickerStyle}
      onError={() => setAttempt((a) => a + 1)}
      className={`${SIZE_CLASSES[size]} jp-sticker ${CONTOUR_CLASSES[size]} object-contain select-none shrink-0 ${className}`}
    />
  )
}
