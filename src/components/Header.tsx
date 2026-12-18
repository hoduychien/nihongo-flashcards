import { useEffect, useRef, useState } from 'react'
import { Menu, Settings } from 'lucide-react'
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
    <header className="sticky top-0 z-30 h-14 bg-[var(--surface-canvas)]/95 backdrop-blur-sm border-b border-[var(--border-subtle)] shrink-0">
      <div className="h-full max-w-[1080px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-3">
        {/* Left: Mobile Menu + Notion Slash Breadcrumb */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onOpenMobile}
            className="lg:hidden w-9 h-9 -ml-1.5 inline-flex items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition cursor-pointer shrink-0"
            title="Mở menu điều hướng"
            aria-label="Mở menu điều hướng"
          >
            <Menu className="w-5 h-5" />
          </button>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[13.5px] min-w-0 overflow-hidden"
          >
            <button
              type="button"
              onClick={onGoHome}
              className={`px-1.5 py-0.5 rounded-[5px] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition cursor-pointer shrink-0 ${
                !activeTopic && section === 'vocab'
                  ? 'text-[var(--ink-primary)] font-semibold'
                  : 'text-[var(--ink-nav)] hover:text-[var(--ink-primary)] font-medium'
              }`}
            >
              Trang chủ
            </button>

            {section === 'grammar-practice' ? (
              <>
                <span className="text-[var(--ink-tertiary)]/55 select-none shrink-0">/</span>
                {activeTopic ? (
                  <>
                    <button
                      type="button"
                      onClick={onBackToTopic}
                      className="px-1.5 py-0.5 rounded-[5px] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] text-[var(--ink-nav)] hover:text-[var(--ink-primary)] font-medium truncate max-w-[140px] sm:max-w-[200px] transition cursor-pointer"
                    >
                      {activeTopic.title}
                    </button>
                    <span className="text-[var(--ink-tertiary)]/55 select-none shrink-0">/</span>
                  </>
                ) : null}
                <span className="font-semibold text-[var(--ink-primary)] truncate">
                  Luyện ghép câu
                </span>
              </>
            ) : section === 'kanji' ? (
              <>
                <span className="text-[var(--ink-tertiary)]/55 select-none shrink-0">/</span>
                {activeTopic ? (
                  <>
                    <span className="text-[var(--ink-nav)] font-medium truncate max-w-[140px] sm:max-w-[200px]">
                      {activeTopic.title}
                    </span>
                    <span className="text-[var(--ink-tertiary)]/55 select-none shrink-0">/</span>
                  </>
                ) : null}
                <span className="font-semibold text-[var(--ink-primary)] truncate">Kho Kanji</span>
              </>
            ) : activeTopic ? (
              <>
                <span className="text-[var(--ink-tertiary)]/55 select-none shrink-0">/</span>
                <button
                  type="button"
                  onClick={onBackToTopic}
                  className={`px-1.5 py-0.5 rounded-[5px] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] truncate max-w-[140px] sm:max-w-[220px] transition cursor-pointer ${
                    activeLesson
                      ? 'text-[var(--ink-nav)] hover:text-[var(--ink-primary)] font-medium'
                      : 'text-[var(--ink-primary)] font-semibold'
                  }`}
                >
                  {activeTopic.title}
                </button>
                {activeLesson && (
                  <>
                    <span className="text-[var(--ink-tertiary)]/55 select-none shrink-0">/</span>
                    <span className="font-semibold text-[var(--ink-primary)] truncate max-w-[140px] sm:max-w-[220px]">
                      {activeLesson.title}
                    </span>
                  </>
                )}
              </>
            ) : null}
          </nav>
        </div>

        {/* Right: Single Circular Settings Button */}
        <div ref={settingsRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setSettingsOpen((prev) => !prev)}
            aria-expanded={settingsOpen}
            aria-label="Cài đặt"
            title="Cài đặt"
            className={`w-9 h-9 inline-flex items-center justify-center rounded-full transition cursor-pointer ${
              settingsOpen
                ? 'bg-[var(--accent)] text-white border border-[var(--accent)]'
                : 'border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
            }`}
          >
            <Settings className="w-4 h-4 shrink-0" />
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
