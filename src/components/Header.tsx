import {
  ChevronRight,
  Cloud,
  Home,
  Image,
  ImageOff,
  Loader2,
  Menu,
  Type,
  Volume2,
} from 'lucide-react'
import type { GoogleUser } from '../types/auth'
import type { Lesson, Topic } from '../types/vocab'
import type { DisplaySettings } from '../utils/storage'
import type { JapaneseVoiceId } from '../utils/speech'
import type { AppSection, CloudSyncStatus } from './Sidebar'
import { GoogleLogo } from './GoogleAuthModal'

interface HeaderProps {
  section: AppSection
  activeTopic: Topic | null
  activeLesson: Lesson | null
  user: GoogleUser | null
  syncStatus: CloudSyncStatus
  displaySettings: DisplaySettings
  voice: JapaneseVoiceId
  onOpenMobile: () => void
  onGoHome: () => void
  onBackToTopic: () => void
  onToggleVoice: () => void
  onToggleIllustration: () => void
  onToggleRomaji: () => void
  onOpenLogin: () => void
}

export function Header({
  section,
  activeTopic,
  activeLesson,
  user,
  syncStatus,
  displaySettings,
  voice,
  onOpenMobile,
  onGoHome,
  onBackToTopic,
  onToggleVoice,
  onToggleIllustration,
  onToggleRomaji,
  onOpenLogin,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur-md border-b border-[#E7E2D8] shrink-0">
      <div className="h-full max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        {/* Left: Mobile Menu Button + Breadcrumb */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onOpenMobile}
            className="lg:hidden p-2 -ml-1 rounded-xl text-[#475569] hover:text-[#1E293B] hover:bg-[#FAF8F5] transition cursor-pointer shrink-0"
            title="Mở menu điều hướng"
            aria-label="Mở menu điều hướng"
          >
            <Menu className="w-5 h-5" />
          </button>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-sm min-w-0 overflow-hidden"
          >
            <button
              type="button"
              onClick={onGoHome}
              className={`inline-flex items-center gap-1.5 font-semibold transition cursor-pointer shrink-0 ${
                !activeTopic && section === 'vocab'
                  ? 'text-[#1E293B]'
                  : 'text-[#64748B] hover:text-[#D94F3D]'
              }`}
            >
              <Home className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Trang chủ</span>
            </button>

            {section === 'grammar-practice' ? (
              <>
                <ChevronRight className="w-4 h-4 text-[#CBD5E1] shrink-0" />
                {activeTopic ? (
                  <>
                    <button
                      type="button"
                      onClick={onBackToTopic}
                      className="text-[#64748B] font-medium hover:text-[#D94F3D] truncate max-w-[140px] sm:max-w-[200px] transition cursor-pointer"
                    >
                      {activeTopic.title}
                    </button>
                    <ChevronRight className="w-4 h-4 text-[#CBD5E1] shrink-0" />
                  </>
                ) : null}
                <span className="font-bold text-[#D94F3D] truncate">Bài tập Ngữ pháp</span>
              </>
            ) : section === 'kanji' ? (
              <>
                <ChevronRight className="w-4 h-4 text-[#CBD5E1] shrink-0" />
                {activeTopic ? (
                  <>
                    <span className="text-[#64748B] font-medium truncate max-w-[140px] sm:max-w-[200px]">
                      {activeTopic.title}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#CBD5E1] shrink-0" />
                  </>
                ) : null}
                <span className="font-bold text-[#2B3A67] truncate">Học Kanji</span>
              </>
            ) : activeTopic ? (
              <>
                <ChevronRight className="w-4 h-4 text-[#CBD5E1] shrink-0" />
                <button
                  type="button"
                  onClick={onBackToTopic}
                  className={`truncate max-w-[140px] sm:max-w-[220px] transition cursor-pointer ${
                    activeLesson
                      ? 'text-[#64748B] font-medium hover:text-[#D94F3D]'
                      : 'text-[#1E293B] font-bold'
                  }`}
                >
                  {activeTopic.title}
                </button>
                {activeLesson && (
                  <>
                    <ChevronRight className="w-4 h-4 text-[#CBD5E1] shrink-0" />
                    <span className="font-bold text-[#D94F3D] truncate max-w-[140px] sm:max-w-[220px]">
                      {activeLesson.title}
                    </span>
                  </>
                )}
              </>
            ) : null}
          </nav>
        </div>

        {/* Right: Quick Global Controls + User Status */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Native Japanese Voice Switcher */}
          <button
            type="button"
            onClick={onToggleVoice}
            title="Đổi giọng đọc bản xứ Nhật (Nanami Nữ / Keita Nam)"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border bg-[#FFF7ED] border-[#FED7AA] text-[#9A3412] hover:bg-[#FFEDD5] transition cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden md:inline">
              {voice === 'nanami' ? 'Nanami (Nữ)' : 'Keita (Nam)'}
            </span>
            <span className="md:hidden">
              {voice === 'nanami' ? 'Nữ' : 'Nam'}
            </span>
          </button>

          {/* Illustration Toggle */}
          <button
            type="button"
            onClick={onToggleIllustration}
            aria-pressed={displaySettings.showIllustration}
            title={
              displaySettings.showIllustration
                ? 'Đang bật hình minh họa — Nhấn để tắt'
                : 'Đang tắt hình minh họa — Nhấn để bật'
            }
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              displaySettings.showIllustration
                ? 'bg-[#EEF2FF] border-[#C7D2FE] text-[#3730A3]'
                : 'bg-[#FAF8F5] border-[#E2DCD0] text-[#94A3B8] hover:text-[#475569]'
            }`}
          >
            {displaySettings.showIllustration ? (
              <Image className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <ImageOff className="w-3.5 h-3.5 shrink-0" />
            )}
            <span className="hidden xl:inline">Hình</span>
          </button>

          {/* Romaji Toggle */}
          <button
            type="button"
            onClick={onToggleRomaji}
            aria-pressed={displaySettings.showRomaji}
            title={
              displaySettings.showRomaji
                ? 'Đang bật Romaji — Nhấn để tắt'
                : 'Đang tắt Romaji — Nhấn để bật'
            }
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              displaySettings.showRomaji
                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                : 'bg-[#FAF8F5] border-[#E2DCD0] text-[#94A3B8] hover:text-[#475569]'
            }`}
          >
            <Type className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden xl:inline">Romaji</span>
          </button>

          {/* Account / Sync Badge */}
          <div className="hidden sm:flex items-center pl-1.5 ml-0.5 border-l border-[#EFECE6]">
            {user ? (
              <div
                className="inline-flex items-center gap-2 px-2 py-1 rounded-xl bg-[#FAF8F5] border border-[#E7E2D8]"
                title={user.email}
              >
                {user.picture ? (
                  <img
                    src={user.picture}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover border border-[#E2DCD0]"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-[#2B3A67] text-white font-bold text-[10px] flex items-center justify-center">
                    {user.name.slice(0, 1).toUpperCase()}
                  </div>
                )}
                {!user.isDemo && syncStatus === 'syncing' ? (
                  <Loader2 className="w-3.5 h-3.5 text-[#2B3A67] animate-spin" />
                ) : !user.isDemo && syncStatus === 'synced' ? (
                  <Cloud className="w-3.5 h-3.5 text-[#059669]" />
                ) : null}
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#FAF8F5] border border-[#E2DCD0] text-xs font-semibold text-[#1E293B] transition cursor-pointer"
                title="Đăng nhập với Google để đồng bộ tiến độ"
              >
                <GoogleLogo className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden md:inline">Đăng nhập</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
