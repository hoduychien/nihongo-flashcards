import { useEffect, useMemo, useState } from 'react'
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  Cloud,
  GraduationCap,
  Grid3X3,
  Home,
  Languages,
  Loader2,
  LogOut,
  Puzzle,
  X,
} from 'lucide-react'
import type { GoogleUser } from '../types/auth'
import type { KanjiDeck, KanjiProgress } from '../types/kanji'
import type { LearningProgress, Topic } from '../types/vocab'
import { groupTopicsByJlptLevel, resolveJlptLevel } from '../utils/jlptLevels'
import { GoogleLogo } from './GoogleAuthModal'
import { StickerImage } from './StickerImage'

export type AppSection = 'vocab' | 'kanji' | 'grammar-practice'
export type CloudSyncStatus = 'idle' | 'syncing' | 'synced' | 'local'

interface SidebarProps {
  section: AppSection
  user: GoogleUser | null
  syncStatus: CloudSyncStatus
  topics: Topic[]
  kanjiDecks: KanjiDeck[]
  selectedTopicId: string | null
  topicGrammarOpen?: boolean
  progress: LearningProgress
  kanjiProgress: KanjiProgress
  collapsed: boolean
  mobileOpen: boolean
  onToggleCollapse: () => void
  onCloseMobile: () => void
  onOpenMobile?: () => void
  onGoHome: () => void
  onOpenGrammarPractice: (topicId?: string | null) => void
  onSelectTopicVocab: (topicId: string) => void
  onSelectTopicGrammar?: (topicId: string) => void
  onSelectTopicKanji: (topicId: string) => void
  onOpenLogin: () => void
  onLogout: () => void
}

