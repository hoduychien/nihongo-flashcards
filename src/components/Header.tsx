import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Home, Menu, Settings } from 'lucide-react'
import type { Lesson, Topic } from '../types/vocab'
import type { DisplaySettings, ThemeMode } from '../utils/storage'
import type { JapaneseVoiceId } from '../utils/speech'
import type { AppSection } from './Sidebar'
import { SettingsPanel } from './SettingsPanel'

interface HeaderProps {
  section: AppSection
  activeTopic: Topic | null
  activeLesson: Lesson | null
  displaySettings: DisplaySettings
  voice: JapaneseVoiceId
  theme: ThemeMode
  onOpenMobile: () => void
  onGoHome: () => void
  onBackToTopic: () => void
  onChangeFontScale: (nextScale: number) => void
  onSelectVoice: (voice: JapaneseVoiceId) => void
  onToggleIllustration: () => void
  onToggleRomaji: () => void
  onSelectTheme: (theme: ThemeMode) => void
}

export function Header({
  section,
  activeTopic,
  activeLesson,
  displaySettings,
  voice,
  theme,
  onOpenMobile,
  onGoHome,
  onBackToTopic,
  onChangeFontScale,
  onSelectVoice,
  onToggleIllustration,
  onToggleRomaji,
  onSelectTheme,
}: HeaderProps) {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const settingsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!settingsOpen) return
    const handlePointerDown = (e: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setSettingsOpen(false)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSettingsOpen(false)
    }
    document.addEventListener('mousedown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [settingsOpen])

  return (
    <header className="sticky top-0 z-30 bg-[var(--surface-canvas)]/82 backdrop-blur-xl border-b border-[var(--border-subtle)] shrink-0">
      <div className="h-14 max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        {/* Left: Mobile Menu + Clean Breadcrumb */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onOpenMobile}
            className="lg:hidden p-2 -ml-1.5 rounded-xl text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition cursor-pointer shrink-0"
            title="Mở menu điều hướng"
            aria-label="Mở menu điều hướng"
          >
            <Menu className="w-5 h-5" />
          </button>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[13px] min-w-0 overflow-hidden"
          >
            <button
              type="button"
              onClick={onGoHome}
              className={`inline-flex items-center gap-1.5 transition cursor-pointer shrink-0 ${
                !activeTopic && section === 'vocab'
                  ? 'text-[var(--ink-primary)] font-semibold'
                  : 'text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] font-medium'
              }`}
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Trang chủ</span>
            </button>

            {section === 'grammar-practice' ? (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-tertiary)]/60 shrink-0" />
                {activeTopic ? (
                  <>
                    <button
                      type="button"
                      onClick={onBackToTopic}
                      className="text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] font-medium truncate max-w-[140px] sm:max-w-[200px] transition cursor-pointer"
                    >
                      {activeTopic.title}
                    </button>
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-tertiary)]/60 shrink-0" />
                  </>
                ) : null}
                <span className="font-semibold text-[var(--ink-primary)] truncate">
                  Luyện ghép câu
                </span>
              </>
            ) : section === 'kanji' ? (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-tertiary)]/60 shrink-0" />
                {activeTopic ? (
                  <>
                    <span className="text-[var(--ink-tertiary)] font-medium truncate max-w-[140px] sm:max-w-[200px]">
                      {activeTopic.title}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-tertiary)]/60 shrink-0" />
                  </>
                ) : null}
                <span className="font-semibold text-[var(--ink-primary)] truncate">Kho Kanji</span>
              </>
            ) : activeTopic ? (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-tertiary)]/60 shrink-0" />
                <button
                  type="button"
                  onClick={onBackToTopic}
                  className={`truncate max-w-[140px] sm:max-w-[220px] transition cursor-pointer ${
                    activeLesson
                      ? 'text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] font-medium'
                      : 'text-[var(--ink-primary)] font-semibold'
                  }`}
                >
                  {activeTopic.title}
                </button>
                {activeLesson && (
                  <>
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-tertiary)]/60 shrink-0" />
                    <span className="font-semibold text-[var(--ink-primary)] truncate max-w-[140px] sm:max-w-[220px]">
                      {activeLesson.title}
                    </span>
                  </>
                )}
              </>
            ) : null}
          </nav>
        </div>

        {/* Right: Single Minimal Settings Button + Compact Popover */}
        <div ref={settingsRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setSettingsOpen((prev) => !prev)}
            aria-expanded={settingsOpen}
            title="Cài đặt"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
              settingsOpen
                ? 'bg-[var(--ink-primary)] border-[var(--ink-primary)] text-[var(--surface-card)]'
                : 'bg-[var(--surface-card)] border-[var(--border-default)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] shadow-2xs'
            }`}
          >
            <Settings className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Cài đặt</span>
          </button>

          <SettingsPanel
            open={settingsOpen}
            displaySettings={displaySettings}
            voice={voice}
            theme={theme}
            onChangeFontScale={onChangeFontScale}
            onToggleIllustration={onToggleIllustration}
            onToggleRomaji={onToggleRomaji}
            onSelectVoice={onSelectVoice}
            onSelectTheme={onSelectTheme}
          />
        </div>
      </div>
    </header>
  )
}
