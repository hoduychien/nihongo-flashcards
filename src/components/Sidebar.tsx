import { useEffect, useState } from 'react'
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Cloud,
  FolderPlus,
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
  onSelectTopicKanji: (topicId: string) => void
  onOpenAddTopic: () => void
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
  progress,
  kanjiProgress,
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
  onGoHome,
  onOpenGrammarPractice,
  onSelectTopicVocab,
  onSelectTopicKanji,
  onOpenAddTopic,
  onOpenLogin,
  onLogout,
}: SidebarProps) {
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    if (selectedTopicId) init[selectedTopicId] = true
    else if (topics[0]) init[topics[0].id] = true
    return init
  })

  // Auto-expand the currently selected topic
  useEffect(() => {
    if (selectedTopicId) {
      setExpandedTopics((prev) => (prev[selectedTopicId] ? prev : { ...prev, [selectedTopicId]: true }))
    }
  }, [selectedTopicId])

  const toggleTopicExpand = (topicId: string) => {
    setExpandedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }))
  }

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

  const navContent = (isCompact: boolean) => (
    <div className="relative flex flex-col h-full bg-[#FFFDF9] border-r border-[#DDD4C3]">
      {/* Subtle Mizuhiki top vermilion-indigo hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#C83E2B] via-[#C83E2B]/70 to-[#1F3A5F] shrink-0" />

      {/* Sleek Edge-Mounted Collapse / Expand Toggle Button (Desktop) */}
      <button
        onClick={onToggleCollapse}
        className="hidden lg:flex items-center justify-center w-7 h-7 rounded-full bg-[#FFFDF9] border border-[#DDD4C3] shadow-[0_2px_8px_rgba(31,28,24,0.08)] text-[#5B554C] hover:text-[#C83E2B] hover:border-[#C83E2B]/60 hover:shadow-[0_4px_12px_rgba(200,62,43,0.16)] hover:scale-105 active:scale-95 transition-all duration-200 absolute -right-3.5 top-[20px] z-20 cursor-pointer"
        title={isCompact ? 'Mở rộng sidebar' : 'Thu gọn sidebar'}
        aria-label={isCompact ? 'Mở rộng sidebar' : 'Thu gọn sidebar'}
      >
        <ChevronLeft
          className={`w-4 h-4 transition-transform duration-200 ${
            isCompact ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Brand Row */}
      <div
        className={`h-16 px-4 flex items-center border-b border-[#EAE2D3] shrink-0 ${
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
            className="w-9 h-9 rounded-lg border border-[#DDD4C3] shadow-[0_2px_6px_rgba(31,28,24,0.06)] shrink-0 group-hover:scale-105 group-hover:border-[#C83E2B]/50 transition object-contain bg-[#FFFDF9]"
          />
          {!isCompact && (
            <div className="text-left truncate">
              <div className="font-mincho font-bold text-[#1F1C18] text-[15px] leading-tight truncate flex items-center gap-1.5">
                <span className="truncate">Nihongo Studio</span>
                <span className="jp-hanko text-[9px] font-bold leading-none px-1 py-0.5 rounded-[2px] shrink-0">
                  和
                </span>
              </div>
              <div className="font-mincho text-[10px] text-[#8A8275] tracking-wider truncate mt-0.5">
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
      <div className="flex-1 overflow-y-auto washi-scroll px-3 py-4 space-y-4">
        {/* Home & Grammar Practice links */}
        <div className="space-y-1">
          <button
            onClick={() => {
              onGoHome()
              onCloseMobile()
            }}
            title="Trang chủ"
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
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

          <button
            onClick={() => {
              onOpenGrammarPractice(null)
              onCloseMobile()
            }}
            title="Bài tập Ngữ pháp (Ghép câu)"
            className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
              isCompact ? 'justify-center' : ''
            } ${
              section === 'grammar-practice'
                ? 'bg-[#C83E2B] text-[#FFFDF9] shadow-xs'
                : 'text-[#5B554C] hover:bg-[#F7F3EA] hover:text-[#1F1C18]'
            }`}
          >
            <span className="flex items-center gap-2.5 truncate">
              <Puzzle className="w-4 h-4 shrink-0" />
              {!isCompact && <span className="truncate">Bài tập Ngữ pháp</span>}
            </span>
            {!isCompact && (
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                  section === 'grammar-practice'
                    ? 'bg-[#FFFDF9]/20 text-white'
                    : 'bg-[#FDF1EE] text-[#C83E2B] border border-[#F2C9C0]'
                }`}
              >
                Ghép câu
              </span>
            )}
          </button>
        </div>

        {/* Topics with Vocab & Kanji Sub-menus */}
        <div className="space-y-1.5">
          {!isCompact && (
            <div className="px-3 mb-1.5 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8A8275]">
                Chủ đề học tập ({topics.length})
              </span>
              <button
                onClick={() => {
                  onOpenAddTopic()
                  onCloseMobile()
                }}
                className="p-1 rounded-lg text-[#5B554C] hover:text-[#C83E2B] hover:bg-[#F7F3EA] transition cursor-pointer"
                title="Thêm chủ đề mới"
              >
                <FolderPlus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {topics.map((topic) => {
            const isTopicSelected = selectedTopicId === topic.id
            const isVocabActive = isTopicSelected && section === 'vocab'
            const isKanjiActive = isTopicSelected && section === 'kanji'
            const isExpanded = Boolean(expandedTopics[topic.id])

            return (
              <div key={topic.id} className="space-y-1">
                {/* Parent Topic Row */}
                <button
                  onClick={() => {
                    if (isCompact || topic.hideKanji) {
                      onSelectTopicVocab(topic.id)
                      onCloseMobile()
                    } else {
                      toggleTopicExpand(topic.id)
                    }
                  }}
                  title={topic.title}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition cursor-pointer ${
                    isCompact ? 'justify-center' : ''
                  } ${
                    topic.hideKanji && isVocabActive
                      ? 'bg-[#C83E2B] text-[#FFFDF9] shadow-2xs border border-[#C83E2B]'
                      : isTopicSelected
                        ? 'bg-[#F7F3EA] text-[#1F1C18] border border-[#DDD4C3]'
                        : 'text-[#3D3831] hover:bg-[#F7F3EA] border border-transparent'
                  }`}
                >
                  <div className="w-7 h-7 rounded-lg bg-[#FFFDF9] border border-[#E5DEC9] flex items-center justify-center p-1 shrink-0">
                    <StickerImage
                      sticker={topic.sticker}
                      alt={topic.title}
                      size="sm"
                      className="w-5 h-5"
                    />
                  </div>
                  {!isCompact && (
                    <>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold truncate">{topic.title}</div>
                        <div
                          className={`text-[10px] truncate ${
                            topic.hideKanji && isVocabActive ? 'text-white/80' : 'text-[#8A8275]'
                          }`}
                        >
                          {topic.isKanaStudio
                            ? '208 chữ • Bảng chữ cái'
                            : topic.hideKanji
                              ? `${topic.lessons.length} bài • Từ vựng`
                              : topic.level}
                        </div>
                      </div>
                      {!topic.hideKanji && (
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-[#8A8275] shrink-0 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      )}
                    </>
                  )}
                </button>

                {/* Sub-menu: Từ vựng & Ngữ pháp | Học Kanji */}
                {!isCompact && !topic.hideKanji && isExpanded && (
                  <div className="ml-5 pl-2.5 border-l border-[#DDD4C3] space-y-1 py-0.5">
                    <button
                      onClick={() => {
                        onSelectTopicVocab(topic.id)
                        onCloseMobile()
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                        isVocabActive
                          ? 'bg-[#C83E2B] text-[#FFFDF9] shadow-2xs'
                          : 'text-[#5B554C] hover:bg-[#F7F3EA] hover:text-[#1F1C18]'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <BookOpen className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Từ vựng & Ngữ pháp</span>
                      </span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded shrink-0 ${
                          isVocabActive ? 'bg-[#FFFDF9]/20 text-white' : 'bg-[#EFE9DC] text-[#5B554C]'
                        }`}
                      >
                        {topic.lessons.length} bài
                      </span>
                    </button>

                    <button
                      onClick={() => {
                        onSelectTopicKanji(topic.id)
                        onCloseMobile()
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                        isKanjiActive
                          ? 'bg-[#1F3A5F] text-[#FFFDF9] shadow-2xs'
                          : 'text-[#5B554C] hover:bg-[#F7F3EA] hover:text-[#1F1C18]'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <Languages className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Học Kanji</span>
                      </span>
                      <span
                        className={`font-mincho text-[10px] px-1.5 py-0.5 rounded shrink-0 ${
                          isKanjiActive ? 'bg-[#FFFDF9]/20 text-white' : 'bg-[#EDF2F8] text-[#1F3A5F]'
                        }`}
                      >
                        漢字
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )
          })}

          {!isCompact && (
            <button
              onClick={() => {
                onOpenAddTopic()
                onCloseMobile()
              }}
              className="w-full mt-2 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#5B554C] hover:text-[#C83E2B] hover:bg-[#F7F3EA] border border-dashed border-[#D8CEBC] transition cursor-pointer"
            >
              <FolderPlus className="w-3.5 h-3.5" />
              Thêm chủ đề mới
            </button>
          )}
        </div>
      </div>

      {/* Progress & Google Account Footer (Fixed at bottom of Sidebar) */}
      <div className="p-3 border-t border-[#EAE2D3] shrink-0 space-y-2.5 bg-[#FCF9F2]">
        {!isCompact && (
          <div className="rounded-2xl bg-[#F7F3EA] border border-[#E5DEC9] p-3 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#1F1C18]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3F6A4A]" />
                Tiến độ học tập
              </span>
              <span className="font-mincho text-[10px] text-[#8A8275]">進捗</span>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-[#5B554C] mb-1">
                <span>Từ vựng</span>
                <span className="font-semibold text-[#3F6A4A]">
                  {masteredVocab}/{totalVocab}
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
              <div className="flex justify-between text-[11px] text-[#5B554C] mb-1">
                <span>Kanji</span>
                <span className="font-semibold text-[#1F3A5F]">
                  {masteredKanji}/{totalKanji}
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
            className={`flex items-center gap-2.5 rounded-xl bg-[#FFFDF9] border border-[#DDD4C3] p-2 ${
              isCompact ? 'justify-center' : ''
            }`}
          >
            {user.picture ? (
              <img
                src={user.picture}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full object-cover border border-[#DDD4C3] shrink-0"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#1F3A5F] text-white font-bold text-xs flex items-center justify-center shrink-0">
                {user.name.slice(0, 1).toUpperCase()}
              </div>
            )}

            {!isCompact && (
              <>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-[#1F1C18] truncate flex items-center gap-1">
                    <span className="truncate">{user.name}</span>
                    {user.isDemo && (
                      <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-[#EDF2F8] text-[#1F3A5F] shrink-0">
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
                  <LogOut className="w-4 h-4" />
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
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#FFFDF9] hover:bg-[#F7F3EA] border border-[#DDD4C3] hover:border-[#1F3A5F]/50 text-xs font-semibold text-[#1F1C18] shadow-[0_1px_2px_rgba(31,28,24,0.04)] transition cursor-pointer"
          >
            <GoogleLogo className="w-4 h-4 shrink-0" />
            {!isCompact && <span className="truncate">Đăng nhập với Google</span>}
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
          collapsed ? 'w-[76px]' : 'w-64'
        }`}
      >
        {navContent(collapsed)}
      </aside>
      {/* Spacer matching fixed sidebar width */}
      <div
        aria-hidden="true"
        className={`hidden lg:block shrink-0 transition-all duration-200 ${
          collapsed ? 'w-[76px]' : 'w-64'
        }`}
      />
    </>
  )
}
