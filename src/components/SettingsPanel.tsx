import { Moon, RotateCcw, Sun } from 'lucide-react'
import {
  DEFAULT_FONT_SCALE,
  FONT_SCALE_STEP,
  MAX_FONT_SCALE,
  MIN_FONT_SCALE,
  type DisplaySettings,
  type ThemeMode,
} from '../utils/storage'
import type { JapaneseVoiceId } from '../utils/speech'

interface SettingsPanelProps {
  open: boolean
  displaySettings: DisplaySettings
  voice: JapaneseVoiceId
  theme: ThemeMode
  onChangeFontScale: (nextScale: number) => void
  onToggleIllustration: () => void
  onToggleRomaji: () => void
  onSelectVoice: (voice: JapaneseVoiceId) => void
  onSelectTheme: (theme: ThemeMode) => void
}

export function SettingsPanel({
  open,
  displaySettings,
  voice,
  theme,
  onChangeFontScale,
  onToggleIllustration,
  onToggleRomaji,
  onSelectVoice,
  onSelectTheme,
}: SettingsPanelProps) {
  if (!open) return null

  const { fontScale, showRomaji, showIllustration } = displaySettings
  const canDecrease = fontScale > MIN_FONT_SCALE
  const canIncrease = fontScale < MAX_FONT_SCALE

  return (
    <div
      role="dialog"
      aria-label="Cài đặt hiển thị"
      className="absolute right-0 top-full mt-2 z-40 w-[276px] max-w-[calc(100vw-2rem)] rounded-2xl bg-[var(--surface-card)] border border-[var(--border-default)] shadow-[var(--shadow-float)] p-4 space-y-3.5"
      style={{ animation: 'selectMenuIn 150ms cubic-bezier(0.16, 1, 0.3, 1)' }}
    >
      {/* Font Size */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[var(--ink-primary)]">Cỡ chữ</span>
          <div className="flex items-center gap-1.5">
            {fontScale !== DEFAULT_FONT_SCALE && (
              <button
                type="button"
                onClick={() => onChangeFontScale(DEFAULT_FONT_SCALE)}
                title="Đặt lại 100%"
                className="p-1 rounded-lg text-[var(--ink-tertiary)] hover:text-[var(--accent)] hover:bg-[var(--surface-subtle)] transition cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
            <span className="text-xs font-semibold text-[var(--ink-primary)] tabular-nums">
              {fontScale}%
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeFontScale(fontScale - FONT_SCALE_STEP)}
            disabled={!canDecrease}
            aria-label="Giảm cỡ chữ"
            className="w-7 h-7 rounded-lg bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-primary)] font-semibold text-[11px] flex items-center justify-center transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed shrink-0"
          >
            A−
          </button>

          <input
            type="range"
            min={MIN_FONT_SCALE}
            max={MAX_FONT_SCALE}
            step={FONT_SCALE_STEP}
            value={fontScale}
            onChange={(e) => onChangeFontScale(Number(e.target.value))}
            aria-label="Tỷ lệ cỡ chữ"
            className="jp-range-slider flex-1 min-w-0"
          />

          <button
            type="button"
            onClick={() => onChangeFontScale(fontScale + FONT_SCALE_STEP)}
            disabled={!canIncrease}
            aria-label="Tăng cỡ chữ"
            className="w-7 h-7 rounded-lg bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-primary)] font-semibold text-xs flex items-center justify-center transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed shrink-0"
          >
            A+
          </button>
        </div>
      </div>

      <div className="border-t border-[var(--border-subtle)]" />

      {/* Theme & Voice */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-[var(--ink-secondary)]">Giao diện</span>
          <div className="grid grid-cols-2 w-[8.5rem] p-0.5 rounded-lg bg-[var(--surface-subtle)]">
            <button
              type="button"
              onClick={() => onSelectTheme('light')}
              className={`inline-flex items-center justify-center gap-1 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap transition cursor-pointer ${
                theme === 'light'
                  ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-2xs'
                  : 'text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Sun className="w-3 h-3 shrink-0" />
              Sáng
            </button>
            <button
              type="button"
              onClick={() => onSelectTheme('dark')}
              className={`inline-flex items-center justify-center gap-1 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap transition cursor-pointer ${
                theme === 'dark'
                  ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-2xs'
                  : 'text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Moon className="w-3 h-3 shrink-0" />
              Tối
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-[var(--ink-secondary)]">Giọng đọc</span>
          <div className="grid grid-cols-2 w-[8.5rem] p-0.5 rounded-lg bg-[var(--surface-subtle)]">
            <button
              type="button"
              onClick={() => onSelectVoice('nanami')}
              title="Nanami (Nữ)"
              className={`inline-flex items-center justify-center py-1 rounded-md text-[11px] font-semibold whitespace-nowrap transition cursor-pointer ${
                voice === 'nanami'
                  ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-2xs'
                  : 'text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Nữ
            </button>
            <button
              type="button"
              onClick={() => onSelectVoice('keita')}
              title="Keita (Nam)"
              className={`inline-flex items-center justify-center py-1 rounded-md text-[11px] font-semibold whitespace-nowrap transition cursor-pointer ${
                voice === 'keita'
                  ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-2xs'
                  : 'text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Nam
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border-subtle)]" />

      {/* Display Toggles */}
      <div className="space-y-1">
        <button
          type="button"
          role="switch"
          aria-checked={showRomaji}
          onClick={onToggleRomaji}
          className="w-[calc(100%+1rem)] min-h-11 -mx-2 px-2 py-2 rounded-xl flex items-center justify-between gap-3 hover:bg-[var(--surface-subtle)] transition cursor-pointer touch-manipulation"
        >
          <span className="text-xs font-medium text-[var(--ink-secondary)]">Phiên âm Romaji</span>
          <span
            className={`relative inline-flex items-center w-11 h-6 rounded-full transition-colors shrink-0 ${
              showRomaji ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
            }`}
          >
            <span
              className={`block w-[18px] h-[18px] rounded-full bg-white shadow-xs transition-transform ${
                showRomaji ? 'translate-x-[23px]' : 'translate-x-[3px]'
              }`}
            />
          </span>
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={showIllustration}
          onClick={onToggleIllustration}
          className="w-[calc(100%+1rem)] min-h-11 -mx-2 px-2 py-2 rounded-xl flex items-center justify-between gap-3 hover:bg-[var(--surface-subtle)] transition cursor-pointer touch-manipulation"
        >
          <span className="text-xs font-medium text-[var(--ink-secondary)]">Hình minh họa</span>
          <span
            className={`relative inline-flex items-center w-11 h-6 rounded-full transition-colors shrink-0 ${
              showIllustration ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
            }`}
          >
            <span
              className={`block w-[18px] h-[18px] rounded-full bg-white shadow-xs transition-transform ${
                showIllustration ? 'translate-x-[23px]' : 'translate-x-[3px]'
              }`}
            />
          </span>
        </button>
      </div>
    </div>
  )
}
