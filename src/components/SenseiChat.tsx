import { useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Languages,
  MessageCircle,
  Send,
  Sparkles,
  Trash2,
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
  text: 'Xin chào! Mình là Trợ lý Nihongo. Bạn có thể hỏi bất kỳ từ vựng, chữ Kanji, trợ từ, mẫu ngữ pháp hay bảng quy tắc nào có trong toàn bộ app (Minna N5, Marugoto A1, Số đếm, JN5V_HCM26_08).',
}

export function SenseiChat({
  topics,
  kanjiDecks,
  onNavigateToLesson,
  onNavigateToKanji,
}: SenseiChatProps) {
  const [open, setOpen] = useState(false)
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
  }, [messages, open])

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

  const handleClear = () => {
    setMessages([WELCOME_MSG])
  }

  return (
    <>
      {/* Chat Window */}
      {open && (
        <section
          aria-label="Trợ lý hỏi đáp Nihongo"
          className="fixed bottom-20 right-4 sm:right-5 z-40 w-[calc(100vw-2rem)] sm:w-[400px] h-[540px] max-h-[78vh] rounded-2xl bg-white border border-[#E7E2D8] shadow-[0_18px_50px_rgba(30,41,59,0.16)] flex flex-col overflow-hidden"
          style={{ animation: 'selectMenuIn 180ms cubic-bezier(0.16, 1, 0.3, 1)' }}
        >
          {/* Header */}
          <div className="px-4 py-3 bg-[#2B3A67] text-white flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-[#FDE68A]" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold leading-tight truncate">Trợ lý Nihongo</div>
                <div className="text-[11px] text-white/75 truncate">
                  Hỏi đáp Từ vựng • Ngữ pháp • Kanji
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition cursor-pointer"
                  title="Xóa lịch sử chat"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition cursor-pointer"
                title="Đóng chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-3.5 py-4 space-y-3.5 bg-[#FAF8F5]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#2B3A67] text-white rounded-br-md'
                      : 'bg-white border border-[#E7E2D8] text-[#1E293B] rounded-bl-md shadow-2xs space-y-2.5'
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Quick Suggestions on Welcome or No-Hit */}
                  {(msg.id === 'welcome' || msg.answer?.suggestions) && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(msg.answer?.suggestions ?? QUICK_PROMPTS).map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => sendQuestion(prompt)}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FAF8F5] hover:bg-[#EEF2FF] text-[#2B3A67] border border-[#E2DCD0] hover:border-[#C7D2FE] transition cursor-pointer"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Rich Results */}
                  {msg.answer && (
                    <div className="space-y-2.5">
                      {/* 1. Grammar Hits */}
                      {msg.answer.grammarHits.length > 0 && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#2B3A67]">
                            <GraduationCap className="w-3.5 h-3.5" />
                            Ngữ pháp
                          </div>
                          {msg.answer.grammarHits.map((hit, idx) => (
                            <div
                              key={idx}
                              className="rounded-xl bg-[#FAF8F5] border border-[#EDE8DF] p-2.5 space-y-1.5"
                            >
                              <div className="font-jp font-bold text-[#2B3A67] text-xs">
                                {hit.point.pattern}
                              </div>
                              <div className="font-semibold text-[#D94F3D] text-xs">
                                {hit.point.meaning}
                              </div>
                              {hit.point.explanation && (
                                <p className="text-[11px] text-[#475569] leading-snug">
                                  {hit.point.explanation}
                                </p>
                              )}
                              {hit.point.note && (
                                <div className="rounded-lg bg-[#FFFBEB] border border-[#FDE68A] px-2 py-1.5 text-[11px] text-[#92400E] flex items-start gap-1.5">
                                  <AlertCircle className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                                  <span>{hit.point.note}</span>
                                </div>
                              )}
                              {hit.point.examples?.[0] && (
                                <div className="pt-1 border-t border-[#EAE5DC] flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <div className="font-jp text-[11px] font-semibold text-[#1E293B]">
                                      {hit.point.examples[0].japanese}
                                    </div>
                                    <div className="text-[11px] text-[#64748B]">
                                      {hit.point.examples[0].vietnamese}
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => speakJapanese(hit.point.examples![0].japanese)}
                                    className="p-1 rounded-lg bg-white border border-[#E2DCD0] text-[#2B3A67] hover:text-[#D94F3D] shrink-0 cursor-pointer"
                                    title="Nghe ví dụ"
                                  >
                                    <Volume2 className="w-3 h-3" />
                                  </button>
                                </div>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  onNavigateToLesson(hit.topicId, hit.lessonId, 'grammar')
                                  setOpen(false)
                                }}
                                className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#2B3A67] hover:text-[#D94F3D] cursor-pointer"
                              >
                                {hit.topicTitle} • {hit.lessonTitle}
                                <ArrowUpRight className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* 2. Comparison Tables */}
                      {msg.answer.tableHits.length > 0 && (
                        <div className="space-y-2">
                          {msg.answer.tableHits.map((hit, idx) => (
                            <div
                              key={idx}
                              className="rounded-xl bg-[#FAF8F5] border border-[#EDE8DF] overflow-hidden"
                            >
                              <div className="px-2.5 py-1.5 bg-[#FAF3E8] border-b border-[#EFE2CE] text-[11px] font-bold text-[#92400E]">
                                {hit.table.title}
                              </div>
                              <div className="divide-y divide-[#EFECE6] text-[11px]">
                                {hit.matchedRows.map(([c1, c2], rIdx) => (
                                  <div key={rIdx} className="px-2.5 py-1.5">
                                    <div className="font-jp font-semibold text-[#1E293B]">{c1}</div>
                                    <div className="font-jp text-[#475569]">{c2}</div>
                                  </div>
                                ))}
                              </div>
                              <div className="px-2.5 py-1.5 border-t border-[#EFECE6]">
                                <button
                                  type="button"
                                  onClick={() => {
                                    onNavigateToLesson(hit.topicId, hit.lessonId, 'grammar')
                                    setOpen(false)
                                  }}
                                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#2B3A67] hover:text-[#D94F3D] cursor-pointer"
                                >
                                  Xem đầy đủ tại {hit.topicTitle} • {hit.lessonTitle}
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
                          <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#065F46]">
                            <BookOpen className="w-3.5 h-3.5" />
                            Từ vựng
                          </div>
                          {msg.answer.vocabHits.map((hit, idx) => {
                            const { cleanHiragana, romaji } = getVocabReadings(
                              hit.item.kanji,
                              hit.item.hiragana,
                            )
                            return (
                              <div
                                key={idx}
                                className="rounded-xl bg-[#FAF8F5] border border-[#EDE8DF] px-2.5 py-2 flex items-start justify-between gap-2"
                              >
                                <div className="min-w-0">
                                  <div className="flex items-baseline gap-1.5 flex-wrap">
                                    <span className="font-jp font-bold text-sm text-[#1E293B]">
                                      {hit.item.kanji}
                                    </span>
                                    {cleanHiragana && cleanHiragana !== hit.item.kanji && (
                                      <span className="font-jp text-[11px] text-[#64748B]">
                                        {cleanHiragana}
                                      </span>
                                    )}
                                    {romaji && (
                                      <span className="text-[10px] text-[#94A3B8]">({romaji})</span>
                                    )}
                                  </div>
                                  <div className="text-xs font-semibold text-[#D94F3D]">
                                    {hit.item.meaning}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onNavigateToLesson(hit.topicId, hit.lessonId, 'vocab')
                                      setOpen(false)
                                    }}
                                    className="inline-flex items-center gap-0.5 text-[10px] text-[#64748B] hover:text-[#2B3A67] mt-0.5 cursor-pointer"
                                  >
                                    {hit.topicTitle} • {hit.lessonTitle}
                                    <ArrowUpRight className="w-2.5 h-2.5" />
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => speakJapanese(cleanHiragana || hit.item.kanji)}
                                  className="p-1.5 rounded-lg bg-white border border-[#E2DCD0] text-[#2B3A67] hover:text-[#D94F3D] shrink-0 cursor-pointer"
                                  title="Nghe phát âm"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )
                          })}
                        </div>
                      )}

                      {/* 4. Kanji Hits */}
                      {msg.answer.kanjiHits.length > 0 && (
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#B45309]">
                            <Languages className="w-3.5 h-3.5" />
                            Kanji
                          </div>
                          {msg.answer.kanjiHits.map((hit, idx) => (
                            <div
                              key={idx}
                              className="rounded-xl bg-[#FAF8F5] border border-[#EDE8DF] p-2.5 flex items-start gap-2.5"
                            >
                              <div className="w-11 h-11 rounded-xl bg-white border border-[#E2DCD0] flex items-center justify-center font-jp text-2xl font-bold text-[#1E293B] shrink-0">
                                {hit.item.kanji}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-[#2B3A67] text-white">
                                    {hit.item.hanViet}
                                  </span>
                                  <span className="text-xs font-bold text-[#D94F3D]">
                                    {hit.item.meaning}
                                  </span>
                                </div>
                                <div className="font-jp text-[11px] text-[#475569] mt-0.5">
                                  On: {hit.item.onyomi} • Kun: {hit.item.kunyomi}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onNavigateToKanji(hit.topicId)
                                    setOpen(false)
                                  }}
                                  className="inline-flex items-center gap-0.5 text-[10px] text-[#2B3A67] hover:text-[#D94F3D] mt-0.5 font-semibold cursor-pointer"
                                >
                                  Mở trong {hit.deckTitle}
                                  <ArrowUpRight className="w-2.5 h-2.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-2.5 bg-white border-t border-[#EFECE6] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi từ vựng, ngữ pháp, Kanji..."
              className="flex-1 px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] focus:border-[#2B3A67] focus:bg-white focus:outline-none text-xs sm:text-sm text-[#1E293B]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2.5 rounded-xl bg-[#D94F3D] hover:bg-[#C24130] disabled:opacity-40 text-white transition cursor-pointer disabled:cursor-default shrink-0"
              title="Gửi câu hỏi"
              aria-label="Gửi câu hỏi"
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
        aria-label={open ? 'Đóng trợ lý hỏi đáp' : 'Mở trợ lý hỏi đáp Nihongo'}
        title={open ? 'Đóng trợ lý' : 'Hỏi đáp kiến thức trong app'}
        className={`fixed bottom-5 right-5 z-40 w-13 h-13 rounded-full shadow-[0_8px_24px_rgba(217,79,61,0.35)] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${
          open
            ? 'bg-[#1E293B] text-white shadow-[0_8px_24px_rgba(30,41,59,0.28)]'
            : 'bg-[#D94F3D] hover:bg-[#C24130] text-white'
        }`}
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </>
  )
}
