import { useEffect, useMemo, useState } from 'react'
import {
  BookOpen,
  CheckCircle2,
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
  const defaultKanjiTopicId =
    courseTopics.find((t) => !t.hideKanji)?.id ?? 'minna-no-nihongo-n5'

  const navContent = (isCompact: boolean) => (
    <div className="relative flex flex-col h-full bg-[#FFFDF9] border-r border-[#DDD4C3]">
      {/* Subtle Mizuhiki top vermilion-indigo hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#C83E2B] via-[#C83E2B]/70 to-[#1F3A5F] shrink-0" />

      {/* Edge-Mounted Collapse / Expand Toggle Button (Desktop) */}
      <button
        onClick={onToggleCollapse}
        className="hidden lg:flex items-center justify-center w-7 h-7 rounded-full bg-[#FFFDF9] border border-[#DDD4C3] shadow-[0_2px_8px_rgba(31,28,24,0.08)] text-[#5B554C] hover:text-[#C83E2B] hover:border-[#C83E2B]/60 hover:scale-105 active:scale-95 transition-all duration-200 absolute -right-3.5 top-[15px] z-20 cursor-pointer"
        title={isCompact ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'}
        aria-label={isCompact ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'}
      >
        <ChevronLeft
          className={`w-4 h-4 transition-transform duration-200 ${
            isCompact ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Brand Row (matches 56px header height) */}
      <div
        className={`h-[56px] px-4 flex items-center border-b border-[#EAE2D3] shrink-0 ${
          isCompact ? 'justify-center' : 'justify-between'
        }`}
      >
        <button
          onClick={() => {
            onGoHome()
            onCloseMobile()
          }}
          className="flex items-center gap-2.5 cursor-pointer group min-w-0"
          title="Nihongo Studio — 日本語の学び舎"
        >
          <img
            src="/logo.svg"
            alt="Nihongo Studio"
            className="w-8 h-8 rounded-lg border border-[#DDD4C3] shadow-[0_1px_4px_rgba(31,28,24,0.06)] shrink-0 group-hover:scale-105 group-hover:border-[#C83E2B]/50 transition object-contain bg-[#FFFDF9]"
          />
          {!isCompact && (
            <div className="text-left truncate">
              <div className="font-display font-bold text-[#1F1C18] text-[15px] leading-tight truncate flex items-center gap-1.5">
                <span className="truncate">Nihongo Studio</span>
                <span className="jp-hanko text-[9px] font-bold leading-none px-1 py-0.5 rounded-[2px] shrink-0">
                  和
                </span>
              </div>
              <div className="font-mincho text-[10px] text-[#8A8275] tracking-wider truncate">
                日本語の学び舎
              </div>
            </div>
          )}
        </button>

        <button
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg text-[#5B554C] hover:bg-[#F7F3EA] cursor-pointer"
          title="Đóng menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto washi-scroll px-3 py-3.5 space-y-4">
        {/* Core 4 Top-Level Destinations (Always 1-click) */}
        <div className="space-y-1">
          <button
            onClick={() => {
              onGoHome()
              onCloseMobile()
            }}
            title="Trang chủ"
            className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-[12.5px] font-semibold transition cursor-pointer ${
              isCompact ? 'justify-center' : ''
            } ${
              isHome
                ? 'bg-[#1F1C18] text-[#FFFDF9] shadow-xs'
                : 'text-[#5B554C] hover:bg-[#F7F3EA] hover:text-[#1F1C18]'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            {!isCompact && <span className="truncate">Trang chủ</span>}
          </button>

          {kanaTopic && (
            <button
              onClick={() => {
                onSelectTopicVocab(kanaTopic.id)
                onCloseMobile()
              }}
              title="Hiragana & Katakana — 208 ký tự bảng chữ cái"
              className={`w-full flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-xl text-[12.5px] font-semibold transition cursor-pointer ${
                isCompact ? 'justify-center' : ''
              } ${
                isKanaActive
                  ? 'bg-[#C83E2B] text-[#FFFDF9] shadow-xs'
                  : 'text-[#5B554C] hover:bg-[#F7F3EA] hover:text-[#1F1C18]'
              }`}
            >
              <span className="flex items-center gap-2 min-w-0">
                <Grid3X3 className="w-4 h-4 shrink-0" />
                {!isCompact && <span className="truncate">Hiragana & Katakana</span>}
              </span>
              {!isCompact && (
                <span
                  className={`font-mincho text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                    isKanaActive
                      ? 'bg-white/20 text-white'
                      : 'bg-[#FBF4E4] text-[#8E5D12] border border-[#E9D5A3]'
                  }`}
                >
                  あア
                </span>
              )}
            </button>
          )}

          <button
            onClick={() => {
              onOpenGrammarPractice(null)
              onCloseMobile()
            }}
            title="Bài tập Ngữ pháp (Ghép câu)"
            className={`w-full flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-xl text-[12.5px] font-semibold transition cursor-pointer ${
              isCompact ? 'justify-center' : ''
            } ${
              section === 'grammar-practice' && !selectedTopicId
                ? 'bg-[#C83E2B] text-[#FFFDF9] shadow-xs'
                : 'text-[#5B554C] hover:bg-[#F7F3EA] hover:text-[#1F1C18]'
            }`}
          >
            <span className="flex items-center gap-2 min-w-0">
              <Puzzle className="w-4 h-4 shrink-0" />
              {!isCompact && <span className="truncate">Luyện ghép câu</span>}
            </span>
            {!isCompact && (
              <span
                className={`font-mincho text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                  section === 'grammar-practice' && !selectedTopicId
                    ? 'bg-white/20 text-white'
                    : 'bg-[#FDF1EE] text-[#C83E2B] border border-[#F2C9C0]'
                }`}
              >
                文法
              </span>
            )}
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
            className={`w-full flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-xl text-[12.5px] font-semibold transition cursor-pointer ${
              isCompact ? 'justify-center' : ''
            } ${
              section === 'kanji'
                ? 'bg-[#1F3A5F] text-[#FFFDF9] shadow-xs'
                : 'text-[#5B554C] hover:bg-[#F7F3EA] hover:text-[#1F1C18]'
            }`}
          >
            <span className="flex items-center gap-2 min-w-0">
              <Languages className="w-4 h-4 shrink-0" />
              {!isCompact && <span className="truncate">Kho Kanji</span>}
            </span>
            {!isCompact && (
              <span
                className={`font-mincho text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                  section === 'kanji'
                    ? 'bg-white/20 text-white'
                    : 'bg-[#EDF2F8] text-[#1F3A5F] border border-[#C8D6E8]'
                }`}
              >
                漢字
              </span>
            )}
          </button>
        </div>

        {/* JLPT Level Groups (Collapsible parent folders scaling from N5 -> N4 -> N3...) */}
        <div className="space-y-2">
          {!isCompact && (
            <div className="px-2.5 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8A8275]">
                Giáo trình JLPT
              </span>
              <span className="text-[10px] font-medium text-[#8A8275]">
                {courseTopics.length} bộ
              </span>
            </div>
          )}

          {levelGroups.map((group) => {
            const isLevelExpanded = !collapsedLevels[group.meta.id]
            const hasActiveTopic = group.topics.some((t) => t.id === selectedTopicId)

            return (
              <div key={group.meta.id} className="space-y-1">
                {isCompact ? (
                  <button
                    type="button"
                    onClick={() => toggleLevel(group.meta.id)}
                    aria-expanded={isLevelExpanded}
                    title={`${group.meta.title} — ${group.topics.length} giáo trình (${
                      isLevelExpanded ? 'Thu gọn' : 'Mở rộng'
                    })`}
                    className="w-full flex items-center justify-center py-1 cursor-pointer group"
                  >
                    <span
                      className="font-display text-[9px] font-bold tracking-wider px-2 py-0.5 rounded text-white shadow-2xs group-hover:opacity-90 transition"
                      style={{ backgroundColor: group.meta.accentColor }}
                    >
                      {group.meta.shortLabel}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleLevel(group.meta.id)}
                    aria-expanded={isLevelExpanded}
                    title={`${group.meta.title} — ${group.meta.subtitle}`}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left transition cursor-pointer border ${
                      hasActiveTopic && !isLevelExpanded
                        ? 'bg-[#F7F3EA] border-[#DDD4C3] text-[#1F1C18]'
                        : 'bg-[#FAF6EE] hover:bg-[#F7F3EA] border-[#EAE2D3] text-[#1F1C18]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="font-display text-[10px] font-bold tracking-wider px-1.5 py-0.5 rounded text-white shrink-0"
                        style={{ backgroundColor: group.meta.accentColor }}
                      >
                        {group.meta.shortLabel}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#1F1C18] truncate leading-tight flex items-center gap-1.5">
                          <span className="truncate">{group.meta.title}</span>
                          <span className="font-mincho text-[9px] font-normal text-[#8A8275] shrink-0">
                            {group.meta.jpLabel}
                          </span>
                        </div>
                        <div className="text-[10px] text-[#8A8275] truncate">
                          {group.topics.length} giáo trình • {group.totalLessons} bài
                        </div>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[#8A8275] shrink-0 transition-transform duration-200 ${
                        isLevelExpanded ? '' : '-rotate-90'
                      }`}
                    />
                  </button>
                )}

                {isLevelExpanded && (
                  <div
                    className={
                      isCompact
                        ? 'space-y-1'
                        : 'ml-2 pl-2 border-l border-[#EAE2D3] space-y-1 pt-0.5'
                    }
                  >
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
                      const topicVocabCount = topic.lessons.reduce(
                        (sum, l) => sum + l.vocab.length,
                        0,
                      )

                      return (
                        <div key={topic.id} className="space-y-0.5">
                          {/* Direct 1-click topic button */}
                          <button
                            onClick={() => {
                              onSelectTopicVocab(topic.id)
                              onCloseMobile()
                            }}
                            title={`${group.meta.shortLabel} · ${topic.title}`}
                            className={`group w-full flex items-center gap-2 px-2 py-1.5 rounded-xl text-left transition cursor-pointer ${
                              isCompact ? 'justify-center px-1.5' : ''
                            } ${
                              isTopicSelected
                                ? 'bg-[#F7F3EA] text-[#1F1C18] border border-[#DDD4C3]'
                                : 'text-[#3D3831] hover:bg-[#F7F3EA] border border-transparent'
                            }`}
                          >
                            <div className="w-7 h-7 rounded-full bg-[#F3ECE0]/75 flex items-center justify-center shrink-0">
                              <StickerImage
                                sticker={topic.sticker}
                                alt={topic.title}
                                size="xs"
                              />
                            </div>
                            {!isCompact && (
                              <>
                                <div className="min-w-0 flex-1">
                                  <div className="text-xs font-bold truncate leading-snug">
                                    {topic.title}
                                  </div>
                                  <div className="text-[10px] text-[#8A8275] truncate">
                                    {topic.lessons.length} bài •{' '}
                                    {topicVocabCount.toLocaleString('vi-VN')} từ
                                  </div>
                                </div>
                                {isTopicSelected && (
                                  <ChevronDown className="w-3.5 h-3.5 text-[#8A8275] shrink-0" />
                                )}
                              </>
                            )}
                          </button>

                          {/* Vertical Nested Tree Menu (Notion / Linear style) */}
                          {!isCompact && isTopicSelected && (
                            <div className="ml-4 pl-2 border-l border-[#E2D9C8] flex flex-col gap-0.5 py-1">
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectTopicVocab(topic.id)
                                  onCloseMobile()
                                }}
                                className={`relative w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-left transition cursor-pointer ${
                                  isVocabActive
                                    ? 'bg-[#FDF1EE] text-[#C83E2B] font-semibold'
                                    : 'text-[#5B554C] hover:text-[#1F1C18] hover:bg-[#F7F3EA] font-medium'
                                }`}
                              >
                                {isVocabActive && (
                                  <span className="absolute -left-[9px] top-1.5 bottom-1.5 w-[2px] rounded-full bg-[#C83E2B]" />
                                )}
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
                                      ? 'bg-[#EDF2F8] text-[#1F3A5F] font-semibold'
                                      : 'text-[#5B554C] hover:text-[#1F1C18] hover:bg-[#F7F3EA] font-medium'
                                  }`}
                                >
                                  {isTopicGrammarActive && (
                                    <span className="absolute -left-[9px] top-1.5 bottom-1.5 w-[2px] rounded-full bg-[#1F3A5F]" />
                                  )}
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
                                    ? 'bg-[#FDF1EE] text-[#C83E2B] font-semibold'
                                    : 'text-[#5B554C] hover:text-[#1F1C18] hover:bg-[#F7F3EA] font-medium'
                                }`}
                              >
                                {isGrammarActive && (
                                  <span className="absolute -left-[9px] top-1.5 bottom-1.5 w-[2px] rounded-full bg-[#C83E2B]" />
                                )}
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
                                      ? 'bg-[#EDF2F8] text-[#1F3A5F] font-semibold'
                                      : 'text-[#5B554C] hover:text-[#1F1C18] hover:bg-[#F7F3EA] font-medium'
                                  }`}
                                >
                                  {isKanjiActive && (
                                    <span className="absolute -left-[9px] top-1.5 bottom-1.5 w-[2px] rounded-full bg-[#1F3A5F]" />
                                  )}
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

      {/* Progress & Google Account Footer */}
      <div className="p-3 border-t border-[#EAE2D3] shrink-0 space-y-2 bg-[#FCF9F2]">
        {!isCompact && (
          <div className="rounded-xl bg-[#F7F3EA] border border-[#E5DEC9] p-2.5 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#1F1C18]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3F6A4A]" />
                Tiến độ học tập
              </span>
              <span className="font-mincho text-[10px] text-[#8A8275]">進捗</span>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-[#5B554C] mb-0.5">
                <span>Từ vựng</span>
                <span className="font-semibold text-[#3F6A4A]">
                  {masteredVocab}/{totalVocab} ({vocabPct}%)
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-[#E5DEC9] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#4A7C59] transition-all"
                  style={{ width: `${vocabPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-[#5B554C] mb-0.5">
                <span>Kanji</span>
                <span className="font-semibold text-[#1F3A5F]">
                  {masteredKanji}/{totalKanji} ({kanjiPct}%)
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-[#E5DEC9] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#1F3A5F] transition-all"
                  style={{ width: `${kanjiPct}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Google Login / User Profile */}
        {user ? (
          <div
            className={`flex items-center gap-2 rounded-xl bg-[#FFFDF9] border border-[#DDD4C3] p-1.5 ${
              isCompact ? 'justify-center' : ''
            }`}
          >
            {user.picture ? (
              <img
                src={user.picture}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="w-7 h-7 rounded-full object-cover border border-[#DDD4C3] shrink-0"
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-[#1F3A5F] text-white font-bold text-xs flex items-center justify-center shrink-0">
                {user.name.slice(0, 1).toUpperCase()}
              </div>
            )}

            {!isCompact && (
              <>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-[#1F1C18] truncate flex items-center gap-1">
                    <span className="truncate">{user.name}</span>
                    {user.isDemo && (
                      <span className="text-[9px] font-semibold px-1 py-0.5 rounded bg-[#EDF2F8] text-[#1F3A5F] shrink-0">
                        Demo
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] text-[#5B554C] truncate flex items-center gap-1">
                    {!user.isDemo && syncStatus === 'syncing' ? (
                      <span className="inline-flex items-center gap-1 text-[#1F3A5F]">
                        <Loader2 className="w-2.5 h-2.5 animate-spin" />
                        Đang đồng bộ...
                      </span>
                    ) : !user.isDemo && syncStatus === 'synced' ? (
                      <span className="inline-flex items-center gap-1 text-[#3F6A4A]">
                        <Cloud className="w-2.5 h-2.5" />
                        Đã đồng bộ Cloud
                      </span>
                    ) : (
                      <span className="truncate">{user.email}</span>
                    )}
                  </div>
                </div>
                <button
                  onClick={onLogout}
                  className="p-1.5 rounded-lg text-[#8A8275] hover:text-[#C83E2B] hover:bg-[#F7F3EA] transition cursor-pointer shrink-0"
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
            title="Đăng nhập với Google"
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#FFFDF9] hover:bg-[#F7F3EA] border border-[#DDD4C3] hover:border-[#1F3A5F]/50 text-xs font-semibold text-[#1F1C18] transition cursor-pointer"
          >
            <GoogleLogo className="w-4 h-4 shrink-0" />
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
          className="lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px]"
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
          collapsed ? 'w-[72px]' : 'w-60'
        }`}
      >
        {navContent(collapsed)}
      </aside>
      {/* Spacer matching fixed sidebar width */}
      <div
        aria-hidden="true"
        className={`hidden lg:block shrink-0 transition-all duration-200 ${
          collapsed ? 'w-[72px]' : 'w-60'
        }`}
      />
    </>
  )
}
