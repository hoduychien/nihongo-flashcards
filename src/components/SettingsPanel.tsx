import { useEffect } from 'react'
import {
  Image,
  Moon,
  RotateCcw,
  Settings,
  Sun,
  Type,
  Volume2,
  X,
} from 'lucide-react'
import {
  DEFAULT_DISPLAY_SETTINGS,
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
  onClose: () => void
  onChangeFontScale: (nextScale: number) => void
  onToggleIllustration: () => void
  onToggleRomaji: () => void
  onSelectVoice: (voice: JapaneseVoiceId) => void
  onSelectTheme: (theme: ThemeMode) => void
  onResetDefaults: () => void
}

const FONT_PRESETS = [
  { value: 90, label: 'Nhỏ' },
  { value: 100, label: 'Chuẩn' },
  { value: 110, label: 'Vừa' },
  { value: 120, label: 'Lớn' },
  { value: 130, label: 'Rất lớn' },
] as const

function describeFontScale(scale: number): string {
  if (scale <= 90) return 'Nhỏ'
  if (scale < 100) return 'Hơi nhỏ'
  if (scale === 100) return 'Mặc định'
  if (scale <= 110) return 'Thoải mái'
  if (scale <= 120) return 'Lớn'
  return 'Rất lớn'
}

export function SettingsPanel({
  open,
  displaySettings,
  voice,
  theme,
  onClose,
  onChangeFontScale,
  onToggleIllustration,
  onToggleRomaji,
  onSelectVoice,
  onSelectTheme,
  onResetDefaults,
}: SettingsPanelProps) {
  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  const { fontScale, showRomaji, showIllustration } = displaySettings
  const canDecrease = fontScale > MIN_FONT_SCALE
  const canIncrease = fontScale < MAX_FONT_SCALE
  const isDefaultDisplay =
    fontScale === DEFAULT_DISPLAY_SETTINGS.fontScale &&
    showRomaji === DEFAULT_DISPLAY_SETTINGS.showRomaji &&
    showIllustration === DEFAULT_DISPLAY_SETTINGS.showIllustration

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/25"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Cài đặt hiển thị"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] h-full bg-[#FFFDF9] border-l border-[#DDD4C3] shadow-2xl flex flex-col"
      >
        {/* Top Mizuhiki hairline */}
        <div className="h-[2.5px] w-full bg-gradient-to-r from-[#C83E2B] via-[#C83E2B]/70 to-[#1F3A5F] shrink-0" />

        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[#EAE2D3] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] flex items-center justify-center text-[#1F3A5F] shrink-0">
              <Settings className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-[#1F1C18] leading-tight flex items-center gap-2">
                <span>Cài đặt</span>
                <span className="font-mincho text-xs font-normal text-[#8A8275]">設定</span>
              </h2>
              <p className="text-[11px] text-[#8A8275] truncate">
                Tùy chỉnh cỡ chữ, giao diện & giọng đọc
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#5B554C] hover:text-[#1F1C18] hover:bg-[#F7F3EA] transition cursor-pointer shrink-0"
            title="Đóng cài đặt (Esc)"
            aria-label="Đóng cài đặt"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto washi-scroll px-5 py-5 space-y-6">
          {/* 1. Font Size Control */}
          <section className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4 text-[#C83E2B]" />
                <h3 className="text-sm font-bold text-[#1F1C18]">Kích thước chữ</h3>
                <span className="font-mincho text-[11px] text-[#8A8275]">文字サイズ</span>
              </div>

              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#FDF1EE] border border-[#F2C9C0] text-[#C83E2B] text-xs font-bold tabular-nums">
                {fontScale}% · {describeFontScale(fontScale)}
              </span>
            </div>

            {/* Stepper + Range Slider */}
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#EAE2D3] p-3.5 space-y-3">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onChangeFontScale(fontScale - FONT_SCALE_STEP)}
                  disabled={!canDecrease}
                  title="Giảm kích thước chữ"
                  aria-label="Giảm kích thước chữ"
                  className="w-9 h-9 rounded-xl bg-[#FFFDF9] hover:bg-[#F7F3EA] border border-[#DDD4C3] text-[#1F1C18] font-bold text-xs flex items-center justify-center transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                >
                  A−
                </button>

                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <input
                    type="range"
                    min={MIN_FONT_SCALE}
                    max={MAX_FONT_SCALE}
                    step={FONT_SCALE_STEP}
                    value={fontScale}
                    onChange={(e) => onChangeFontScale(Number(e.target.value))}
                    aria-label="Tỷ lệ kích thước chữ"
                    className="jp-range-slider w-full"
                  />
                  <div className="flex items-center justify-between text-[10px] font-medium text-[#8A8275] tabular-nums px-0.5">
                    <span>{MIN_FONT_SCALE}%</span>
                    <span>100%</span>
                    <span>{MAX_FONT_SCALE}%</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onChangeFontScale(fontScale + FONT_SCALE_STEP)}
                  disabled={!canIncrease}
                  title="Tăng kích thước chữ"
                  aria-label="Tăng kích thước chữ"
                  className="w-9 h-9 rounded-xl bg-[#FFFDF9] hover:bg-[#F7F3EA] border border-[#DDD4C3] text-[#1F1C18] font-bold text-sm flex items-center justify-center transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                >
                  A+
                </button>
              </div>

              {/* Quick Presets */}
              <div className="grid grid-cols-5 gap-1.5">
                {FONT_PRESETS.map((preset) => {
                  const isActive = fontScale === preset.value
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => onChangeFontScale(preset.value)}
                      className={`py-1.5 px-1 rounded-xl text-center border transition cursor-pointer ${
                        isActive
                          ? 'bg-[#1F1C18] text-[#FFFDF9] border-[#1F1C18] font-bold'
                          : 'bg-[#FFFDF9] hover:bg-[#F7F3EA] text-[#5B554C] border-[#DDD4C3] font-medium'
                      }`}
                    >
                      <div className="text-[11px] leading-tight">{preset.label}</div>
                      <div className="text-[9px] opacity-75 tabular-nums">{preset.value}%</div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Live Preview Card */}
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#DDD4C3] p-3.5 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#8A8275]">
                <span>Xem trước trực tiếp</span>
                <span className="font-mincho font-normal">プレビュー</span>
              </div>
              <div className="flex items-baseline flex-wrap gap-x-2 gap-y-0.5">
                <span className="font-mincho text-xl font-bold text-[#1F1C18]">日本語</span>
                <span className="font-jp text-xs font-semibold text-[#C83E2B]">にほんご</span>
                {showRomaji && (
                  <span className="text-xs text-[#8A8275]">(nihongo)</span>
                )}
              </div>
              <div className="text-sm font-semibold text-[#1F1C18]">Tiếng Nhật</div>
              <p className="font-jp text-sm text-[#3D3831] leading-relaxed">
                毎日、日本語を勉強します。
              </p>
              <p className="text-xs text-[#5B554C]">
                Mỗi ngày tôi đều học tiếng Nhật một chút.
              </p>
            </div>
          </section>

          <hr className="border-[#EAE2D3]" />

          {/* 2. Appearance & Reading Preferences */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-[#1F3A5F]" />
              <h3 className="text-sm font-bold text-[#1F1C18]">Giao diện & Học tập</h3>
              <span className="font-mincho text-[11px] text-[#8A8275]">表示・音声</span>
            </div>

            {/* Theme Mode */}
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#5B554C]">Chế độ màu</div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onSelectTheme('light')}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    theme === 'light'
                      ? 'bg-[#1F1C18] text-[#FFFDF9] border-[#1F1C18]'
                      : 'bg-[#FFFDF9] hover:bg-[#F7F3EA] text-[#5B554C] border-[#DDD4C3]'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5 shrink-0" />
                  <span>Sáng (Washi)</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTheme('dark')}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-[#1F1C18] text-[#FFFDF9] border-[#1F1C18]'
                      : 'bg-[#FFFDF9] hover:bg-[#F7F3EA] text-[#5B554C] border-[#DDD4C3]'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5 shrink-0" />
                  <span>Tối (Sumi-Yo)</span>
                </button>
              </div>
            </div>

            {/* Japanese Voice */}
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#5B554C] flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-[#8E5D12]" />
                <span>Giọng đọc bản xứ Nhật</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onSelectVoice('nanami')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    voice === 'nanami'
                      ? 'bg-[#FBF4E4] border-[#E9D5A3] text-[#8E5D12]'
                      : 'bg-[#FFFDF9] hover:bg-[#F7F3EA] text-[#5B554C] border-[#DDD4C3]'
                  }`}
                >
                  Nanami (Nữ)
                </button>
                <button
                  type="button"
                  onClick={() => onSelectVoice('keita')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    voice === 'keita'
                      ? 'bg-[#FBF4E4] border-[#E9D5A3] text-[#8E5D12]'
                      : 'bg-[#FFFDF9] hover:bg-[#F7F3EA] text-[#5B554C] border-[#DDD4C3]'
                  }`}
                >
                  Keita (Nam)
                </button>
              </div>
            </div>

            {/* Toggles: Romaji & Illustrations */}
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#EAE2D3] divide-y divide-[#EFE9DC]">
              <div className="px-3.5 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#1F1C18] flex items-center gap-1.5">
                    <Type className="w-3.5 h-3.5 text-[#3F6A4A]" />
                    <span>Hiển thị Romaji</span>
                  </div>
                  <p className="text-[11px] text-[#8A8275] mt-0.5">
                    Kèm phiên âm Latin hỗ trợ đọc nhanh
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={showRomaji}
                  onClick={onToggleRomaji}
                  className={`relative w-10 h-6 rounded-full transition-colors cursor-pointer shrink-0 ${
                    showRomaji ? 'bg-[#3F6A4A]' : 'bg-[#DDD4C3]'
                  }`}
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                      showRomaji ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="px-3.5 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#1F1C18] flex items-center gap-1.5">
                    <Image className="w-3.5 h-3.5 text-[#1F3A5F]" />
                    <span>Hình minh họa</span>
                  </div>
                  <p className="text-[11px] text-[#8A8275] mt-0.5">
                    Hiển thị sticker minh họa trong thẻ từ vựng
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={showIllustration}
                  onClick={onToggleIllustration}
                  className={`relative w-10 h-6 rounded-full transition-colors cursor-pointer shrink-0 ${
                    showIllustration ? 'bg-[#1F3A5F]' : 'bg-[#DDD4C3]'
                  }`}
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                      showIllustration ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Drawer Footer */}
        <div className="px-5 py-3.5 border-t border-[#EAE2D3] bg-[#FCF9F2] flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onResetDefaults}
            disabled={isDefaultDisplay}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#5B554C] hover:text-[#C83E2B] hover:bg-[#F7F3EA] transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Mặc định</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#1F3A5F] hover:bg-[#162B47] text-white text-xs font-semibold shadow-xs transition cursor-pointer"
          >
            Xong
          </button>
        </div>
      </aside>
    </div>
  )
}
