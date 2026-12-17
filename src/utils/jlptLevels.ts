import type { LearningProgress, Topic } from '../types/vocab'

export type JlptLevelId = 'N5' | 'N4' | 'N3' | 'N2' | 'N1' | 'OTHER'

export interface JlptLevelMeta {
  id: JlptLevelId
  title: string
  shortLabel: string
  jpLabel: string
  subtitle: string
  accentColor: string
}

export interface JlptLevelGroup {
  meta: JlptLevelMeta
  topics: Topic[]
  totalLessons: number
  totalVocab: number
}

export const JLPT_LEVEL_ORDER: JlptLevelId[] = ['N5', 'N4', 'N3', 'N2', 'N1', 'OTHER']

export const JLPT_LEVEL_META: Record<JlptLevelId, JlptLevelMeta> = {
  N5: {
    id: 'N5',
    title: 'JLPT N5',
    shortLabel: 'N5',
    jpLabel: 'Sơ cấp',
    subtitle: 'Sơ cấp nền tảng',
    accentColor: '#E5484D',
  },
  N4: {
    id: 'N4',
    title: 'JLPT N4',
    shortLabel: 'N4',
    jpLabel: 'Sơ trung cấp',
    subtitle: 'Sơ trung cấp',
    accentColor: '#3F3F46',
  },
  N3: {
    id: 'N3',
    title: 'JLPT N3',
    shortLabel: 'N3',
    jpLabel: 'Trung cấp',
    subtitle: 'Trung cấp',
    accentColor: '#16A34A',
  },
  N2: {
    id: 'N2',
    title: 'JLPT N2',
    shortLabel: 'N2',
    jpLabel: 'Trung cao cấp',
    subtitle: 'Trung cao cấp',
    accentColor: '#D97706',
  },
  N1: {
    id: 'N1',
    title: 'JLPT N1',
    shortLabel: 'N1',
    jpLabel: 'Cao cấp',
    subtitle: 'Cao cấp',
    accentColor: '#7C3AED',
  },
  OTHER: {
    id: 'OTHER',
    title: 'Mở rộng',
    shortLabel: 'Khác',
    jpLabel: 'Tùy chỉnh',
    subtitle: 'Chủ đề tùy chỉnh',
    accentColor: '#71717A',
  },
}

/**
 * Resolves a topic's canonical JLPT level bucket (`N5`..`N1` or `OTHER`).
 * Automatically handles explicit `jlptLevel` or free-text `level` like "JLPT N5", "N5 • A1", "N4".
 */
export function resolveJlptLevel(topic: Topic): JlptLevelId {
  if (topic.jlptLevel && JLPT_LEVEL_META[topic.jlptLevel]) {
    return topic.jlptLevel
  }
  const haystack = `${topic.level ?? ''} ${topic.title ?? ''}`.toUpperCase()
  const match = haystack.match(/\b(N[1-5])\b/)
  if (match) {
    return match[1] as JlptLevelId
  }
  return 'OTHER'
}

/**
 * Groups all textbook/course topics (excluding standalone Kana studio) into
 * ordered JLPT level buckets (`N5` -> `N4` -> `N3` -> `N2` -> `N1` -> `OTHER`).
 */
export function groupTopicsByJlptLevel(topics: Topic[]): JlptLevelGroup[] {
  const buckets = new Map<JlptLevelId, Topic[]>()
  for (const topic of topics) {
    if (topic.isKanaStudio) continue
    const levelId = resolveJlptLevel(topic)
    const list = buckets.get(levelId) ?? []
    list.push(topic)
    buckets.set(levelId, list)
  }

  const groups: JlptLevelGroup[] = []
  for (const levelId of JLPT_LEVEL_ORDER) {
    const list = buckets.get(levelId)
    if (!list || list.length === 0) continue
    const totalLessons = list.reduce((sum, t) => sum + t.lessons.length, 0)
    const totalVocab = list.reduce(
      (sum, t) => sum + t.lessons.reduce((s, l) => s + l.vocab.length, 0),
      0,
    )
    groups.push({
      meta: JLPT_LEVEL_META[levelId],
      topics: list,
      totalLessons,
      totalVocab,
    })
  }
  return groups
}

export function getJlptGroupMastery(
  group: JlptLevelGroup,
  progress: LearningProgress,
): { mastered: number; total: number; pct: number } {
  let mastered = 0
  let total = 0
  for (const t of group.topics) {
    for (const l of t.lessons) {
      for (const v of l.vocab) {
        total += 1
        if (progress.mastered[v.id]) mastered += 1
      }
    }
  }
  return {
    mastered,
    total,
    pct: total > 0 ? Math.round((mastered / total) * 100) : 0,
  }
}
