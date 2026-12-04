import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  Cloud,
  FolderPlus,
  Languages,
  Loader2,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import type { GoogleUser } from '../types/auth'
import type { KanjiDeck, KanjiProgress } from '../types/kanji'
import type { LearningProgress, Topic } from '../types/vocab'
import { GoogleLogo } from './GoogleAuthModal'
import { StickerImage } from './StickerImage'

export type AppSection = 'vocab' | 'kanji'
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
  onOpenMobile: () => void
  onGoHome: () => void
  onSelectSection: (section: AppSection) => void
  onSelectTopic: (topicId: string) => void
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
  onOpenMobile,
  onGoHome,
  onSelectSection,
  onSelectTopic,
  onOpenAddTopic,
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

  const navContent = (isCompact: boolean) => (
    <div className="relative flex flex-col h-full bg-white border-r border-[#E7E2D8]">
      {/* Sleek Edge-Mounted Collapse / Expand Toggle Button (Desktop) */}
      <button
        onClick={onToggleCollapse}
        className="hidden lg:flex items-center justify-center w-7 h-7 rounded-full bg-white border border-[#E2DCD0] shadow-[0_2px_8px_rgba(30,41,59,0.08)] text-[#64748B] hover:text-[#D94F3D] hover:border-[#D94F3D]/60 hover:shadow-[0_4px_12px_rgba(217,79,61,0.16)] hover:scale-105 active:scale-95 transition-all duration-200 absolute -right-3.5 top-[18px] z-20 cursor-pointer"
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
        className={`h-16 px-4 flex items-center border-b border-[#F1EDE6] shrink-0 ${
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
          {/* Crisp Japanese Flag (Hinomaru) SVG Logo */}
          <div className="w-9 h-9 rounded-xl bg-white border border-[#E5DFD5] shadow-[0_2px_6px_rgba(30,41,59,0.06)] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#D94F3D]/40 transition">
            <svg
              viewBox="0 0 36 26"
              className="w-6 h-[18px] rounded-[3px] shadow-[0_0_0_0.5px_rgba(30,41,59,0.12)]"
              aria-label="Japan Flag"
            >
              <rect width="36" height="26" rx="2.5" fill="#FFFFFF" />
              <circle cx="18" cy="13" r="6.8" fill="#BC002D" />
            </svg>
          </div>
          {!isCompact && (
            <div className="text-left truncate">
              <div className="font-bold text-[#1E293B] text-base leading-tight truncate">
                Nihongo Studio
              </div>
              <div className="text-[11px] text-[#64748B] font-medium truncate">
                日本語学習
              </div>
            </div>
          )}
        </button>

        <button
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg text-[#64748B] hover:bg-[#FAF8F5] cursor-pointer"
          title="Đóng menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div className="space-y-1">
          {!isCompact && (
            <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-[#94A3B8]">
              Học tập
            </div>
          )}

          <button
            onClick={() => {
              onSelectSection('vocab')
              onCloseMobile()
            }}
            title="Từ vựng & Ngữ pháp"
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
              isCompact ? 'justify-center' : ''
            } ${
              section === 'vocab' && !selectedTopicId
                ? 'bg-[#D94F3D] text-white shadow-xs'
                : section === 'vocab'
                  ? 'bg-[#FAF3E8] text-[#B45309]'
                  : 'text-[#475569] hover:bg-[#FAF8F5] hover:text-[#1E293B]'
            }`}
          >
            <BookOpen className="w-4.5 h-4.5 shrink-0" />
            {!isCompact && <span className="truncate">Từ vựng & Ngữ pháp</span>}
          </button>

          <button
            onClick={() => {
              onSelectSection('kanji')
              onCloseMobile()
            }}
            title="Học Kanji"
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
              isCompact ? 'justify-center' : ''
            } ${
              section === 'kanji'
                ? 'bg-[#2B3A67] text-white shadow-xs'
                : 'text-[#475569] hover:bg-[#FAF8F5] hover:text-[#1E293B]'
            }`}
          >
            <Languages className="w-4.5 h-4.5 shrink-0" />
            {!isCompact && (
              <span className="flex items-center justify-between flex-1 truncate">
                <span>Học Kanji</span>
                <span className="font-jp text-xs opacity-80">漢字</span>
              </span>
            )}
          </button>
        </div>

        {/* Topics Quick Access */}
        <div className="space-y-1">
          {!isCompact && (
            <div className="px-3 mb-2 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8]">
                Chủ đề ({topics.length})
              </span>
              <button
                onClick={() => {
                  onOpenAddTopic()
                  onCloseMobile()
                }}
                className="p-1 rounded-lg text-[#64748B] hover:text-[#D94F3D] hover:bg-[#FAF8F5] transition cursor-pointer"
                title="Thêm chủ đề mới"
              >
                <FolderPlus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {topics.map((topic) => {
            const isActive = section === 'vocab' && selectedTopicId === topic.id
            return (
              <button
                key={topic.id}
                onClick={() => {
                  onSelectTopic(topic.id)
                  onCloseMobile()
                }}
                title={topic.title}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition cursor-pointer ${
                  isCompact ? 'justify-center' : ''
                } ${
                  isActive
                    ? 'bg-[#FFF5F3] text-[#D94F3D] border border-[#F5CFC9]'
                    : 'text-[#475569] hover:bg-[#FAF8F5] hover:text-[#1E293B] border border-transparent'
                }`}
              >
                <div className="w-7 h-7 rounded-lg bg-[#FAF8F5] border border-[#EDE8DF] flex items-center justify-center p-1 shrink-0">
                  <StickerImage
                    sticker={topic.sticker}
                    alt={topic.title}
                    size="sm"
                    className="w-5 h-5"
                  />
                </div>
                {!isCompact && (
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold truncate">{topic.title}</div>
                    <div className="text-[10px] text-[#94A3B8] truncate">
                      {topic.lessons.length} bài • {topic.level}
                    </div>
                  </div>
                )}
              </button>
            )
          })}

          {!isCompact && (
            <button
              onClick={() => {
                onOpenAddTopic()
                onCloseMobile()
              }}
              className="w-full mt-1 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#64748B] hover:text-[#D94F3D] hover:bg-[#FAF8F5] border border-dashed border-[#E2DCD0] transition cursor-pointer"
            >
              <FolderPlus className="w-3.5 h-3.5" />
              Thêm chủ đề mới
            </button>
          )}
        </div>
      </div>

      {/* Progress & Google Account Footer */}
      <div className="p-3 border-t border-[#F1EDE6] shrink-0 space-y-2.5">
        {!isCompact && (
          <div className="rounded-2xl bg-[#FAF8F5] border border-[#EDE8DF] p-3 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E293B]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
              Tiến độ học tập
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-[#64748B] mb-1">
                <span>Từ vựng</span>
                <span className="font-semibold text-[#065F46]">
                  {masteredVocab}/{totalVocab}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-[#EAE5DC] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#10B981] transition-all"
                  style={{ width: `${vocabPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-[#64748B] mb-1">
                <span>Kanji</span>
                <span className="font-semibold text-[#2B3A67]">
                  {masteredKanji}/{totalKanji}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-[#EAE5DC] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#2B3A67] transition-all"
                  style={{ width: `${kanjiPct}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Google Login / User Profile */}
        {user ? (
          <div
            className={`flex items-center gap-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E2D8] p-2 ${
              isCompact ? 'justify-center' : ''
            }`}
          >
            {user.picture ? (
              <img
                src={user.picture}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full object-cover border border-[#E2DCD0] shrink-0"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#2B3A67] text-white font-bold text-xs flex items-center justify-center shrink-0">
                {user.name.slice(0, 1).toUpperCase()}
              </div>
            )}

            {!isCompact && (
              <>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-[#1E293B] truncate flex items-center gap-1">
                    <span className="truncate">{user.name}</span>
                    {user.isDemo && (
                      <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-[#EEF2FF] text-[#3730A3] shrink-0">
                        Demo
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] text-[#64748B] truncate flex items-center gap-1">
                    {!user.isDemo && syncStatus === 'syncing' ? (
                      <span className="inline-flex items-center gap-1 text-[#2B3A67]">
                        <Loader2 className="w-2.5 h-2.5 animate-spin" />
                        Đang đồng bộ...
                      </span>
                    ) : !user.isDemo && syncStatus === 'synced' ? (
                      <span className="inline-flex items-center gap-1 text-[#059669]">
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
                  className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#DC2626] hover:bg-white transition cursor-pointer shrink-0"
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
            className={`w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white hover:bg-[#FAF8F5] border border-[#E2DCD0] hover:border-[#2B3A67]/50 text-xs font-semibold text-[#1E293B] shadow-[0_1px_2px_rgba(30,41,59,0.04)] transition cursor-pointer`}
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
      {/* Mobile floating menu trigger (no top header bar) */}
      <button
        onClick={onOpenMobile}
        className="lg:hidden fixed top-4 left-4 z-30 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-sm border border-[#E7E2D8] shadow-md flex items-center justify-center text-[#1E293B] cursor-pointer"
        title="Mở menu điều hướng"
      >
        <Menu className="w-5 h-5" />
      </button>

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

      {/* Desktop Sticky Left Sidebar */}
      <aside
        className={`hidden lg:block sticky top-0 h-screen shrink-0 transition-all duration-200 ${
          collapsed ? 'w-[76px]' : 'w-64'
        }`}
      >
        {navContent(collapsed)}
      </aside>
    </>
  )
}
