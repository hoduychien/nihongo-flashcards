import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Eye,
  EyeOff,
  Hand,
  Hash,
  Lightbulb,
  ListOrdered,
  Loader2,
  PenTool,
  Play,
  RotateCcw,
  Square,
  Undo2,
  Volume2,
} from 'lucide-react'
import type { KanjiItem, KanjiProgress } from '../types/kanji'
import {
  fetchKanjiStrokes,
  incrementKanjiWriteCount,
  loadKanjiWriteCounts,
  sampleSvgPath,
  validateStrokeAgainstPath,
  type KanjiStrokeData,
  type Point2D,
} from '../utils/kanjiStrokes'
import { speakJapanese } from '../utils/speech'

type PracticeMode = 'guided' | 'freehand'
type BrushSizeKey = 'sm' | 'md' | 'lg'

interface RawStrokePoint {
  /** Normalized 0..1 coordinates relative to canvas width/height */
  nx: number
  ny: number
  pressure: number
  time: number
}

interface DrawnStroke {
  points: RawStrokePoint[]
  color: string
  baseWidthRatio: number
}

interface KanjiWritingPadProps {
  items: KanjiItem[]
  initialKanjiId?: string | null
  progress: KanjiProgress
  onToggleMastered: (id: string, value?: boolean) => void
  onToggleBookmark: (id: string) => void
}

const INK_COLORS = [
  { id: 'sumi', label: 'Mực Sumi', hex: '#1F1C18', cssVar: 'var(--jp-sumi)' },
  { id: 'aizome', label: 'Mực Chàm', hex: '#1F3A5F', cssVar: 'var(--jp-ai)' },
  { id: 'shu', label: 'Đỏ son', hex: '#C83E2B', cssVar: 'var(--jp-shu)' },
] as const

const BRUSH_SIZES: Record<BrushSizeKey, { label: string; ratio: number }> = {
  sm: { label: 'Mảnh', ratio: 0.024 },
  md: { label: 'Vừa', ratio: 0.036 },
  lg: { label: 'Đậm', ratio: 0.05 },
}

const DARK_INK_MAP: Record<string, string> = {
  '#1F1C18': '#F3EDE2',
  '#1F3A5F': '#8AB4E8',
  '#C83E2B': '#F06A57',
}

function resolveCanvasInk(hex: string): string {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return DARK_INK_MAP[hex] ?? hex
  }
  return hex
}

function drawCalligraphyStroke(
  ctx: CanvasRenderingContext2D,
  stroke: DrawnStroke,
  sizePx: number,
) {
  const pts = stroke.points
  if (pts.length === 0) return

  const baseW = Math.max(2, stroke.baseWidthRatio * sizePx)
  const resolvedColor = resolveCanvasInk(stroke.color)
  ctx.fillStyle = resolvedColor
  ctx.strokeStyle = resolvedColor
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  if (pts.length === 1) {
    const p = pts[0]
    const r = (baseW * (0.65 + p.pressure * 0.6)) / 2
    ctx.beginPath()
    ctx.arc(p.nx * sizePx, p.ny * sizePx, Math.max(1.5, r), 0, Math.PI * 2)
    ctx.fill()
    return
  }

  let prevWidth = baseW * (0.65 + pts[0].pressure * 0.6)

  for (let i = 1; i < pts.length; i++) {
    const p0 = pts[i - 1]
    const p1 = pts[i]
    const x0 = p0.nx * sizePx
    const y0 = p0.ny * sizePx
    const x1 = p1.nx * sizePx
    const y1 = p1.ny * sizePx

    const dt = Math.max(1, p1.time - p0.time)
    const distPx = Math.hypot(x1 - x0, y1 - y0)
    const speed = distPx / dt // px per ms

    // Combine real Apple Pencil pressure with gentle velocity tapering for brush feel
    const hasPressure = p1.pressure > 0 && p1.pressure !== 0.5
    const speedFactor = Math.max(0.58, Math.min(1.12, 1.08 - speed * 0.16))
    const targetWidth = hasPressure
      ? baseW * (0.45 + p1.pressure * 1.1) * (0.85 + speedFactor * 0.15)
      : baseW * speedFactor

    const smoothWidth = prevWidth * 0.55 + targetWidth * 0.45
    prevWidth = smoothWidth

    const prevMidX = i === 1 ? x0 : ((pts[i - 2].nx + p0.nx) * 0.5) * sizePx
    const prevMidY = i === 1 ? y0 : ((pts[i - 2].ny + p0.ny) * 0.5) * sizePx
    const midX = (x0 + x1) * 0.5
    const midY = (y0 + y1) * 0.5

    ctx.beginPath()
    ctx.lineWidth = Math.max(1.8, smoothWidth)
    ctx.moveTo(prevMidX, prevMidY)
    ctx.quadraticCurveTo(x0, y0, midX, midY)
    ctx.stroke()
  }

  // Finish tail to the last point
  const last = pts[pts.length - 1]
  const prev = pts[pts.length - 2]
  ctx.beginPath()
  ctx.lineWidth = Math.max(1.5, prevWidth * 0.85)
  ctx.moveTo(((prev.nx + last.nx) * 0.5) * sizePx, ((prev.ny + last.ny) * 0.5) * sizePx)
  ctx.lineTo(last.nx * sizePx, last.ny * sizePx)
  ctx.stroke()
}

