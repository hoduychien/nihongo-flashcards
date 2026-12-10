export interface KanjiStrokeNumber {
  num: string
  x: number
  y: number
}

export interface KanjiStrokeData {
  char: string
  codepoint: string
  paths: string[]
  numbers: KanjiStrokeNumber[]
}

export interface Point2D {
  x: number
  y: number
}

export interface StrokeCheckResult {
  ok: boolean
  reason?: 'too-short' | 'reversed' | 'off-target'
}

const MEMORY_CACHE = new Map<string, KanjiStrokeData | null>()
const INFLIGHT = new Map<string, Promise<KanjiStrokeData | null>>()
const STORAGE_PREFIX = 'nihongo_kvg_v1_'

export function kanjiToCodepointHex(char: string): string | null {
  const first = Array.from(char.trim())[0]
  if (!first) return null
  const cp = first.codePointAt(0)
  if (!cp) return null
  return cp.toString(16).toLowerCase().padStart(5, '0')
}

function readCachedFromStorage(hex: string): KanjiStrokeData | null | undefined {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + hex)
    if (!raw) return undefined
    return JSON.parse(raw) as KanjiStrokeData
  } catch {
    return undefined
  }
}

function writeCachedToStorage(hex: string, data: KanjiStrokeData): void {
  try {
    window.localStorage.setItem(STORAGE_PREFIX + hex, JSON.stringify(data))
  } catch {
    // Ignore storage quota errors
  }
}

function parseKanjiVgSvg(char: string, hex: string, svgText: string): KanjiStrokeData | null {
  try {
    const parser = new DOMParser()
    const doc = parser.parseFromString(svgText, 'image/svg+xml')
    if (doc.querySelector('parsererror')) return null

    const pathNodes = Array.from(
      doc.querySelectorAll('[id^="kvg:StrokePaths_"] path, g[id*="StrokePaths"] path'),
    )
    const fallbackPaths = pathNodes.length > 0 ? pathNodes : Array.from(doc.querySelectorAll('path[d]'))

    const paths = fallbackPaths
      .map((el) => el.getAttribute('d')?.trim() ?? '')
      .filter(Boolean)

    if (paths.length === 0) return null

    const numberNodes = Array.from(
      doc.querySelectorAll('[id^="kvg:StrokeNumbers_"] text, g[id*="StrokeNumbers"] text'),
    )
    const numbers: KanjiStrokeNumber[] = []
    for (const node of numberNodes) {
      const num = node.textContent?.trim() ?? ''
      if (!num) continue
      const transform = node.getAttribute('transform') ?? ''
      const m = transform.match(/matrix\([^,)]+[,\s]+[^,)]+[,\s]+[^,)]+[,\s]+[^,)]+[,\s]+([\d.-]+)[,\s]+([\d.-]+)\)/)
      if (m) {
        numbers.push({ num, x: parseFloat(m[1]), y: parseFloat(m[2]) })
      } else {
        const x = parseFloat(node.getAttribute('x') ?? '0')
        const y = parseFloat(node.getAttribute('y') ?? '0')
        if (!Number.isNaN(x) && !Number.isNaN(y)) {
          numbers.push({ num, x, y })
        }
      }
    }

    return { char, codepoint: hex, paths, numbers }
  } catch {
    return null
  }
}

/**
 * Fetches ordered stroke paths and stroke-number coordinates for a Kanji
 * from KanjiVG via jsDelivr CDN, with memory + localStorage caching.
 */
export async function fetchKanjiStrokes(char: string): Promise<KanjiStrokeData | null> {
  const hex = kanjiToCodepointHex(char)
  if (!hex) return null

  if (MEMORY_CACHE.has(hex)) {
    return MEMORY_CACHE.get(hex) ?? null
  }

  const fromStorage = readCachedFromStorage(hex)
  if (fromStorage) {
    MEMORY_CACHE.set(hex, fromStorage)
    return fromStorage
  }

  const existing = INFLIGHT.get(hex)
  if (existing) return existing

  const promise = (async () => {
    const urls = [
      `https://cdn.jsdelivr.net/gh/KanjiVG/kanjivg@master/kanji/${hex}.svg`,
      `https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${hex}.svg`,
    ]

    for (const url of urls) {
      try {
        const res = await fetch(url)
        if (!res.ok) continue
        const text = await res.text()
        const parsed = parseKanjiVgSvg(char, hex, text)
        if (parsed) {
          MEMORY_CACHE.set(hex, parsed)
          writeCachedToStorage(hex, parsed)
          return parsed
        }
      } catch {
        // Try next mirror
      }
    }

    MEMORY_CACHE.set(hex, null)
    return null
  })().finally(() => {
    INFLIGHT.delete(hex)
  })

  INFLIGHT.set(hex, promise)
  return promise
}

