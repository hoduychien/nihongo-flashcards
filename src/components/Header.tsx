import {
  ChevronRight,
  Home,
  Image,
  ImageOff,
  Menu,
  Moon,
  Settings,
  Sun,
  Type,
  Volume2,
} from 'lucide-react'
import type { Lesson, Topic } from '../types/vocab'
import { DEFAULT_FONT_SCALE, type DisplaySettings, type ThemeMode } from '../utils/storage'
import type { JapaneseVoiceId } from '../utils/speech'
import type { AppSection } from './Sidebar'

interface HeaderProps {
  section: AppSection
  activeTopic: Topic | null
  activeLesson: Lesson | null
  displaySettings: DisplaySettings
  voice: JapaneseVoiceId
  theme: ThemeMode
  settingsOpen: boolean
  onOpenMobile: () => void
  onGoHome: () => void
  onBackToTopic: () => void
  onToggleVoice: () => void
  onToggleIllustration: () => void
  onToggleRomaji: () => void
  onToggleTheme: () => void
  onOpenSettings: () => void
}

export function Header({
  section,
  activeTopic,
  activeLesson,
  displaySettings,
  voice,
  theme,
  settingsOpen,
  onOpenMobile,
  onGoHome,
  onBackToTopic,
  onToggleVoice,
  onToggleIllustration,
  onToggleRomaji,
  onToggleTheme,
  onOpenSettings,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 bg-[#FFFDF9]/92 backdrop-blur-md border-b border-[#DDD4C3] shrink-0">
      {/* Subtle traditional Mizuhiki top hairline accent */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#C83E2B] via-[#C83E2B]/55 to-[#1F3A5F]" />

      <div className="h-[56px] max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        {/* Left: Mobile Menu Button + Breadcrumb */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onOpenMobile}
            className="lg:hidden p-2 -ml-1 rounded-xl text-[#5B554C] hover:text-[#1F1C18] hover:bg-[#F7F3EA] transition cursor-pointer shrink-0"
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
                  ? 'text-[#1F1C18]'
                  : 'text-[#8A8275] hover:text-[#C83E2B]'
              }`}
            >
              <Home className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Trang chủ</span>
            </button>

            {section === 'grammar-practice' ? (
              <>
                <ChevronRight className="w-4 h-4 text-[#CBBFA9] shrink-0" />
                {activeTopic ? (
                  <>
                    <button
                      type="button"
                      onClick={onBackToTopic}
                      className="text-[#8A8275] font-medium hover:text-[#C83E2B] truncate max-w-[140px] sm:max-w-[200px] transition cursor-pointer"
                    >
                      {activeTopic.title}
                    </button>
                    <ChevronRight className="w-4 h-4 text-[#CBBFA9] shrink-0" />
                  </>
                ) : null}
                <span className="font-mincho font-bold text-[#C83E2B] truncate">
                  Bài tập Ngữ pháp
                </span>
              </>
            ) : section === 'kanji' ? (
              <>
                <ChevronRight className="w-4 h-4 text-[#CBBFA9] shrink-0" />
                {activeTopic ? (
                  <>
                    <span className="text-[#8A8275] font-medium truncate max-w-[140px] sm:max-w-[200px]">
                      {activeTopic.title}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#CBBFA9] shrink-0" />
                  </>
                ) : null}
                <span className="font-mincho font-bold text-[#1F3A5F] truncate">Học Kanji</span>
              </>
            ) : activeTopic ? (
              <>
                <ChevronRight className="w-4 h-4 text-[#CBBFA9] shrink-0" />
                <button
                  type="button"
                  onClick={onBackToTopic}
                  className={`truncate max-w-[140px] sm:max-w-[220px] transition cursor-pointer ${
                    activeLesson
                      ? 'text-[#8A8275] font-medium hover:text-[#C83E2B]'
                      : 'font-mincho text-[#1F1C18] font-bold'
                  }`}
                >
                  {activeTopic.title}
                </button>
                {activeLesson && (
                  <>
                    <ChevronRight className="w-4 h-4 text-[#CBBFA9] shrink-0" />
                    <span className="font-mincho font-bold text-[#C83E2B] truncate max-w-[140px] sm:max-w-[220px]">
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
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border bg-[#FBF4E4] border-[#E9D5A3] text-[#8E5D12] hover:bg-[#F5E8C8] transition cursor-pointer"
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
                ? 'bg-[#EDF2F8] border-[#C8D6E8] text-[#1F3A5F]'
                : 'bg-[#F7F3EA] border-[#DDD4C3] text-[#8A8275] hover:text-[#5B554C]'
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
                ? 'bg-[#EEF5F0] border-[#BDD6C4] text-[#3F6A4A]'
                : 'bg-[#F7F3EA] border-[#DDD4C3] text-[#8A8275] hover:text-[#5B554C]'
            }`}
          >
            <Type className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden xl:inline">Romaji</span>
          </button>

          {/* Light / Dark Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            title={
              theme === 'dark'
                ? 'Đang ở chế độ Tối — Nhấn để chuyển Sáng'
                : 'Đang ở chế độ Sáng — Nhấn để chuyển Tối'
            }
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              theme === 'dark'
                ? 'bg-[#FBF4E4] border-[#E9D5A3] text-[#8E5D12]'
                : 'bg-[#F7F3EA] border-[#DDD4C3] text-[#5B554C] hover:text-[#1F1C18]'
            }`}
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Moon className="w-3.5 h-3.5 shrink-0" />
            )}
            <span className="hidden xl:inline">{theme === 'dark' ? 'Sáng' : 'Tối'}</span>
          </button>

          {/* Settings Drawer Trigger (Font Size & Display Preferences) */}
          <button
            type="button"
            onClick={onOpenSettings}
            aria-expanded={settingsOpen}
            title={`Cài đặt hiển thị & kích thước chữ (${displaySettings.fontScale}%)`}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              settingsOpen
                ? 'bg-[#1F1C18] border-[#1F1C18] text-[#FFFDF9]'
                : displaySettings.fontScale !== DEFAULT_FONT_SCALE
                  ? 'bg-[#FDF1EE] border-[#F2C9C0] text-[#C83E2B] hover:bg-[#FAE3DC]'
                  : 'bg-[#FFFDF9] border-[#DDD4C3] text-[#5B554C] hover:text-[#1F1C18] hover:bg-[#F7F3EA]'
            }`}
          >
            <Settings className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Cài đặt</span>
            {displaySettings.fontScale !== DEFAULT_FONT_SCALE && (
              <span
                className={`text-[10px] font-bold tabular-nums px-1.5 py-0.5 rounded leading-none ${
                  settingsOpen
                    ? 'bg-white/20 text-current'
                    : 'bg-[#FFFDF9] text-[#C83E2B] border border-[#F2C9C0]'
                }`}
              >
                {displaySettings.fontScale}%
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
