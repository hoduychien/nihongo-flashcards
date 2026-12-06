import { useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  Maximize2,
  MessageCircle,
  Minimize2,
  RotateCcw,
  Send,
  Volume2,
  X,
} from 'lucide-react'
import type { KanjiDeck } from '../types/kanji'
import type { Topic } from '../types/vocab'
import type { LessonTab } from '../utils/urlState'
import {
  answerKnowledgeQuery,
  type KnowledgeAnswer,
} from '../utils/knowledgeSearch'
import { getVocabReadings } from '../utils/romaji'
import { speakJapanese } from '../utils/speech'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  answer?: KnowledgeAnswer
}

interface SenseiChatProps {
  topics: Topic[]
  kanjiDecks: KanjiDeck[]
  onNavigateToLesson: (topicId: string, lessonId: string, tab?: LessonTab) => void
  onNavigateToKanji: (topicId?: string) => void
}

const QUICK_PROMPTS = [
  'Phân biệt に và で',
  'Ngữ pháp bài 12 Marugoto',
  'Đếm người trong tiếng Nhật',
  'Ngân hàng tiếng Nhật là gì?',
  'Họ Nguyễn Katakana',
  'Kanji 水',
]

const WELCOME_MSG: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Hỏi bất kỳ từ vựng, chữ Kanji, trợ từ hay mẫu ngữ pháp nào trong toàn bộ app.',
}