export function KanjiWritingPad({
  items,
  initialKanjiId = null,
  progress,
  onToggleMastered,
  onToggleBookmark,
}: KanjiWritingPadProps) {
  const [currentIndex, setCurrentIndex] = useState(() => {
    if (!initialKanjiId) return 0
    const idx = items.findIndex((k) => k.id === initialKanjiId)
    return idx >= 0 ? idx : 0
  })

  // Sync when caller requests a specific Kanji (e.g. from Detail Modal)
  useEffect(() => {
    if (!initialKanjiId) return
    const idx = items.findIndex((k) => k.id === initialKanjiId)
    if (idx >= 0) setCurrentIndex(idx)
  }, [initialKanjiId, items])

  // Clamp index when filtered items list shrinks
  const safeIndex = items.length > 0 ? Math.min(currentIndex, items.length - 1) : 0
  const current = items[safeIndex] ?? null

  // Practice modes & settings
  const [mode, setMode] = useState<PracticeMode>('guided')
  const [showGuide, setShowGuide] = useState(true)
  const [showNumbers, setShowNumbers] = useState(true)
  const [pencilOnly, setPencilOnly] = useState(false)
  const [detectedPencil, setDetectedPencil] = useState(false)
  const [inkColor, setInkColor] = useState<string>(INK_COLORS[0].hex)
  const [brushSize, setBrushSize] = useState<BrushSizeKey>('md')

  // Stroke data & guided progress
  const [strokeData, setStrokeData] = useState<KanjiStrokeData | null>(null)
  const [loadingStrokes, setLoadingStrokes] = useState(false)
  const [guidedIndex, setGuidedIndex] = useState(0)
  const [completedKanji, setCompletedKanji] = useState(false)
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'hint'
    text: string
  } | null>(null)
  const [hintFlashKey, setHintFlashKey] = useState(0)
  const [showHintStroke, setShowHintStroke] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [animRunId, setAnimRunId] = useState(0)

  // Freehand strokes & practice counter
  const [freeStrokes, setFreeStrokes] = useState<DrawnStroke[]>([])
  const [writeCounts, setWriteCounts] = useState<Record<string, number>>(() =>
    loadKanjiWriteCounts(),
  )

  // Canvas & pointer refs
  const boardRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const canvasSizeRef = useRef<number>(360)
  const activePointerIdRef = useRef<number | null>(null)
  const liveStrokeRef = useRef<DrawnStroke | null>(null)
  const animTimerRef = useRef<number | null>(null)
  const hintTimerRef = useRef<number | null>(null)
  const activeChipRef = useRef<HTMLButtonElement | null>(null)

  const effectiveMode: PracticeMode =
    mode === 'guided' && strokeData && strokeData.paths.length > 0 ? 'guided' : 'freehand'

  // Auto-scroll active Kanji chip into view
  useEffect(() => {
    activeChipRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    })
  }, [safeIndex])

  // Load KanjiVG stroke data for current Kanji & prefetch next
  useEffect(() => {
    if (!current) {
      setStrokeData(null)
      return
    }
    let cancelled = false
    setLoadingStrokes(true)
    setGuidedIndex(0)
    setCompletedKanji(false)
    setFeedback(null)
    setShowHintStroke(false)
    setIsAnimating(false)
    setFreeStrokes([])
    liveStrokeRef.current = null

    fetchKanjiStrokes(current.kanji).then((data) => {
      if (cancelled) return
      setStrokeData(data)
      setLoadingStrokes(false)
    })

    // Background prefetch next Kanji for instant transitions
    const nextItem = items[(safeIndex + 1) % items.length]
    if (nextItem && nextItem.kanji !== current.kanji) {
      void fetchKanjiStrokes(nextItem.kanji)
    }

    return () => {
      cancelled = true
    }
  }, [current?.id, current?.kanji, items, safeIndex])

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current)
      if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current)
    }
  }, [])

  // Redraw canvas helper
  const redrawCanvas = useCallback(
    (strokesToDraw: DrawnStroke[], live: DrawnStroke | null) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      const sizePx = canvasSizeRef.current
      const dpr = Math.min(window.devicePixelRatio || 1, 3)

      ctx.save()
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, sizePx, sizePx)

      for (const s of strokesToDraw) {
        drawCalligraphyStroke(ctx, s, sizePx)
      }
      if (live) {
        drawCalligraphyStroke(ctx, live, sizePx)
      }
      ctx.restore()
    },
    [],
  )

  // Keep canvas backing store synced with Retina DPR & container resizes (iPad rotation / sidebar toggle)
  useEffect(() => {
    const board = boardRef.current
    const canvas = canvasRef.current
    if (!board || !canvas) return

    const syncSize = () => {
      const rect = board.getBoundingClientRect()
      const cssSize = Math.max(200, Math.round(rect.width))
      const dpr = Math.min(window.devicePixelRatio || 1, 3)
      canvasSizeRef.current = cssSize
      canvas.width = Math.round(cssSize * dpr)
      canvas.height = Math.round(cssSize * dpr)
      redrawCanvas(effectiveMode === 'freehand' ? freeStrokes : [], liveStrokeRef.current)
    }

    syncSize()
    const observer = new ResizeObserver(syncSize)
    observer.observe(board)
    return () => observer.disconnect()
  }, [effectiveMode, freeStrokes, redrawCanvas])

  // Redraw whenever freeStrokes, mode, or light/dark theme changes
  useEffect(() => {
    redrawCanvas(effectiveMode === 'freehand' ? freeStrokes : [], null)
  }, [effectiveMode, freeStrokes, redrawCanvas])

  useEffect(() => {
    if (typeof document === 'undefined') return
    const observer = new MutationObserver(() => {
      redrawCanvas(effectiveMode === 'freehand' ? freeStrokes : [], liveStrokeRef.current)
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [effectiveMode, freeStrokes, redrawCanvas])

  // Prevent iPadOS Safari page scroll / bounce / Scribble when writing or resting palm on the canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const blockTouch = (e: TouchEvent) => {
      e.preventDefault()
    }
    canvas.addEventListener('touchstart', blockTouch, { passive: false })
    canvas.addEventListener('touchmove', blockTouch, { passive: false })
    return () => {
      canvas.removeEventListener('touchstart', blockTouch)
      canvas.removeEventListener('touchmove', blockTouch)
    }
  }, [])

  // Compute start dot & direction vector for the active guided stroke
  const activeStrokeHint = useMemo(() => {
    if (!strokeData || guidedIndex >= strokeData.paths.length) return null
    const d = strokeData.paths[guidedIndex]
    const sampled = sampleSvgPath(d, 16)
    const start = sampled.points[0]
    const nextPt = sampled.points[Math.min(3, sampled.points.length - 1)]
    const dx = nextPt.x - start.x
    const dy = nextPt.y - start.y
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI
    return {
      d,
      start,
      angleDeg,
      hasDirection: Math.hypot(dx, dy) > 1.5,
    }
  }, [strokeData, guidedIndex])

  const handlePlayAnimation = () => {
    if (!strokeData || strokeData.paths.length === 0) return
    if (animTimerRef.current) window.clearTimeout(animTimerRef.current)

    if (isAnimating) {
      setIsAnimating(false)
      return
    }

    setAnimRunId((k) => k + 1)
    setIsAnimating(true)

    const totalMs = strokeData.paths.length * 640 + 700
    animTimerRef.current = window.setTimeout(() => {
      setIsAnimating(false)
    }, totalMs)
  }

  const triggerStrokeHint = () => {
    if (!strokeData || guidedIndex >= strokeData.paths.length) return
    if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current)
    setHintFlashKey((k) => k + 1)
    setShowHintStroke(true)
    hintTimerRef.current = window.setTimeout(() => {
      setShowHintStroke(false)
    }, 1500)
  }

  const handleClearBoard = () => {
    setFreeStrokes([])
    setGuidedIndex(0)
    setCompletedKanji(false)
    setFeedback(null)
    setShowHintStroke(false)
    liveStrokeRef.current = null
    redrawCanvas([], null)
  }

  const handleUndo = () => {
    if (effectiveMode === 'freehand') {
      setFreeStrokes((prev) => prev.slice(0, -1))
    } else if (guidedIndex > 0) {
      setGuidedIndex((i) => Math.max(0, i - 1))
      setCompletedKanji(false)
      setFeedback(null)
    }
  }

  const getNormalizedPoint = (e: PointerEvent | React.PointerEvent<HTMLCanvasElement>): RawStrokePoint => {
    const canvas = canvasRef.current!
    const rect = canvas.getBoundingClientRect()
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height))
    return {
      nx,
      ny,
      pressure: typeof e.pressure === 'number' ? e.pressure : 0.5,
      time: e.timeStamp || performance.now(),
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'pen') {
      if (!detectedPencil) setDetectedPencil(true)
    } else if (pencilOnly && e.pointerType === 'touch') {
      // Palm rejection: ignore finger/palm touches when Apple Pencil-only mode is on
      return
    }
    // Only primary mouse button for mouse
    if (e.pointerType === 'mouse' && e.button !== 0) return
    if (activePointerIdRef.current !== null) return

    if (isAnimating) {
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current)
      setIsAnimating(false)
    }

    // If user starts drawing again after completing guided Kanji, auto-reset for another rep!
    if (effectiveMode === 'guided' && completedKanji) {
      setGuidedIndex(0)
      setCompletedKanji(false)
      setFeedback(null)
    }

    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    activePointerIdRef.current = e.pointerId

    const pt = getNormalizedPoint(e)
    const stroke: DrawnStroke = {
      points: [pt],
      color: effectiveMode === 'guided' ? '#1F3A5F' : inkColor,
      baseWidthRatio:
        effectiveMode === 'guided' ? BRUSH_SIZES.md.ratio : BRUSH_SIZES[brushSize].ratio,
    }
    liveStrokeRef.current = stroke
    redrawCanvas(effectiveMode === 'freehand' ? freeStrokes : [], stroke)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (activePointerIdRef.current !== e.pointerId || !liveStrokeRef.current) return
    e.preventDefault()

    const nativeEvt = e.nativeEvent as PointerEvent
    const coalesced =
      typeof nativeEvt.getCoalescedEvents === 'function'
        ? nativeEvt.getCoalescedEvents()
        : []
    const eventsToProcess = coalesced.length > 0 ? coalesced : [nativeEvt]

    const pts = liveStrokeRef.current.points
    for (const ev of eventsToProcess) {
      const pt = getNormalizedPoint(ev)
      const last = pts[pts.length - 1]
      // Skip ultra-tiny jitter points (< 0.15% of board width)
      if (!last || Math.hypot(pt.nx - last.nx, pt.ny - last.ny) >= 0.0015) {
        pts.push(pt)
      }
    }

    redrawCanvas(effectiveMode === 'freehand' ? freeStrokes : [], liveStrokeRef.current)
  }

  const finishStroke = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (activePointerIdRef.current !== e.pointerId || !liveStrokeRef.current) return
    e.preventDefault()
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    activePointerIdRef.current = null

    const finished = liveStrokeRef.current
    liveStrokeRef.current = null

    if (effectiveMode === 'freehand') {
      setFreeStrokes((prev) => [...prev, finished])
      return
    }

    // Guided stroke validation against KanjiVG reference path
    if (!strokeData || !current) return
    const targetIdx = completedKanji ? 0 : guidedIndex
    const targetD = strokeData.paths[targetIdx]
    if (!targetD) return

    const svgPoints: Point2D[] = finished.points.map((p) => ({
      x: p.nx * 109,
      y: p.ny * 109,
    }))
    const check = validateStrokeAgainstPath(svgPoints, targetD)

    // Clear temporary ink layer
    redrawCanvas([], null)

    if (check.ok) {
      const nextIdx = targetIdx + 1
      setGuidedIndex(nextIdx)
      setShowHintStroke(false)

      if (nextIdx >= strokeData.paths.length) {
        setCompletedKanji(true)
        setFeedback({
          type: 'success',
          text: `Xuất sắc! Hoàn thành chữ「${current.kanji}」(${strokeData.paths.length} nét).`,
        })
        setWriteCounts(incrementKanjiWriteCount(current.id))
      } else {
        setFeedback(null)
      }
    } else {
      const msg =
        check.reason === 'reversed'
          ? `Nét ${targetIdx + 1} bị ngược chiều — hãy bắt đầu từ chấm đỏ nhé!`
          : check.reason === 'too-short'
            ? `Nét ${targetIdx + 1} hơi ngắn — kéo hết theo nét gợi ý nhé!`
            : `Thử lại nét ${targetIdx + 1} theo đường đỏ nhé!`
      setFeedback({ type: 'hint', text: msg })
      triggerStrokeHint()
    }
  }

  const goPrev = () => {
    if (items.length === 0) return
    setCurrentIndex((safeIndex - 1 + items.length) % items.length)
  }

  const goNext = () => {
    if (items.length === 0) return
    setCurrentIndex((safeIndex + 1) % items.length)
  }

  if (!current) {
    return (
      <div className="rounded-2xl bg-[#FFFDF9] border border-[#DDD4C3] p-10 text-center text-sm text-[#5B554C]">
        Không có chữ Kanji nào để tập viết trong bộ lọc hiện tại.
      </div>
    )
  }

  const isMastered = Boolean(progress.mastered[current.id])
  const isBookmarked = Boolean(progress.bookmarked[current.id])
  const totalStrokes = strokeData?.paths.length ?? 0
  const reps = writeCounts[current.id] ?? 0

  return (
    <div className="space-y-5">
      {/* Top Practice Mode & iPad Tool Strip */}
      <div className="notion-card p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2.5">
        {/* Mode switcher */}
        <div className="grid grid-cols-2 gap-1 bg-[var(--surface-subtle)] p-1 rounded-[8px] border border-[var(--border-subtle)] w-full sm:w-auto">
          <button
            type="button"
            onClick={() => {
              setMode('guided')
              setFeedback(null)
            }}
            disabled={!strokeData && !loadingStrokes}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[6px] text-xs font-semibold whitespace-nowrap transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
              effectiveMode === 'guided'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <ListOrdered className="w-3.5 h-3.5 shrink-0" />
            Tập từng nét
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('freehand')
              setFeedback(null)
            }}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[6px] text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              effectiveMode === 'freehand'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <PenTool className="w-3.5 h-3.5 shrink-0" />
            Viết tự do
          </button>
        </div>

        {/* Guide & iPad Apple Pencil controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          {strokeData && (
            <button
              type="button"
              onClick={handlePlayAnimation}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold border transition cursor-pointer ${
                isAnimating
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                  : 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] hover:brightness-95'
              }`}
            >
              {isAnimating ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              {isAnimating ? 'Dừng xem' : 'Xem nét mẫu'}
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowGuide((g) => !g)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs font-semibold border transition cursor-pointer ${
              showGuide
                ? 'bg-[var(--warning-soft)] border-[var(--border-subtle)] text-[var(--ink-primary)]'
                : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]'
            }`}
            title="Ẩn/hiện chữ mẫu mờ để luyện nhớ"
          >
            {showGuide ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            Chữ mờ
          </button>

          {strokeData && (
            <button
              type="button"
              onClick={() => setShowNumbers((n) => !n)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[8px] text-xs font-semibold border transition cursor-pointer ${
                showNumbers
                  ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                  : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]'
              }`}
              title="Hiện số thứ tự nét"
            >
              <Hash className="w-3.5 h-3.5" />
              Số nét
            </button>
          )}

          <button
            type="button"
            onClick={() => setPencilOnly((p) => !p)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs font-semibold border transition cursor-pointer ${
              pencilOnly
                ? 'bg-[var(--ink-primary)] border-[var(--ink-primary)] text-[var(--surface-card)]'
                : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]'
            }`}
            title="Bật để tì tay lên màn hình iPad khi viết bằng Apple Pencil"
          >
            <Hand className="w-3.5 h-3.5" />
            <span>{pencilOnly ? 'Chỉ Apple Pencil' : 'Chống chạm tay'}</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column iPad Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-6 items-start">
        {/* LEFT: Washi Calligraphy Practice Pad */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[440px]">
            {/* Status pill above canvas */}
            <div className="flex items-center justify-between gap-2 mb-2 px-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5B554C]">
                {loadingStrokes ? (
                  <span className="inline-flex items-center gap-1.5 text-[#8A8275]">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Đang tải nét mẫu...
                  </span>
                ) : effectiveMode === 'guided' ? (
                  <span>
                    {completedKanji ? (
                      <span className="text-[#3F6A4A] font-bold">
                        Hoàn thành {totalStrokes}/{totalStrokes} nét
                      </span>
                    ) : (
                      <>
                        Nét hiện tại:{' '}
                        <strong className="text-[#C83E2B]">
                          {guidedIndex + 1}/{totalStrokes}
                        </strong>
                      </>
                    )}
                  </span>
                ) : (
                  <span>
                    Viết tự do ({freeStrokes.length} nét đã vẽ
                    {totalStrokes > 0 ? ` • mẫu ${totalStrokes} nét` : ''})
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {detectedPencil && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EDF2F8] text-[#1F3A5F] border border-[#C8D6E8]">
                    Apple Pencil
                  </span>
                )}
                {reps > 0 && (
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#EEF5F0] text-[#3F6A4A] border border-[#BDD6C4]">
                    Đã viết {reps} lần
                  </span>
                )}
              </div>
            </div>

            {/* Square Notion Focus Writing Board */}
            <div
              ref={boardRef}
              className={`relative w-full aspect-square notion-focus-stage rounded-[12px] border-2 overflow-hidden select-none transition-colors ${
                completedKanji
                  ? 'border-[var(--success)]'
                  : feedback?.type === 'hint'
                    ? 'border-[var(--accent)]'
                    : 'border-[var(--border-strong)]'
              }`}
              style={{
                touchAction: 'none',
                WebkitUserSelect: 'none',
                WebkitTouchCallout: 'none',
              }}
            >
              {/* Traditional Japanese 4-Quadrant Genkou Youshi Grid (十字リーダー) */}
              <svg
                viewBox="0 0 109 109"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {/* Inner soft framing border */}
                <rect
                  x="3"
                  y="3"
                  width="103"
                  height="103"
                  rx="4"
                  fill="none"
                  stroke="var(--kanji-grid-outer)"
                  strokeWidth="0.6"
                />
                {/* Faint diagonal cross */}
                <line
                  x1="3"
                  y1="3"
                  x2="106"
                  y2="106"
                  stroke="var(--kanji-grid-outer)"
                  strokeWidth="0.45"
                  strokeDasharray="2 2.5"
                />
                <line
                  x1="106"
                  y1="3"
                  x2="3"
                  y2="106"
                  stroke="var(--kanji-grid-outer)"
                  strokeWidth="0.45"
                  strokeDasharray="2 2.5"
                />
                {/* Center dashed vertical & horizontal axes */}
                <line
                  x1="54.5"
                  y1="3"
                  x2="54.5"
                  y2="106"
                  stroke="var(--kanji-grid-axis)"
                  strokeWidth="0.65"
                  strokeDasharray="2.5 2.5"
                />
                <line
                  x1="3"
                  y1="54.5"
                  x2="106"
                  y2="54.5"
                  stroke="var(--kanji-grid-axis)"
                  strokeWidth="0.65"
                  strokeDasharray="2.5 2.5"
                />
              </svg>

              {/* Fallback Ghost Kanji when offline / KanjiVG unavailable */}
              {!strokeData && showGuide && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                  <span className="font-mincho text-[14rem] sm:text-[17rem] leading-none text-[#1F1C18]/[0.11]">
                    {current.kanji}
                  </span>
                </div>
              )}

              {/* KanjiVG SVG Guide, Completed Strokes & Animation Layer */}
              {strokeData && (
                <svg
                  viewBox="0 0 109 109"
                  className="absolute inset-0 w-full h-full pointer-events-none select-none"
                  aria-hidden="true"
                >
                  {/* 1. Ghost outline of all strokes */}
                  {showGuide && (
                    <g
                      fill="none"
                      stroke="var(--kanji-ghost)"
                      strokeWidth="5.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {strokeData.paths.map((d, i) => (
                        <path key={`ghost-${i}`} d={d} />
                      ))}
                    </g>
                  )}

                  {/* 2. Guided mode: completed strokes committed in crisp Sumi ink */}
                  {effectiveMode === 'guided' && !isAnimating && (
                    <g
                      fill="none"
                      stroke={
                        completedKanji
                          ? 'var(--kanji-stroke-complete)'
                          : 'var(--kanji-stroke-done)'
                      }
                      strokeWidth="5.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {strokeData.paths.slice(0, guidedIndex).map((d, i) => (
                        <path key={`done-${i}`} d={d} />
                      ))}
                    </g>
                  )}

                  {/* 3. Guided mode: active target stroke guide + directional start dot */}
                  {effectiveMode === 'guided' &&
                    !isAnimating &&
                    !completedKanji &&
                    activeStrokeHint && (
                      <g>
                        {(showGuide || showHintStroke) && (
                          <path
                            key={`hint-${guidedIndex}-${hintFlashKey}`}
                            d={activeStrokeHint.d}
                            fill="none"
                            stroke="var(--kanji-stroke-active)"
                            strokeOpacity={showHintStroke ? 0.85 : 0.35}
                            strokeWidth={showHintStroke ? 5.8 : 5.2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            pathLength={1}
                            className={showHintStroke ? 'kanji-stroke-animate' : undefined}
                            style={
                              showHintStroke
                                ? ({
                                    '--stroke-dur': '720ms',
                                    '--stroke-delay': '0ms',
                                  } as CSSProperties)
                                : undefined
                            }
                          />
                        )}

                        {/* Pulsing vermilion start dot */}
                        <circle
                          cx={activeStrokeHint.start.x}
                          cy={activeStrokeHint.start.y}
                          r="4.2"
                          fill="var(--kanji-stroke-active)"
                          fillOpacity="0.25"
                          className="kanji-pulse-ring"
                        />
                        <circle
                          cx={activeStrokeHint.start.x}
                          cy={activeStrokeHint.start.y}
                          r="2.4"
                          fill="var(--kanji-stroke-active)"
                          stroke="var(--kanji-dot-ring)"
                          strokeWidth="0.9"
                        />

                        {/* Tiny directional chevron showing initial drag vector */}
                        {activeStrokeHint.hasDirection && (
                          <g
                            transform={`translate(${activeStrokeHint.start.x}, ${activeStrokeHint.start.y}) rotate(${activeStrokeHint.angleDeg})`}
                          >
                            <path
                              d="M 4.5 -1.6 L 7.2 0 L 4.5 1.6"
                              fill="none"
                              stroke="var(--kanji-stroke-active)"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                        )}
                      </g>
                    )}

                  {/* 4. Full Animated Stroke Order Playback */}
                  {isAnimating && (
                    <g
                      key={`anim-${animRunId}`}
                      fill="none"
                      stroke="var(--kanji-stroke-active)"
                      strokeWidth="5.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {strokeData.paths.map((d, i) => (
                        <path
                          key={`anim-s-${i}`}
                          d={d}
                          pathLength={1}
                          className="kanji-stroke-animate"
                          style={
                            {
                              '--stroke-dur': '540ms',
                              '--stroke-delay': `${i * 640}ms`,
                            } as CSSProperties
                          }
                        />
                      ))}
                    </g>
                  )}

                  {/* 5. Stroke Order Numbers */}
                  {showNumbers && (
                    <g style={{ fontFamily: 'system-ui, sans-serif' }}>
                      {strokeData.numbers.map((n, i) => {
                        const isActiveNum =
                          effectiveMode === 'guided' &&
                          !completedKanji &&
                          !isAnimating &&
                          i === guidedIndex
                        const isDoneNum =
                          effectiveMode === 'guided' && !isAnimating && i < guidedIndex
                        return (
                          <text
                            key={`num-${i}`}
                            x={n.x}
                            y={n.y}
                            fontSize={isActiveNum ? '7.5' : '6.2'}
                            fontWeight={isActiveNum ? '800' : '600'}
                            fill={
                              isActiveNum
                                ? 'var(--kanji-stroke-active)'
                                : isDoneNum
                                  ? 'var(--kanji-num-done)'
                                  : 'var(--kanji-num)'
                            }
                            opacity={isDoneNum ? 0.5 : 0.9}
                          >
                            {n.num}
                          </text>
                        )
                      })}
                    </g>
                  )}
                </svg>
              )}

              {/* Interactive Retina Drawing Canvas */}
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={finishStroke}
                onPointerCancel={finishStroke}
                className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
                style={{
                  touchAction: 'none',
                }}
              />

              {/* Completion overlay action strip at bottom of board */}
              {effectiveMode === 'guided' && completedKanji && (
                <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#EEF5F0]/95 backdrop-blur-xs border border-[#BDD6C4] px-3.5 py-2.5 flex items-center justify-between gap-2 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#2F5238] min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-[#4A7C59] shrink-0" />
                    <span className="truncate">Hoàn thành chữ「{current.kanji}」!</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handleClearBoard}
                      className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-[#FFFDF9] border border-[#BDD6C4] text-[11px] font-semibold text-[#2F5238] hover:bg-[#F7F3EA] whitespace-nowrap cursor-pointer"
                    >
                      Viết lại
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-[#3F6A4A] border border-transparent text-[11px] font-semibold text-white hover:bg-[#2F5238] whitespace-nowrap cursor-pointer"
                    >
                      Chữ tiếp →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Inline Feedback Toast */}
            {feedback && !completedKanji && (
              <div
                className={`mt-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold flex items-center justify-between gap-2 border ${
                  feedback.type === 'success'
                    ? 'bg-[#EEF5F0] border-[#BDD6C4] text-[#2F5238]'
                    : 'bg-[#FDF1EE] border-[#F2C9C0] text-[#A83020]'
                }`}
              >
                <span>{feedback.text}</span>
                {feedback.type === 'hint' && (
                  <button
                    type="button"
                    onClick={triggerStrokeHint}
                    className="underline shrink-0 cursor-pointer"
                  >
                    Xem nét này
                  </button>
                )}
              </div>
            )}

            {/* Bottom Board Controls: Pen options / Stroke Dots + Undo & Clear */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              {effectiveMode === 'freehand' ? (
                <div className="flex items-center gap-2.5">
                  {/* Ink color picker */}
                  <div className="flex items-center gap-1.5 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-[8px] px-2 py-1.5">
                    {INK_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setInkColor(c.hex)}
                        title={c.label}
                        aria-label={c.label}
                        className={`w-5 h-5 rounded-full transition cursor-pointer ${
                          inkColor === c.hex
                            ? 'ring-2 ring-offset-1 ring-[var(--accent)] scale-110'
                            : 'opacity-75 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: c.cssVar }}
                      />
                    ))}
                  </div>

                  {/* Brush size */}
                  <div className="grid grid-cols-3 gap-1 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-[8px] p-1">
                    {(['sm', 'md', 'lg'] as BrushSizeKey[]).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setBrushSize(sz)}
                        className={`inline-flex items-center justify-center px-2 py-0.5 rounded-[6px] text-[11px] font-semibold whitespace-nowrap transition cursor-pointer ${
                          brushSize === sz
                            ? 'bg-[var(--accent)] text-white'
                            : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]'
                        }`}
                      >
                        {BRUSH_SIZES[sz].label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={triggerStrokeHint}
                    disabled={completedKanji}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[var(--warning-soft)] border border-[var(--border-subtle)] hover:brightness-95 text-xs font-semibold text-[var(--ink-primary)] transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-[var(--warning)]" />
                    Gợi ý nét {Math.min(guidedIndex + 1, totalStrokes)}
                  </button>
                </div>
              )}

              {/* Undo + Clear */}
              <div className="flex items-center gap-1.5">
                {effectiveMode === 'freehand' && freeStrokes.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setWriteCounts(incrementKanjiWriteCount(current.id))
                      handleClearBoard()
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[8px] bg-[var(--success-soft)] hover:brightness-95 border border-[var(--success-border)] text-xs font-semibold text-[var(--success)] transition cursor-pointer"
                    title="Ghi nhận 1 lần tập viết xong và làm sạch bảng"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Xong 1 lượt
                  </button>
                )}
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={handleUndo}
                    disabled={effectiveMode === 'freehand' ? freeStrokes.length === 0 : guidedIndex === 0}
                    className="inline-flex items-center justify-center gap-1 min-w-[5.5rem] px-2.5 py-1.5 rounded-[8px] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    title="Hoàn tác nét vừa viết"
                  >
                    <Undo2 className="w-3.5 h-3.5 shrink-0" />
                    Hoàn tác
                  </button>
                  <button
                    type="button"
                    onClick={handleClearBoard}
                    className="inline-flex items-center justify-center gap-1 min-w-[5.5rem] px-2.5 py-1.5 rounded-[8px] bg-[var(--surface-card)] hover:bg-[var(--danger-soft)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--danger)] whitespace-nowrap transition cursor-pointer"
                    title="Xóa toàn bộ bảng"
                  >
                    {effectiveMode === 'guided' ? (
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <Eraser className="w-3.5 h-3.5 shrink-0" />
                    )}
                    Xóa
                  </button>
                </div>
              </div>
            </div>

            {strokeData && (
              <div className="mt-2 text-center text-[10px] text-[#8A8275]">
                Thứ tự nét theo KanjiVG (CC BY-SA 3.0) • Hỗ trợ chạm tay &amp; Apple Pencil trên iPad
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Kanji Reference Info & Navigation */}
        <div className="notion-card p-5 space-y-4">
          {/* Header row */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-16 h-16 rounded-[10px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                <span className="font-mincho text-4xl font-bold text-[var(--ink-primary)]">
                  {current.kanji}
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap mb-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--accent)] text-white">
                    {current.hanViet}
                  </span>
                  {totalStrokes > 0 && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-secondary)]">
                      {totalStrokes} nét
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-bold text-[var(--accent)] leading-snug">
                  {current.meaning}
                </h2>
                <div className="text-[11px] text-[var(--ink-tertiary)] mt-0.5">
                  Chữ {safeIndex + 1} / {items.length} • {current.category}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onToggleBookmark(current.id)}
              className={`p-2 rounded-[8px] transition cursor-pointer shrink-0 ${
                isBookmarked
                  ? 'bg-[var(--warning-soft)] text-[var(--warning)]'
                  : 'text-[var(--ink-tertiary)] hover:bg-[var(--surface-subtle)]'
              }`}
              title="Đánh dấu ôn lại"
            >
              <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Onyomi / Kunyomi */}
          <div className="grid grid-cols-2 gap-2">
            <div className="notion-callout px-3 py-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-tertiary)]">
                Onyomi
              </div>
              <div className="font-jp text-xs font-semibold text-[var(--ink-primary)] mt-0.5">
                {current.onyomi}
              </div>
            </div>
            <div className="notion-callout px-3 py-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-tertiary)]">
                Kunyomi
              </div>
              <div className="font-jp text-xs font-semibold text-[var(--ink-primary)] mt-0.5">
                {current.kunyomi}
              </div>
            </div>
          </div>

          {/* Mnemonic */}
          <div className="rounded-[8px] bg-[var(--warning-soft)] border border-[var(--border-subtle)] p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)] mb-1">
              <Lightbulb className="w-3.5 h-3.5 text-[var(--warning)]" />
              Chiết tự &amp; Cách nhớ
            </div>
            <div className="text-[11px] font-semibold text-[var(--ink-primary)] mb-1">
              {current.components}
            </div>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">{current.mnemonic}</p>
          </div>

          {/* Related words */}
          {current.relatedWords.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-tertiary)] mb-2">
                Từ vựng chứa「{current.kanji}」
              </div>
              <div className="space-y-1.5">
                {current.relatedWords.slice(0, 3).map((rw, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => speakJapanese(rw.word)}
                    className="w-full text-left rounded-[8px] bg-[var(--surface-canvas)] hover:bg-[var(--accent-soft)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] px-3 py-2 flex items-center justify-between gap-2 transition cursor-pointer group"
                  >
                    <div className="min-w-0">
                      <span className="font-jp font-bold text-sm text-[var(--ink-primary)] mr-1.5">
                        {rw.word}
                      </span>
                      <span className="font-jp text-xs text-[var(--ink-secondary)]">{rw.reading}</span>
                      <div className="text-xs font-semibold text-[var(--accent)] truncate">
                        {rw.meaning}
                      </div>
                    </div>
                    <Volume2 className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--accent)] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Mastered + Prev / Next Controls */}
          <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
            <button
              type="button"
              onClick={() => onToggleMastered(current.id)}
              className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] text-xs font-bold transition cursor-pointer ${
                isMastered
                  ? 'bg-[var(--success)] text-white'
                  : 'bg-[var(--success-soft)] hover:brightness-95 text-[var(--success)]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isMastered ? 'Đã thuộc chữ này' : 'Đánh dấu đã thuộc'}
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="min-h-10 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] hover:bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" />
                Chữ trước
              </button>
              <button
                type="button"
                onClick={goNext}
                className="min-h-10 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] border border-transparent text-xs font-semibold text-white whitespace-nowrap transition cursor-pointer"
              >
                Chữ tiếp theo
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Quick Kanji Picker Ribbon */}
      <div className="notion-card p-3">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-secondary)]">
            Chọn nhanh chữ Kanji ({items.length})
          </span>
          <span className="text-[11px] text-[var(--ink-tertiary)]">Vuốt ngang để chuyển chữ</span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 washi-scroll">
          {items.map((item, idx) => {
            const active = idx === safeIndex
            const done = Boolean(progress.mastered[item.id])
            const practiced = (writeCounts[item.id] ?? 0) > 0
            return (
              <button
                key={item.id}
                ref={active ? activeChipRef : null}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`relative shrink-0 w-12 h-14 rounded-[8px] border flex flex-col items-center justify-center transition cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                    : done
                      ? 'bg-[var(--success-soft)] text-[var(--ink-primary)] border-[var(--success-border)]'
                      : 'bg-[var(--surface-canvas)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:border-[var(--accent)]'
                }`}
              >
                <span className="font-jp text-xl font-bold leading-none">{item.kanji}</span>
                <span
                  className={`text-[9px] font-semibold mt-1 truncate max-w-[42px] ${
                    active ? 'text-white/80' : 'text-[#8A8275]'
                  }`}
                >
                  {item.hanViet}
                </span>
                {practiced && (
                  <span
                    className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full ${
                      active ? 'bg-[#FBF4E4]' : 'bg-[#4A7C59]'
                    }`}
                    title={`Đã tập viết ${writeCounts[item.id]} lần`}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