/** Sample N evenly spaced points along an SVG path d-string in 0..109 KanjiVG coordinates. */
export function sampleSvgPath(d: string, count = 24): { points: Point2D[]; length: number } {
  const svgNS = 'http://www.w3.org/2000/svg'
  const path = document.createElementNS(svgNS, 'path')
  path.setAttribute('d', d)
  const length = path.getTotalLength()
  if (length <= 0) {
    const p = path.getPointAtLength(0)
    return { points: Array.from({ length: count }, () => ({ x: p.x, y: p.y })), length: 0 }
  }
  const points: Point2D[] = []
  for (let i = 0; i < count; i++) {
    const pt = path.getPointAtLength((length * i) / (count - 1))
    points.push({ x: pt.x, y: pt.y })
  }
  return { points, length }
}

function dist(a: Point2D, b: Point2D): number {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

function polylineLength(pts: Point2D[]): number {
  let len = 0
  for (let i = 1; i < pts.length; i++) {
    len += dist(pts[i - 1], pts[i])
  }
  return len
}

function resamplePolyline(pts: Point2D[], count = 24): { points: Point2D[]; length: number } {
  if (pts.length === 0) return { points: [], length: 0 }
  const totalLen = polylineLength(pts)
  if (totalLen < 0.001 || pts.length === 1) {
    return {
      points: Array.from({ length: count }, () => ({ x: pts[0].x, y: pts[0].y })),
      length: totalLen,
    }
  }

  const out: Point2D[] = [{ ...pts[0] }]
  const step = totalLen / (count - 1)
  let acc = 0
  let target = step

  for (let i = 1; i < pts.length && out.length < count; i++) {
    const segLen = dist(pts[i - 1], pts[i])
    if (segLen < 0.0001) continue
    while (acc + segLen >= target && out.length < count) {
      const t = (target - acc) / segLen
      out.push({
        x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t,
        y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t,
      })
      target += step
    }
    acc += segLen
  }

  while (out.length < count) {
    out.push({ ...pts[pts.length - 1] })
  }

  return { points: out, length: totalLen }
}

/**
 * Validates a user's drawn stroke (in 0..109 KanjiVG coordinates)
 * against a target KanjiVG path d-string. Tuned to feel natural and encouraging
 * with Apple Pencil or finger touch on iPad while catching wrong strokes or backwards direction.
 */
export function validateStrokeAgainstPath(
  userSvgPoints: Point2D[],
  targetPathD: string,
): StrokeCheckResult {
  const N = 24
  const ref = sampleSvgPath(targetPathD, N)
  const usr = resamplePolyline(userSvgPoints, N)

  if (usr.points.length === 0) {
    return { ok: false, reason: 'too-short' }
  }

  // Short dot strokes (点 / 丶)
  if (ref.length < 16) {
    const centerRef = ref.points[Math.floor(N / 2)]
    const centerUsr = usr.points[Math.floor(N / 2)]
    const centerDist = dist(centerUsr, centerRef)
    const startDist = dist(usr.points[0], ref.points[0])
    if (usr.length > 42) {
      return { ok: false, reason: 'off-target' }
    }
    if (centerDist <= 24 || startDist <= 25) {
      return { ok: true }
    }
    return { ok: false, reason: 'off-target' }
  }

  // Normal strokes
  if (usr.length < ref.length * 0.4) {
    return { ok: false, reason: 'too-short' }
  }
  if (usr.length > ref.length * 2.2) {
    return { ok: false, reason: 'off-target' }
  }

  let forwardSum = 0
  let reverseSum = 0
  for (let i = 0; i < N; i++) {
    forwardSum += dist(usr.points[i], ref.points[i])
    reverseSum += dist(usr.points[N - 1 - i], ref.points[i])
  }
  const meanForward = forwardSum / N
  const meanReverse = reverseSum / N

  // Detect backwards stroke direction
  if (meanReverse < meanForward * 0.85 && meanReverse <= 24) {
    return { ok: false, reason: 'reversed' }
  }

  const startDist = dist(usr.points[0], ref.points[0])
  const endDist = dist(usr.points[N - 1], ref.points[N - 1])

  if (startDist <= 28 && endDist <= 30 && meanForward <= 22) {
    return { ok: true }
  }

  return { ok: false, reason: 'off-target' }
}

/** LocalStorage practice counter for completed Kanji handwriting reps */
const PRACTICE_COUNT_KEY = 'nihongo_kanji_write_counts_v1'

export function loadKanjiWriteCounts(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(PRACTICE_COUNT_KEY)
    return raw ? (JSON.parse(raw) as Record<string, number>) : {}
  } catch {
    return {}
  }
}

export function incrementKanjiWriteCount(kanjiId: string): Record<string, number> {
  const counts = loadKanjiWriteCounts()
  const next = { ...counts, [kanjiId]: (counts[kanjiId] ?? 0) + 1 }
  try {
    window.localStorage.setItem(PRACTICE_COUNT_KEY, JSON.stringify(next))
  } catch {
    // ignore
  }
  return next
}
