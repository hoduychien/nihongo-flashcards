import { useRef, useState, type PointerEvent } from 'react'
import { Check, Lightbulb, Shuffle, Volume2 } from 'lucide-react'
import type { VocabItem } from '../types/vocab'
import { createWordSearch, lineBetween } from '../utils/wordSearch'
import { speakJapanese } from '../utils/speech'
import { StickerImage } from './StickerImage'

const markers = ['#d54e55', '#178471', '#5066c5', '#b57413', '#9155bb', '#2083ad', '#ba477a', '#65832e', '#cf6028']

interface Props {
  vocab: VocabItem[]
  showIllustration: boolean
}

export function WordSearchGame({ vocab, showIllustration }: Props) {
  const [board, setBoard] = useState(() => createWordSearch(vocab))
  const { cells, size, words } = board
  const [found, setFound] = useState<Map<string, number[]>>(() => new Map())
  const [anchor, setAnchor] = useState<number | null>(null)
  const [preview, setPreview] = useState<number[]>([])
  const [message, setMessage] = useState('')
  const drag = useRef<{ start: number, id: number } | null>(null)
  const complete = found.size === words.length

  function resetSelection() {
    drag.current = null
    setAnchor(null)
    setPreview([])
  }

  function select(start: number, end: number) {
    resetSelection()
    const path = lineBetween(start, end, size)
    const text = path.map(i => cells[i]).join('')
    const word = words.find(w => w.text === text)
    if (!word) {
      setMessage(path.length ? `${text} chưa khớp với gợi ý nào.` : 'Chọn các ô cùng hàng hoặc cùng cột.')
      return
    }
    if (found.has(text)) {
      setMessage(`Bạn đã tìm thấy ${text} rồi.`)
      return
    }
    setFound(new Map(found).set(text, path))
    setMessage(`${text} · ${word.item.meaning}`)
    speakJapanese(text)
  }

  function tap(i: number) {
    if (anchor !== null) {
      select(anchor, i)
    } else {
      setAnchor(i)
      setPreview([i])
      setMessage(words.some(w => w.text === cells[i]) ? 'Chọn ô cuối hoặc chạm lại ô này nếu từ chỉ có một chữ.' : 'Chọn ô cuối của từ.')
    }
  }

  function cellAt(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.floor((e.clientX - rect.left) * size / rect.width)
    const y = Math.floor((e.clientY - rect.top) * size / rect.height)
    return x >= 0 && x < size && y >= 0 && y < size ? y * size + x : null
  }

  if (!words.length) {
    return <p className="text-center text-[var(--ink-secondary)]">Bài này chưa có từ nào có cách đọc bằng kana từ 1 đến 12 ký tự.</p>
  }

  const nextHint = words.find(w => !found.has(w.text))
  const controls = 'inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold cursor-pointer apple-card hover:bg-[var(--surface-subtle)]'
  return (
    <section className="word-search space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-jp text-xl font-semibold">ことばを さがしましょう。</h3>
          <p className="text-sm text-[var(--ink-secondary)] mt-1">Kéo hoặc chạm hai đầu để khoanh từ ngang, dọc.</p>
        </div>
        <div className="flex items-center gap-2">
          <strong className="tabular-nums text-sm mr-2">{found.size}/{words.length} từ</strong>
          {nextHint && (
            <button className={controls} onClick={() => {
              resetSelection()
              setPreview([nextHint.path[0]])
              setMessage(`Từ số ${words.indexOf(nextHint) + 1} bắt đầu ở ô được tô màu và có ${nextHint.text.length} ký tự.`)
            }}>
              <Lightbulb size={16} /> Gợi ý
            </button>
          )}
          <button className={controls} onClick={() => {
            resetSelection()
            setMessage('')
            setFound(new Map())
            setBoard(createWordSearch(vocab, words))
          }}>
            <Shuffle size={16} /> Ván mới
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 items-start gap-4 sm:gap-6">
        <div className="w-full max-w-[500px] mx-auto apple-card rounded-[24px] p-2 sm:p-3">
          <div
            className="relative grid touch-none select-none isolate"
            style={{ gridTemplateColumns: `repeat(${size},1fr)`, containerType: 'inline-size' }}
            onPointerDown={e => {
              if (!e.isPrimary || e.button !== 0 || complete) return
              const start = cellAt(e)
              if (start === null) return
              e.currentTarget.setPointerCapture(e.pointerId)
              drag.current = { start, id: e.pointerId }
              setPreview(lineBetween(anchor ?? start, start, size))
              setMessage('')
            }}
            onPointerMove={e => {
              if (drag.current?.id !== e.pointerId) return
              const end = cellAt(e)
              if (end !== null) setPreview(lineBetween(drag.current.start, end, size))
            }}
            onPointerUp={e => {
              if (drag.current?.id !== e.pointerId) return
              const { start } = drag.current
              drag.current = null
              const end = cellAt(e)
              if (end === null) resetSelection()
              else if (start === end) tap(start)
              else select(start, end)
            }}
            onPointerCancel={resetSelection}
            onKeyDown={e => {
              if (e.key === 'Escape') {
                resetSelection()
                setMessage('')
              }
            }}
          >
            {cells.map((char, i) => (
              <button key={i} lang="ja" disabled={complete}
                aria-label={`${char} · ${Math.floor(i / size) + 1}, ${i % size + 1}`}
                onClick={e => { if (e.detail === 0) tap(i) }}
                style={{ fontSize: `${48 / size}cqw` }}
                className={`aspect-square grid place-items-center font-jp rounded-xl font-medium hover:bg-[var(--surface-subtle)] cursor-crosshair focus-visible:z-10 ${preview.includes(i) ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : ''}`}
              >{char}</button>
            ))}
            {[...found.values(), preview].map((path, index) => {
              if (!path.length) return null
              const first = path[0]
              const vertical = path[1] === first + size
              const unit = 100 / size
              const marker = markers[words.findIndex(w => found.get(w.text) === path)] ?? 'var(--accent)'
              return (
                <span key={index} aria-hidden="true"
                  className="absolute -z-10 pointer-events-none rounded-full border-2"
                  style={{
                    borderColor: marker,
                    background: 'color-mix(in srgb, ' + marker + ' 18%, transparent)',
                    left: `${(first % size + .06) * unit}%`,
                    top: `${(Math.floor(first / size) + .06) * unit}%`,
                    width: `${((vertical ? 1 : path.length) - .12) * unit}%`,
                    height: `${((vertical ? path.length : 1) - .12) * unit}%`,
                  }}
                />
              )
            })}
          </div>
          <p role="status" className="mt-2 py-2 border-t border-[var(--border-subtle)] text-center text-xs font-medium text-[var(--ink-secondary)]">
            {complete ? `Bạn đã tìm đủ ${words.length} từ! Chọn Ván mới để chơi tiếp.` : message || 'Chạm vào từng gợi ý để nghe phát âm.'}
          </p>
        </div>

        <ol className="grid grid-cols-3 auto-rows-fr gap-2 sm:gap-3 w-full max-w-[500px] mx-auto">
          {words.map(({ item, text }, index) => {
            const done = found.has(text)
            return (
              <li key={text} className="min-w-0">
                <button onClick={() => speakJapanese(text)} title={`Nghe từ số ${index + 1}`}
                  style={{ color: markers[index] }}
                  data-found={done}
                  className="search-clue relative flex w-full h-full cursor-pointer flex-col items-center justify-center gap-1 rounded-[18px] px-1 pt-5 pb-2 lg:pt-6 lg:pb-4 text-xs sm:text-[13px] font-semibold">
                  <span className="absolute top-2 inset-x-2 flex items-center justify-between">
                    <span style={{ background: markers[index] }} className="grid place-items-center rounded-full text-white text-[11px] font-bold size-5">{index + 1}</span>
                    {done ? <Check size={16} className="text-[var(--success)]" /> : <Volume2 size={15} className="text-[var(--ink-tertiary)]" />}
                  </span>
                  {showIllustration && <StickerImage sticker={item.sticker} alt="" wordHints={[item.id, item.kanji, item.hiragana]} size="lg" className="max-sm:size-14" />}
                  <span className="max-w-full break-words text-[var(--ink-primary)] leading-tight">{item.meaning}</span>
                  <span className={done ? "font-jp break-all leading-4" : "text-[9px] tracking-[2px] leading-4 opacity-65"}>{done ? text : '•'.repeat(text.length)}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
