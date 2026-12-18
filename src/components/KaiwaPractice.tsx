import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Eye,
  EyeOff,
  MessageSquare,
  Mic,
  Play,
  Square,
  Volume2,
} from 'lucide-react'
import type { KaiwaDialogue } from '../types/vocab'
import { prefetchJapanese, speakJapanese, stopSpeech } from '../utils/speech'
import { kanaToRomaji } from '../utils/romaji'

interface KaiwaPracticeProps {
  kaiwa: KaiwaDialogue
  showRomaji?: boolean
}

export function KaiwaPractice({ kaiwa, showRomaji = true }: KaiwaPracticeProps) {
  const [showReading, setShowReading] = useState(true)
  const [showVietnamese, setShowVietnamese] = useState(true)
  const [slowMode, setSlowMode] = useState(false)
  const [rolePlaySpeaker, setRolePlaySpeaker] = useState<string | null>(null)
  const [revealedLines, setRevealedLines] = useState<Record<number, boolean>>({})
  const [playingIndex, setPlayingIndex] = useState<number | null>(null)
  const [isPlayingAll, setIsPlayingAll] = useState(false)

  const cancelRef = useRef(false)

  const speakers = useMemo(() => {
    const unique: string[] = []
    for (const line of kaiwa.lines) {
      if (!unique.includes(line.speaker)) unique.push(line.speaker)
    }
    return unique
  }, [kaiwa.lines])

  // Stop audio on unmount or dialogue change, and prefetch first 3 dialogue lines
  useEffect(() => {
    cancelRef.current = true
    stopSpeech()
    setIsPlayingAll(false)
    setPlayingIndex(null)
    setRolePlaySpeaker(null)
    setRevealedLines({})
    prefetchJapanese(kaiwa.lines.slice(0, 3).map((l) => l.japanese))
    return () => {
      cancelRef.current = true
      stopSpeech()
    }
  }, [kaiwa])

  const handleStop = () => {
    cancelRef.current = true
    stopSpeech()
    setIsPlayingAll(false)
    setPlayingIndex(null)
  }

  const playFromIndex = (startIdx: number) => {
    if (startIdx >= kaiwa.lines.length || cancelRef.current) {
      setIsPlayingAll(false)
      setPlayingIndex(null)
      return
    }
    setPlayingIndex(startIdx)
    const line = kaiwa.lines[startIdx]
    // Prefetch the next 2 dialogue lines while this line plays so transitions have 0ms gap
    prefetchJapanese([
      kaiwa.lines[startIdx + 1]?.japanese,
      kaiwa.lines[startIdx + 2]?.japanese,
    ])
    // In role-play mode, pause briefly for user's own lines instead of reading them out
    if (rolePlaySpeaker && line.speaker === rolePlaySpeaker) {
      window.setTimeout(() => {
        if (!cancelRef.current) playFromIndex(startIdx + 1)
      }, 2800)
      return
    }
    speakJapanese(line.japanese, slowMode ? 0.75 : 0.95, () => {
      if (!cancelRef.current) {
        window.setTimeout(() => {
          if (!cancelRef.current) playFromIndex(startIdx + 1)
        }, 450)
      }
    })
  }

  const handlePlayAll = () => {
    if (isPlayingAll) {
      handleStop()
      return
    }
    cancelRef.current = false
    setIsPlayingAll(true)
    playFromIndex(0)
  }

  const handlePlaySingle = (idx: number, text: string) => {
    cancelRef.current = true
    setIsPlayingAll(false)
    setPlayingIndex(idx)
    speakJapanese(text, slowMode ? 0.75 : 0.95, () => {
      setPlayingIndex(null)
    })
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header & Controls Card */}
      <div className="notion-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] mb-2">
              <MessageSquare className="w-3.5 h-3.5" />
              会話 • Luyện nói chuẩn Minna no Nihongo
            </div>
            <h2 className="font-jp text-2xl font-bold text-[var(--ink-primary)]">{kaiwa.title}</h2>
            <p className="text-sm font-semibold text-[var(--accent)] mt-0.5">{kaiwa.titleVi}</p>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
              {kaiwa.context}
            </p>
          </div>

          <button
            onClick={handlePlayAll}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] text-sm font-semibold transition cursor-pointer shrink-0 ${
              isPlayingAll
                ? 'bg-[var(--danger)] hover:brightness-95 text-white'
                : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white'
            }`}
          >
            {isPlayingAll ? (
              <>
                <Square className="w-4 h-4 fill-current" />
                Dừng phát
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                Nghe cả hội thoại
              </>
            )}
          </button>
        </div>

        {/* Display & Role-play Controls */}
        <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSlowMode((s) => !s)}
              className={`px-3 py-1.5 rounded-[8px] text-xs font-semibold border transition cursor-pointer ${
                slowMode
                  ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                  : 'bg-[var(--surface-canvas)] border-[var(--border-subtle)] text-[var(--ink-secondary)]'
              }`}
            >
              Tốc độ: {slowMode ? '0.75x (Chậm)' : '1.0x'}
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setShowReading((v) => !v)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold bg-[var(--surface-canvas)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
              >
                {showReading ? <Eye className="w-3.5 h-3.5 shrink-0" /> : <EyeOff className="w-3.5 h-3.5 shrink-0" />}
                Hiragana
              </button>
              <button
                onClick={() => setShowVietnamese((v) => !v)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold bg-[var(--surface-canvas)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
              >
                {showVietnamese ? <Eye className="w-3.5 h-3.5 shrink-0" /> : <EyeOff className="w-3.5 h-3.5 shrink-0" />}
                Dịch Việt
              </button>
            </div>
          </div>

          {/* Role-play Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-secondary)] mr-1">
              <Mic className="w-3.5 h-3.5 text-[var(--accent)]" />
              Đóng vai:
            </span>
            <button
              onClick={() => {
                setRolePlaySpeaker(null)
                setRevealedLines({})
              }}
              className={`px-2.5 py-1 rounded-[6px] text-xs font-semibold transition cursor-pointer ${
                rolePlaySpeaker === null
                  ? 'bg-[var(--ink-primary)] text-[var(--surface-card)]'
                  : 'bg-[var(--surface-canvas)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Tắt
            </button>
            {speakers.map((sp) => (
              <button
                key={sp}
                onClick={() => {
                  setRolePlaySpeaker(sp)
                  setRevealedLines({})
                }}
                className={`px-2.5 py-1 rounded-[6px] text-xs font-semibold font-jp transition cursor-pointer ${
                  rolePlaySpeaker === sp
                    ? 'bg-[var(--accent)] text-white'
                    : 'bg-[var(--surface-canvas)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {sp}
              </button>
            ))}
          </div>
        </div>

        {rolePlaySpeaker && (
          <div className="mt-3 rounded-[8px] bg-[var(--warning-soft)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-xs text-[var(--ink-primary)]">
            Chế độ đóng vai <strong className="font-jp">{rolePlaySpeaker}</strong> đang bật: Lời thoại tiếng Nhật của{' '}
            <strong className="font-jp">{rolePlaySpeaker}</strong> sẽ được che lại để bạn tự nhìn nghĩa tiếng Việt và tập nói to! Nhấn vào khung lời thoại để xem gợi ý.
          </div>
        )}
      </div>

      {/* Chat Dialogue Bubbles */}
      <div className="space-y-3.5">
        {kaiwa.lines.map((line, idx) => {
          const isSecondSpeaker = speakers.indexOf(line.speaker) % 2 === 1
          const isActive = playingIndex === idx
          const isHiddenRole =
            rolePlaySpeaker === line.speaker && !revealedLines[idx]

          return (
            <div
              key={idx}
              className={`flex ${isSecondSpeaker ? 'justify-end' : 'justify-start'}`}
            >
              <div
                onClick={() => {
                  if (isHiddenRole) {
                    setRevealedLines((prev) => ({ ...prev, [idx]: true }))
                  }
                }}
                className={`max-w-[92%] sm:max-w-[82%] rounded-[12px] p-4 border transition-all ${
                  isHiddenRole ? 'cursor-pointer' : ''
                } ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] ring-2 ring-[var(--accent)]/20'
                    : isSecondSpeaker
                      ? 'bg-[var(--accent-soft)] border-[var(--accent-border)]'
                      : 'bg-[var(--surface-card)] border-[var(--border-subtle)]'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <span
                    className={`font-jp text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      isSecondSpeaker
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-[var(--surface-subtle)] text-[var(--ink-primary)]'
                    }`}
                  >
                    {line.speaker}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handlePlaySingle(idx, line.japanese)
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[var(--accent)] text-xs font-semibold cursor-pointer"
                    title="Nghe câu thoại này"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Nghe
                  </button>
                </div>

                {isHiddenRole ? (
                  <div className="rounded-[8px] border border-dashed border-[var(--accent-border)] bg-[var(--surface-card)] px-3.5 py-3 my-1 text-center">
                    <div className="text-xs font-semibold text-[var(--accent)]">
                      🎤 Đến lượt bạn nói! (Chạm để hiện tiếng Nhật)
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="font-jp text-base sm:text-lg font-semibold text-[var(--ink-primary)] leading-relaxed">
                      {line.japanese}
                    </p>
                    {showReading && (
                      <p className="font-jp text-xs text-[var(--ink-secondary)] mt-0.5">
                        {line.reading}
                      </p>
                    )}
                    {showRomaji && line.reading && (
                      <p className="text-[11px] italic text-[var(--ink-tertiary)] mt-0.5">
                        {kanaToRomaji(line.reading)}
                      </p>
                    )}
                  </>
                )}

                {(showVietnamese || isHiddenRole) && (
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-2 pt-2 border-t border-[var(--border-subtle)]">
                    {line.vietnamese}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