export function Sidebar({
  section,
  user,
  syncStatus,
  topics,
  kanjiDecks,
  selectedTopicId,
  topicGrammarOpen = false,
  progress,
  kanjiProgress,
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
  onGoHome,
  onOpenGrammarPractice,
  onSelectTopicVocab,
  onSelectTopicGrammar,
  onSelectTopicKanji,
  onOpenLogin,
  onLogout,
}: SidebarProps) {
  const totalVocab = topics.reduce(
    (sum, t) => sum + t.lessons.reduce((s, l) => s + l.vocab.length, 0),
    0,
  )
  const masteredVocab = Object.values(progress.mastered).filter(Boolean).length
  const vocabPct = totalVocab > 0 ? Math.round((masteredVocab / totalVocab) * 100) : 0

  const totalKanji = kanjiDecks.reduce((sum, d) => sum + d.items.length, 0)
  const masteredKanji = Object.values(kanjiProgress.mastered).filter(Boolean).length
  const kanjiPct = totalKanji > 0 ? Math.round((masteredKanji / totalKanji) * 100) : 0

  const isHome = section === 'vocab' && !selectedTopicId
  const kanaTopic = topics.find((t) => t.isKanaStudio) ?? null
  const courseTopics = useMemo(() => topics.filter((t) => !t.isKanaStudio), [topics])
  const levelGroups = useMemo(() => groupTopicsByJlptLevel(topics), [topics])
  const [collapsedLevels, setCollapsedLevels] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (!selectedTopicId) return
    const active = topics.find((t) => t.id === selectedTopicId)
    if (!active || active.isKanaStudio) return
    const levelId = resolveJlptLevel(active)
    setCollapsedLevels((prev) => (prev[levelId] ? { ...prev, [levelId]: false } : prev))
  }, [selectedTopicId, topics])

  const toggleLevel = (levelId: string) => {
    setCollapsedLevels((prev) => ({ ...prev, [levelId]: !prev[levelId] }))
  }

  const isKanaActive = Boolean(
    kanaTopic && section === 'vocab' && selectedTopicId === kanaTopic.id,
  )
  const isGrammarStudioActive = section === 'grammar-practice' && !selectedTopicId
  const isKanjiSectionActive = section === 'kanji'
  const defaultKanjiTopicId =
    courseTopics.find((t) => !t.hideKanji)?.id ?? 'minna-no-nihongo-n5'

  const navContent = (isCompact: boolean) => (
    <div className="relative flex flex-col h-full bg-[var(--surface-sidebar)] border-r border-[var(--border-subtle)]">
      {/* Desktop Collapse Toggle */}
      <button
        onClick={onToggleCollapse}
        className="hidden lg:flex items-center justify-center w-6 h-6 rounded-full bg-[var(--surface-card)] border border-[var(--border-default)] shadow-xs text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] transition absolute -right-3 top-4 z-20 cursor-pointer"
        title={isCompact ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'}
        aria-label={isCompact ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'}
      >
        <ChevronLeft
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isCompact ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Brand Header */}
      <div
        className={`h-14 px-4 flex items-center shrink-0 ${
          isCompact ? 'justify-center' : 'justify-between'
        }`}
      >
        <button
          onClick={() => {
            onGoHome()
            onCloseMobile()
          }}
          className="flex items-center gap-2.5 cursor-pointer group min-w-0"
          title="Nihongo Studio"
        >
          <img
            src="/logo.svg"
            alt="Nihongo Studio"
            className="w-7 h-7 rounded-lg object-contain shrink-0 transition group-hover:scale-105"
          />
          {!isCompact && (
            <span className="font-display font-bold text-[15px] text-[var(--ink-primary)] tracking-tight truncate">
              Nihongo Studio
            </span>
          )}
        </button>

        <button
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
          title="Đóng menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto washi-scroll px-2.5 py-2 space-y-5">
        {/* Primary Destinations */}
        <div className="space-y-0.5">
          <button
            onClick={() => {
              onGoHome()
              onCloseMobile()
            }}
            title="Trang chủ"
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] transition cursor-pointer ${
              isCompact ? 'justify-center' : ''
            } ${
              isHome
                ? 'bg-[var(--surface-subtle)] text-[var(--ink-primary)] font-semibold'
                : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]/70 hover:text-[var(--ink-primary)] font-medium'
            }`}
          >
            <Home
              className={`w-4 h-4 shrink-0 ${
                isHome ? 'text-[var(--accent)]' : 'text-[var(--ink-tertiary)]'
              }`}
            />
            {!isCompact && <span className="truncate">Trang chủ</span>}
          </button>

          {kanaTopic && (
            <button
              onClick={() => {
                onSelectTopicVocab(kanaTopic.id)
                onCloseMobile()
              }}
              title="Hiragana & Katakana"
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] transition cursor-pointer ${
                isCompact ? 'justify-center' : ''
              } ${
                isKanaActive
                  ? 'bg-[var(--surface-subtle)] text-[var(--ink-primary)] font-semibold'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]/70 hover:text-[var(--ink-primary)] font-medium'
              }`}
            >
              <Grid3X3
                className={`w-4 h-4 shrink-0 ${
                  isKanaActive ? 'text-[var(--accent)]' : 'text-[var(--ink-tertiary)]'
                }`}
              />
              {!isCompact && <span className="truncate">Hiragana & Katakana</span>}
            </button>
          )}

          <button
            onClick={() => {
              onOpenGrammarPractice(null)
              onCloseMobile()
            }}
            title="Luyện ghép câu"
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] transition cursor-pointer ${
              isCompact ? 'justify-center' : ''
            } ${
              isGrammarStudioActive
                ? 'bg-[var(--surface-subtle)] text-[var(--ink-primary)] font-semibold'
                : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]/70 hover:text-[var(--ink-primary)] font-medium'
            }`}
          >
            <Puzzle
              className={`w-4 h-4 shrink-0 ${
                isGrammarStudioActive ? 'text-[var(--accent)]' : 'text-[var(--ink-tertiary)]'
              }`}
            />
            {!isCompact && <span className="truncate">Luyện ghép câu</span>}
          </button>

          <button
            onClick={() => {
              onSelectTopicKanji(
                selectedTopicId && selectedTopicId !== kanaTopic?.id
                  ? selectedTopicId
                  : defaultKanjiTopicId,
              )
              onCloseMobile()
            }}
            title="Kho Kanji"
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] transition cursor-pointer ${
              isCompact ? 'justify-center' : ''
            } ${
              isKanjiSectionActive
                ? 'bg-[var(--surface-subtle)] text-[var(--ink-primary)] font-semibold'
                : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]/70 hover:text-[var(--ink-primary)] font-medium'
            }`}
          >
            <Languages
              className={`w-4 h-4 shrink-0 ${
                isKanjiSectionActive ? 'text-[var(--accent)]' : 'text-[var(--ink-tertiary)]'
              }`}
            />
            {!isCompact && <span className="truncate">Kho Kanji</span>}
          </button>
        </div>

        {/* Collapsible JLPT Level Groups */}
        <div className="space-y-3">
          {levelGroups.map((group) => {
            const isLevelExpanded = !collapsedLevels[group.meta.id]

            return (
              <div key={group.meta.id} className="space-y-0.5">
                {isCompact ? (
                  <button
                    type="button"
                    onClick={() => toggleLevel(group.meta.id)}
                    aria-expanded={isLevelExpanded}
                    title={`${group.meta.title} (${group.topics.length} giáo trình)`}
                    className="w-full flex items-center justify-center py-1 cursor-pointer"
                  >
                    <span className="text-[10px] font-bold text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] px-1.5 py-0.5 rounded-md bg-[var(--surface-subtle)]">
                      {group.meta.shortLabel}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleLevel(group.meta.id)}
                    aria-expanded={isLevelExpanded}
                    className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-left hover:bg-[var(--surface-subtle)]/60 transition cursor-pointer group"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: group.meta.accentColor }}
                      />
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-tertiary)] group-hover:text-[var(--ink-secondary)] truncate">
                        {group.meta.title}
                      </span>
                      <span className="text-[11px] text-[var(--ink-tertiary)]/80">
                        {group.topics.length}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[var(--ink-tertiary)] shrink-0 transition-transform duration-200 ${
                        isLevelExpanded ? '' : '-rotate-90'
                      }`}
                    />
                  </button>
                )}

                {isLevelExpanded && (
                  <div className="space-y-0.5">
                    {group.topics.map((topic) => {
                      const isTopicSelected = selectedTopicId === topic.id
                      const isTopicGrammarActive =
                        isTopicSelected && section === 'vocab' && topicGrammarOpen
                      const isVocabActive =
                        isTopicSelected && section === 'vocab' && !topicGrammarOpen
                      const isGrammarActive =
                        isTopicSelected && section === 'grammar-practice'
                      const isKanjiActive = isTopicSelected && section === 'kanji'
                      const hasTopicGrammar = Boolean(
                        (topic.grammarSections && topic.grammarSections.length > 0) ||
                          topic.lessons.some((l) => l.grammar.length > 0),
                      )

                      return (
                        <div key={topic.id} className="space-y-0.5">
                          <button
                            onClick={() => {
                              onSelectTopicVocab(topic.id)
                              onCloseMobile()
                            }}
                            title={topic.title}
                            className={`group w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition cursor-pointer ${
                              isCompact ? 'justify-center px-1.5' : ''
                            } ${
                              isTopicSelected
                                ? 'bg-[var(--surface-subtle)] text-[var(--ink-primary)] font-semibold'
                                : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]/70 hover:text-[var(--ink-primary)] font-medium'
                            }`}
                          >
                            <div className="w-5 h-5 flex items-center justify-center shrink-0">
                              <StickerImage
                                sticker={topic.sticker}
                                alt={topic.title}
                                size="xs"
                              />
                            </div>
                            {!isCompact && (
                              <>
                                <span className="text-[13px] truncate flex-1 leading-snug">
                                  {topic.title}
                                </span>
                                <span className="text-[11px] text-[var(--ink-tertiary)] tabular-nums shrink-0">
                                  {topic.lessons.length}
                                </span>
                              </>
                            )}
                          </button>

                          {/* Clean Nested Sub-items */}
                          {!isCompact && isTopicSelected && (
                            <div className="ml-5 pl-3 border-l border-[var(--border-default)] flex flex-col gap-0.5 py-1">
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectTopicVocab(topic.id)
                                  onCloseMobile()
                                }}
                                className={`relative w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-left transition cursor-pointer ${
                                  isVocabActive
                                    ? 'text-[var(--accent)] bg-[var(--accent-soft)] font-semibold'
                                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]/70 font-medium'
                                }`}
                              >
                                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate">Bài học</span>
                              </button>

                              {hasTopicGrammar && onSelectTopicGrammar && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSelectTopicGrammar(topic.id)
                                    onCloseMobile()
                                  }}
                                  className={`relative w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-left transition cursor-pointer ${
                                    isTopicGrammarActive
                                      ? 'text-[var(--accent)] bg-[var(--accent-soft)] font-semibold'
                                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]/70 font-medium'
                                  }`}
                                >
                                  <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                                  <span className="truncate">Tổng hợp Ngữ pháp</span>
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => {
                                  onOpenGrammarPractice(topic.id)
                                  onCloseMobile()
                                }}
                                className={`relative w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-left transition cursor-pointer ${
                                  isGrammarActive
                                    ? 'text-[var(--accent)] bg-[var(--accent-soft)] font-semibold'
                                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]/70 font-medium'
                                }`}
                              >
                                <Puzzle className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate">Luyện ghép câu</span>
                              </button>

                              {!topic.hideKanji && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSelectTopicKanji(topic.id)
                                    onCloseMobile()
                                  }}
                                  className={`relative w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-left transition cursor-pointer ${
                                    isKanjiActive
                                      ? 'text-[var(--accent)] bg-[var(--accent-soft)] font-semibold'
                                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]/70 font-medium'
                                  }`}
                                >
                                  <Languages className="w-3.5 h-3.5 shrink-0" />
                                  <span className="truncate">Kho Kanji</span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Quiet Minimal Footer: Progress & Account */}
      <div className="p-3 border-t border-[var(--border-subtle)] shrink-0 space-y-3">
        {!isCompact && (
          <div className="px-1.5 space-y-2">
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-[var(--ink-tertiary)] font-medium">Từ vựng</span>
                <span className="font-semibold text-[var(--ink-primary)] tabular-nums">
                  {masteredVocab}/{totalVocab}
                </span>
              </div>
              <div className="h-1 rounded-full bg-[var(--surface-subtle)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--accent)] transition-all"
                  style={{ width: `${vocabPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-[var(--ink-tertiary)] font-medium">Kanji</span>
                <span className="font-semibold text-[var(--ink-primary)] tabular-nums">
                  {masteredKanji}/{totalKanji}
                </span>
              </div>
              <div className="h-1 rounded-full bg-[var(--surface-subtle)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--ink-primary)] transition-all"
                  style={{ width: `${kanjiPct}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* User / Login Row */}
        {user ? (
          <div
            className={`flex items-center gap-2.5 px-1.5 py-1 rounded-xl ${
              isCompact ? 'justify-center' : ''
            }`}
          >
            {user.picture ? (
              <img
                src={user.picture}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="w-7 h-7 rounded-full object-cover border border-[var(--border-default)] shrink-0"
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-[var(--ink-primary)] text-[var(--surface-card)] font-semibold text-xs flex items-center justify-center shrink-0">
                {user.name.slice(0, 1).toUpperCase()}
              </div>
            )}

            {!isCompact && (
              <>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-[var(--ink-primary)] truncate">
                    {user.name}
                  </div>
                  <div className="text-[11px] text-[var(--ink-tertiary)] truncate flex items-center gap-1">
                    {!user.isDemo && syncStatus === 'syncing' ? (
                      <span className="inline-flex items-center gap-1">
                        <Loader2 className="w-2.5 h-2.5 animate-spin" />
                        Đang đồng bộ...
                      </span>
                    ) : !user.isDemo && syncStatus === 'synced' ? (
                      <span className="inline-flex items-center gap-1 text-[var(--success)]">
                        <Cloud className="w-2.5 h-2.5" />
                        Đã đồng bộ
                      </span>
                    ) : (
                      <span className="truncate">{user.email}</span>
                    )}
                  </div>
                </div>
                <button
                  onClick={onLogout}
                  className="p-1.5 rounded-lg text-[var(--ink-tertiary)] hover:text-[var(--accent)] hover:bg-[var(--surface-subtle)] transition cursor-pointer shrink-0"
                  title="Đăng xuất"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        ) : (
          <button
            onClick={() => {
              onOpenLogin()
              onCloseMobile()
            }}
            title="Đăng nhập Google"
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] border border-[var(--border-default)] text-xs font-semibold text-[var(--ink-primary)] transition cursor-pointer"
          >
            <GoogleLogo className="w-3.5 h-3.5 shrink-0" />
            {!isCompact && <span className="truncate">Đăng nhập Google</span>}
          </button>
        )}
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="lg:hidden fixed inset-0 z-40 bg-black/35 backdrop-blur-[2px]"
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="w-72 max-w-[85vw] h-full shadow-2xl"
          >
            {navContent(false)}
          </aside>
        </div>
      )}

      {/* Desktop Fixed Left Sidebar */}
      <aside
        className={`hidden lg:block fixed top-0 left-0 h-dvh z-30 transition-all duration-200 ${
          collapsed ? 'w-[68px]' : 'w-60'
        }`}
      >
        {navContent(collapsed)}
      </aside>
      <div
        aria-hidden="true"
        className={`hidden lg:block shrink-0 transition-all duration-200 ${
          collapsed ? 'w-[68px]' : 'w-60'
        }`}
      />
    </>
  )
}