export function SenseiChat({
  topics,
  kanjiDecks,
  onNavigateToLesson,
  onNavigateToKanji,
}: SenseiChatProps) {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MSG])
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open])

  useEffect(() => {
    if (!scrollRef.current) return
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, open, expanded])

  const sendQuestion = (raw: string) => {
    const q = raw.trim()
    if (!q) return

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: q,
    }

    const answer = answerKnowledgeQuery(q, topics, kanjiDecks)
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: answer.summary,
      answer,
    }

    setMessages((prev) => [...prev, userMsg, botMsg])
    setInput('')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendQuestion(input)
  }

  return (
    <>
      {/* Chat Window */}
      {open && (
        <section
          aria-label="Hỏi đáp kiến thức Nihongo Studio"
          className={`fixed z-40 rounded-2xl bg-white border border-[#E7E2D8] shadow-[0_20px_60px_rgba(30,41,59,0.14)] flex flex-col overflow-hidden transition-all duration-200 ${
            expanded
              ? 'bottom-20 right-4 sm:right-5 w-[calc(100vw-2rem)] sm:w-[min(760px,calc(100vw-2.5rem))] h-[min(82vh,760px)]'
              : 'bottom-20 right-4 sm:right-5 w-[calc(100vw-2rem)] sm:w-[390px] h-[520px] max-h-[76vh]'
          }`}
          style={{ animation: 'selectMenuIn 160ms cubic-bezier(0.16, 1, 0.3, 1)' }}
        >
          {/* Minimal Light Header */}
          <div className="px-4 py-3 bg-white border-b border-[#EFECE6] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/logo.svg"
                alt="Nihongo Studio"
                className="w-7 h-7 rounded-lg border border-[#EDE8DF] bg-[#FAF8F5] object-contain shrink-0"
              />
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#1E293B] leading-tight truncate">
                  Hỏi đáp Nihongo
                </div>
                <div className="text-[11px] text-[#94A3B8] truncate">
                  Tra cứu Từ vựng • Ngữ pháp • Kanji
                </div>
              </div>
            </div>

            <div className="flex items-center gap-0.5 shrink-0">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={() => setMessages([WELCOME_MSG])}
                  className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#1E293B] hover:bg-[#FAF8F5] transition cursor-pointer"
                  title="Làm mới hội thoại"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setExpanded((e) => !e)}
                className="hidden sm:inline-flex p-1.5 rounded-lg text-[#94A3B8] hover:text-[#1E293B] hover:bg-[#FAF8F5] transition cursor-pointer"
                title={expanded ? 'Thu nhỏ khung chat' : 'Phóng to khung chat'}
                aria-label={expanded ? 'Thu nhỏ khung chat' : 'Phóng to khung chat'}
              >
                {expanded ? (
                  <Minimize2 className="w-3.5 h-3.5" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#1E293B] hover:bg-[#FAF8F5] transition cursor-pointer"
                title="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Stream (Clean, flat — no double-nested boxes) */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-5 bg-white chat-slim-scroll"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={msg.role === 'user' ? 'flex justify-end' : 'space-y-3'}
              >
                {msg.role === 'user' ? (
                  <div className="max-w-[82%] px-3.5 py-2 rounded-2xl rounded-br-sm bg-[#1E293B] text-white text-xs sm:text-[13px] leading-relaxed">
                    {msg.text}
                  </div>
                ) : (
                  <div className="space-y-3 text-xs sm:text-[13px] text-[#334155]">
                    <p className="text-[#475569] leading-relaxed">{msg.text}</p>

                    {/* Quick Suggestions */}
                    {(msg.id === 'welcome' || msg.answer?.suggestions) && (
                      <div className="flex flex-wrap gap-1.5">
                        {(msg.answer?.suggestions ?? QUICK_PROMPTS).map((prompt) => (
                          <button
                            key={prompt}
                            type="button"
                            onClick={() => sendQuestion(prompt)}
                            className="text-xs font-medium px-3 py-1.5 rounded-full bg-[#FAF8F5] hover:bg-[#F1EDE6] text-[#334155] border border-[#E7E2D8] transition cursor-pointer"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Rich Results */}
                    {msg.answer && (
                      <div className="space-y-3">
                        {/* 1. Grammar Hits */}
                        {msg.answer.grammarHits.length > 0 && (
                          <div className="space-y-2">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                              Ngữ pháp
                            </div>
                            <div className="space-y-2">
                              {msg.answer.grammarHits.map((hit, idx) => (
                                <div
                                  key={idx}
                                  className="rounded-xl bg-[#FAF8F5] p-3 space-y-1.5"
                                >
                                  <div className="font-jp font-bold text-[#1E293B] text-[13px]">
                                    {hit.point.pattern}
                                  </div>
                                  <div className="font-semibold text-[#D94F3D] text-xs">
                                    {hit.point.meaning}
                                  </div>
                                  {hit.point.explanation && (
                                    <p className="text-xs text-[#475569] leading-relaxed">
                                      {hit.point.explanation}
                                    </p>
                                  )}
                                  {hit.point.note && (
                                    <div className="rounded-lg bg-[#FFFBEB] px-2.5 py-1.5 text-[11px] text-[#92400E] flex items-start gap-1.5">
                                      <AlertCircle className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                                      <span>{hit.point.note}</span>
                                    </div>
                                  )}
                                  {hit.point.examples?.[0] && (
                                    <div className="pt-1.5 border-t border-[#ECE7DD] flex items-start justify-between gap-2">
                                      <div className="min-w-0">
                                        <div className="font-jp text-xs font-semibold text-[#1E293B]">
                                          {hit.point.examples[0].japanese}
                                        </div>
                                        <div className="text-[11px] text-[#64748B]">
                                          {hit.point.examples[0].vietnamese}
                                        </div>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => speakJapanese(hit.point.examples![0].japanese)}
                                        className="p-1.5 rounded-lg hover:bg-black/5 text-[#475569] hover:text-[#1E293B] shrink-0 cursor-pointer"
                                        title="Nghe ví dụ"
                                      >
                                        <Volume2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onNavigateToLesson(hit.topicId, hit.lessonId, 'grammar')
                                      setOpen(false)
                                    }}
                                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2B3A67] hover:text-[#D94F3D] cursor-pointer"
                                  >
                                    {hit.topicTitle} • {hit.lessonTitle}
                                    <ArrowUpRight className="w-3 h-3" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 2. Comparison Tables */}
                        {msg.answer.tableHits.length > 0 && (
                          <div className="space-y-2">
                            {msg.answer.tableHits.map((hit, idx) => (
                              <div
                                key={idx}
                                className="rounded-xl bg-[#FAF8F5] overflow-hidden"
                              >
                                <div className="px-3 py-2 text-xs font-bold text-[#92400E] bg-[#FAF3E8]">
                                  {hit.table.title}
                                </div>
                                <div className="divide-y divide-[#EFECE6] text-xs">
                                  {hit.matchedRows.map(([c1, c2], rIdx) => (
                                    <div key={rIdx} className="px-3 py-2">
                                      <div className="font-jp font-semibold text-[#1E293B]">{c1}</div>
                                      <div className="font-jp text-[#475569] mt-0.5">{c2}</div>
                                    </div>
                                  ))}
                                </div>
                                <div className="px-3 py-2 border-t border-[#EFECE6]">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onNavigateToLesson(hit.topicId, hit.lessonId, 'grammar')
                                      setOpen(false)
                                    }}
                                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2B3A67] hover:text-[#D94F3D] cursor-pointer"
                                  >
                                    Mở tại {hit.topicTitle} • {hit.lessonTitle}
                                    <ArrowUpRight className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* 3. Vocab Hits */}
                        {msg.answer.vocabHits.length > 0 && (
                          <div className="space-y-1.5">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                              Từ vựng
                            </div>
                            <div
                              className={`grid gap-2 ${
                                expanded ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                              }`}
                            >
                              {msg.answer.vocabHits.map((hit, idx) => {
                                const { cleanHiragana, romaji } = getVocabReadings(
                                  hit.item.kanji,
                                  hit.item.hiragana,
                                )
                                return (
                                  <div
                                    key={idx}
                                    className="rounded-xl bg-[#FAF8F5] px-3 py-2.5 flex items-start justify-between gap-2"
                                  >
                                    <div className="min-w-0">
                                      <div className="flex items-baseline gap-1.5 flex-wrap">
                                        <span className="font-jp font-bold text-sm text-[#1E293B]">
                                          {hit.item.kanji}
                                        </span>
                                        {cleanHiragana && cleanHiragana !== hit.item.kanji && (
                                          <span className="font-jp text-xs text-[#64748B]">
                                            {cleanHiragana}
                                          </span>
                                        )}
                                        {romaji && (
                                          <span className="text-[11px] text-[#94A3B8]">
                                            {romaji}
                                          </span>
                                        )}
                                      </div>
                                      <div className="text-xs font-semibold text-[#D94F3D] mt-0.5">
                                        {hit.item.meaning}
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          onNavigateToLesson(hit.topicId, hit.lessonId, 'vocab')
                                          setOpen(false)
                                        }}
                                        className="inline-flex items-center gap-0.5 text-[11px] text-[#64748B] hover:text-[#2B3A67] mt-1 cursor-pointer"
                                      >
                                        {hit.topicTitle} • {hit.lessonTitle}
                                        <ArrowUpRight className="w-3 h-3" />
                                      </button>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => speakJapanese(cleanHiragana || hit.item.kanji)}
                                      className="p-1.5 rounded-lg hover:bg-black/5 text-[#475569] hover:text-[#1E293B] shrink-0 cursor-pointer"
                                      title="Nghe phát âm"
                                    >
                                      <Volume2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        )}

                        {/* 4. Kanji Hits */}
                        {msg.answer.kanjiHits.length > 0 && (
                          <div className="space-y-1.5">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                              Kanji
                            </div>
                            <div
                              className={`grid gap-2 ${
                                expanded ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                              }`}
                            >
                              {msg.answer.kanjiHits.map((hit, idx) => (
                                <div
                                  key={idx}
                                  className="rounded-xl bg-[#FAF8F5] p-2.5 flex items-center gap-3"
                                >
                                  <div className="w-11 h-11 rounded-lg bg-white flex items-center justify-center font-jp text-2xl font-bold text-[#1E293B] shrink-0">
                                    {hit.item.kanji}
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-[#2B3A67] text-white leading-none">
                                        {hit.item.hanViet}
                                      </span>
                                      <span className="text-xs font-bold text-[#D94F3D] truncate">
                                        {hit.item.meaning}
                                      </span>
                                    </div>
                                    <div className="font-jp text-[11px] text-[#64748B] truncate mt-0.5">
                                      {hit.item.onyomi} • {hit.item.kunyomi}
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        onNavigateToKanji(hit.topicId)
                                        setOpen(false)
                                      }}
                                      className="inline-flex items-center gap-0.5 text-[11px] text-[#2B3A67] hover:text-[#D94F3D] mt-0.5 font-medium cursor-pointer"
                                    >
                                      {hit.deckTitle}
                                      <ArrowUpRight className="w-3 h-3" />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Clean Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#EFECE6] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi từ vựng, ngữ pháp, Kanji..."
              className="flex-1 px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-transparent focus:border-[#CBD5E1] focus:bg-white focus:outline-none text-xs sm:text-sm text-[#1E293B] transition"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2 rounded-xl bg-[#1E293B] hover:bg-[#0F172A] disabled:opacity-30 text-white transition cursor-pointer disabled:cursor-default shrink-0"
              title="Gửi"
              aria-label="Gửi"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Chat Bubble Trigger */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Đóng hỏi đáp' : 'Mở hỏi đáp Nihongo'}
        title={open ? 'Đóng' : 'Hỏi đáp kiến thức'}
        className={`fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full shadow-[0_8px_24px_rgba(30,41,59,0.2)] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${
          open
            ? 'bg-[#1E293B] text-white'
            : 'bg-[#D94F3D] hover:bg-[#C24130] text-white shadow-[0_8px_24px_rgba(217,79,61,0.32)]'
        }`}
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
      </button>
    </>
  )
}
