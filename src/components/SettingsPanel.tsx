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
      className="absolute right-0 top-full mt-2 z-40 w-[276px] max-w-[calc(100vw-2rem)] rounded-2xl bg-[#FFFDF9] border border-[#DDD4C3] shadow-[0_12px_32px_rgba(31,28,24,0.12)] p-3.5 space-y-3"
    >
      {/* Font Size */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#1F1C18]">Cỡ chữ</span>
          <div className="flex items-center gap-1.5">
            {fontScale !== DEFAULT_FONT_SCALE && (
              <button
                type="button"
                onClick={() => onChangeFontScale(DEFAULT_FONT_SCALE)}
                title="Đặt lại 100%"
                className="p-1 rounded-lg text-[#8A8275] hover:text-[#C83E2B] hover:bg-[#F7F3EA] transition cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
            <span className="text-xs font-bold text-[#1F1C18] tabular-nums">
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
            className="w-7 h-7 rounded-lg bg-[#F7F3EA] hover:bg-[#EFE9DC] border border-[#DDD4C3] text-[#1F1C18] font-bold text-[11px] flex items-center justify-center transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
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
            className="w-7 h-7 rounded-lg bg-[#F7F3EA] hover:bg-[#EFE9DC] border border-[#DDD4C3] text-[#1F1C18] font-bold text-xs flex items-center justify-center transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            A+
          </button>
        </div>
      </div>

      <div className="border-t border-[#EAE2D3]" />

      {/* Theme & Voice (compact inline segmented controls) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-[#1F1C18]">Giao diện</span>
          <div className="inline-flex items-center p-0.5 rounded-lg bg-[#F7F3EA] border border-[#E5DEC9]">
            <button
              type="button"
              onClick={() => onSelectTheme('light')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                theme === 'light'
                  ? 'bg-[#1F1C18] text-[#FFFDF9]'
                  : 'text-[#5B554C] hover:text-[#1F1C18]'
              }`}
            >
              <Sun className="w-3 h-3" />
              Sáng
            </button>
            <button
              type="button"
              onClick={() => onSelectTheme('dark')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                theme === 'dark'
                  ? 'bg-[#1F1C18] text-[#FFFDF9]'
                  : 'text-[#5B554C] hover:text-[#1F1C18]'
              }`}
            >
              <Moon className="w-3 h-3" />
              Tối
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-[#1F1C18]">Giọng đọc</span>
          <div className="inline-flex items-center p-0.5 rounded-lg bg-[#F7F3EA] border border-[#E5DEC9]">
            <button
              type="button"
              onClick={() => onSelectVoice('nanami')}
              title="Nanami (Nữ)"
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                voice === 'nanami'
                  ? 'bg-[#1F1C18] text-[#FFFDF9]'
                  : 'text-[#5B554C] hover:text-[#1F1C18]'
              }`}
            >
              Nữ
            </button>
            <button
              type="button"
              onClick={() => onSelectVoice('keita')}
              title="Keita (Nam)"
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                voice === 'keita'
                  ? 'bg-[#1F1C18] text-[#FFFDF9]'
                  : 'text-[#5B554C] hover:text-[#1F1C18]'
              }`}
            >
              Nam
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-[#EAE2D3]" />

      {/* Display Toggles */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-[#1F1C18]">Phiên âm Romaji</span>
          <button
            type="button"
            role="switch"
            aria-checked={showRomaji}
            onClick={onToggleRomaji}
            className={`relative w-9 h-5 rounded-full transition-colors cursor-pointer shrink-0 ${
              showRomaji ? 'bg-[#3F6A4A]' : 'bg-[#DDD4C3]'
            }`}
          >
            <span
              className={`block w-3.5 h-3.5 rounded-full bg-white shadow-xs transition-transform ${
                showRomaji ? 'translate-x-[18px]' : 'translate-x-[3px]'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-[#1F1C18]">Hình minh họa</span>
          <button
            type="button"
            role="switch"
            aria-checked={showIllustration}
            onClick={onToggleIllustration}
            className={`relative w-9 h-5 rounded-full transition-colors cursor-pointer shrink-0 ${
              showIllustration ? 'bg-[#1F3A5F]' : 'bg-[#DDD4C3]'
            }`}
          >
            <span
              className={`block w-3.5 h-3.5 rounded-full bg-white shadow-xs transition-transform ${
                showIllustration ? 'translate-x-[18px]' : 'translate-x-[3px]'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  )
}
