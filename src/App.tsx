import { useEffect, useMemo, useRef, useState } from 'react'
import { Type } from 'lucide-react'
import { BUILTIN_TOPICS } from './data/registry'
import { BUILTIN_KANJI_DECKS } from './data/kanji/registry'
import type { GoogleUser } from './types/auth'
import type { LearningProgress, Lesson, Topic, VocabItem } from './types/vocab'
import type { KanjiDeck, KanjiItem, KanjiProgress } from './types/kanji'
import {
  isSupabaseConfigured,
  mapSupabaseUser,
  signInWithGoogleSupabase,
  signOutSupabase,
  supabase,
} from './lib/supabase'
import { fetchCloudLearningData, saveCloudLearningData } from './utils/cloudSync'
import { fetchCloudCatalog } from './utils/catalogSync'
import {
  applyFontScaleToDocument,
  applyThemeToDocument,
  clampFontScale,
  loadCustomKanjiDecks,
  loadCustomTopics,
  loadDisplaySettings,
  loadKanjiProgress,
  loadProgress,
  loadTheme,
  saveCustomKanjiDecks,
  saveCustomTopics,
  saveDisplaySettings,
  saveKanjiProgress,
  saveProgress,
  saveTheme,
  type DisplaySettings,
  type ThemeMode,
} from './utils/storage'
import { loadSavedUser, saveUser } from './utils/googleAuth'
import {
  isKnownRoutePath,
  parseRouteFromUrl,
  syncUrlWithRoute,
  type LessonTab,
} from './utils/urlState'
import { Sidebar, type AppSection, type CloudSyncStatus } from './components/Sidebar'
import { Header } from './components/Header'
import { TopicDashboard } from './components/TopicDashboard'
import { TopicDetail, type TopicView } from './components/TopicDetail'
import { LessonWorkspace } from './components/LessonWorkspace'
import { HiraKataStudio } from './components/HiraKataStudio'
import { KanjiStudio } from './components/KanjiStudio'
import { GrammarPractice } from './components/GrammarPractice'
import { GoogleAuthModal } from './components/GoogleAuthModal'
import { NotFoundView } from './components/ErrorScreens'
import { NetworkStatus } from './components/NetworkStatus'
import { SenseiChat } from './components/SenseiChat'
import {
  getPreferredVoice,
  setPreferredVoice,
  type JapaneseVoiceId,
} from './utils/speech'
import {
  AddLessonModal,
  AddVocabModal,
} from './components/AddContentModal'

const ENABLE_SENSEI_CHAT = false

export function App() {
  const initialRoute = useMemo(() => parseRouteFromUrl(), [])
  const [section, setSection] = useState<AppSection>(initialRoute.section)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [user, setUser] = useState<GoogleUser | null>(() =>
    isSupabaseConfigured ? null : loadSavedUser(),
  )
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>('idle')

  const userId = user?.id ?? null
  const isCloudUser = Boolean(isSupabaseConfigured && user && !user.isDemo)
  const cloudHydratedRef = useRef(false)

  const [customTopics, setCustomTopics] = useState<Topic[]>(() =>
    loadCustomTopics(userId),
  )
  const [progress, setProgress] = useState<LearningProgress>(() =>
    loadProgress(userId),
  )
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(
    initialRoute.topicId,
  )
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(
    initialRoute.lessonId,
  )
  const [activeLessonTab, setActiveLessonTab] = useState<LessonTab>(initialRoute.tab)
  const [topicView, setTopicView] = useState<TopicView>('lessons')

  const [customKanjiDecks, setCustomKanjiDecks] = useState<KanjiDeck[]>(() =>
    loadCustomKanjiDecks(userId),
  )
  const [kanjiProgress, setKanjiProgress] = useState<KanjiProgress>(() =>
    loadKanjiProgress(userId),
  )

  const [showAddLesson, setShowAddLesson] = useState(false)
  const [showAddVocab, setShowAddVocab] = useState(false)
  const [displaySettings, setDisplaySettings] = useState<DisplaySettings>(() =>
    loadDisplaySettings(),
  )
  const [voice, setVoice] = useState<JapaneseVoiceId>(() => getPreferredVoice())
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme())

  const handleToggleVoice = () => {
    const next: JapaneseVoiceId = voice === 'nanami' ? 'keita' : 'nanami'
    setVoice(next)
    setPreferredVoice(next)
  }

  const handleSelectVoice = (next: JapaneseVoiceId) => {
    setVoice(next)
    setPreferredVoice(next)
  }

  const handleChangeFontScale = (nextScale: number) => {
    setDisplaySettings((prev) => ({
      ...prev,
      fontScale: clampFontScale(nextScale),
    }))
  }

  const handleToggleRomaji = () => {
    setDisplaySettings((prev) => ({
      ...prev,
      showRomaji: !prev.showRomaji,
    }))
  }

  useEffect(() => {
    applyThemeToDocument(theme)
    saveTheme(theme)
  }, [theme])

  useEffect(() => {
    applyFontScaleToDocument(displaySettings.fontScale)
    saveDisplaySettings(displaySettings)
  }, [displaySettings])

  // Keep URL synced with current section / topic / lesson / tab so Reload preserves location
  // and scroll back to top whenever navigating to another page/lesson/tab
  const isFirstUrlSyncRef = useRef(true)
  useEffect(() => {
    const isInitial = isFirstUrlSyncRef.current
    syncUrlWithRoute(
      {
        section,
        topicId: selectedTopicId,
        lessonId: selectedLessonId,
        tab: activeLessonTab,
      },
      isInitial,
    )
    if (!isInitial) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
    isFirstUrlSyncRef.current = false
  }, [section, selectedTopicId, selectedLessonId, activeLessonTab])

  // Support browser Back / Forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setUnknownPath(!isKnownRoutePath())
      const next = parseRouteFromUrl()
      setSection(next.section)
      setSelectedTopicId(next.topicId)
      setSelectedLessonId(next.lessonId)
      setActiveLessonTab(next.tab)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  // Listen to Supabase Auth session (handles Google OAuth redirect automatically)
  useEffect(() => {
    if (!supabase) return

    let active = true
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      if (data.session?.user) {
        setUser(mapSupabaseUser(data.session.user))
      }
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(mapSupabaseUser(session.user))
      } else {
        setUser(null)
        cloudHydratedRef.current = false
        setSyncStatus('idle')
      }
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  // Load local or cloud data whenever user changes
  useEffect(() => {
    if (isCloudUser && userId) {
      let cancelled = false
      cloudHydratedRef.current = false
      setSyncStatus('syncing')

      fetchCloudLearningData(userId).then(async (cloud) => {
        if (cancelled) return
        if (cloud) {
          setProgress(cloud.vocab_progress)
          setKanjiProgress(cloud.kanji_progress)
          setCustomTopics(cloud.custom_topics)
          setCustomKanjiDecks(cloud.custom_kanji_decks)
          cloudHydratedRef.current = true
          setSyncStatus('synced')
        } else {
          // First-time Google sign-in: migrate existing local progress up to Supabase
          const initialPayload = {
            vocab_progress: loadProgress(null),
            kanji_progress: loadKanjiProgress(null),
            custom_topics: loadCustomTopics(null),
            custom_kanji_decks: loadCustomKanjiDecks(null),
          }
          setProgress(initialPayload.vocab_progress)
          setKanjiProgress(initialPayload.kanji_progress)
          setCustomTopics(initialPayload.custom_topics)
          setCustomKanjiDecks(initialPayload.custom_kanji_decks)
          const ok = await saveCloudLearningData(userId, initialPayload)
          if (!cancelled) {
            cloudHydratedRef.current = true
            setSyncStatus(ok ? 'synced' : 'local')
          }
        }
      })

      return () => {
        cancelled = true
      }
    }

    cloudHydratedRef.current = false
    setProgress(loadProgress(userId))
    setCustomTopics(loadCustomTopics(userId))
    setKanjiProgress(loadKanjiProgress(userId))
    setCustomKanjiDecks(loadCustomKanjiDecks(userId))
    setSyncStatus('local')
  }, [userId, isCloudUser])

  // Always save locally as fast cache
  useEffect(() => {
    saveProgress(progress, userId)
  }, [progress, userId])

  useEffect(() => {
    saveCustomTopics(customTopics, userId)
  }, [customTopics, userId])

  useEffect(() => {
    saveKanjiProgress(kanjiProgress, userId)
  }, [kanjiProgress, userId])

  useEffect(() => {
    saveCustomKanjiDecks(customKanjiDecks, userId)
  }, [customKanjiDecks, userId])

  // Debounced sync to Supabase PostgreSQL for authenticated Google users
  useEffect(() => {
    if (!isCloudUser || !userId || !cloudHydratedRef.current) return
    setSyncStatus('syncing')
    const timer = window.setTimeout(async () => {
      const ok = await saveCloudLearningData(userId, {
        vocab_progress: progress,
        kanji_progress: kanjiProgress,
        custom_topics: customTopics,
        custom_kanji_decks: customKanjiDecks,
      })
      setSyncStatus(ok ? 'synced' : 'local')
    }, 600)
    return () => window.clearTimeout(timer)
  }, [isCloudUser, userId, progress, kanjiProgress, customTopics, customKanjiDecks])

  const handleOpenLogin = async () => {
    if (isSupabaseConfigured) {
      await signInWithGoogleSupabase()
    } else {
      setShowLoginModal(true)
    }
  }

  const handleDemoLogin = (demoUser: GoogleUser) => {
    saveUser(demoUser)
    setUser(demoUser)
  }

  const handleLogout = async () => {
    if (isCloudUser) {
      await signOutSupabase()
    }
    saveUser(null)
    setUser(null)
    cloudHydratedRef.current = false
  }

  const [catalogTopics, setCatalogTopics] = useState<Topic[]>(BUILTIN_TOPICS)
  const [catalogKanjiDecks, setCatalogKanjiDecks] = useState<KanjiDeck[]>(BUILTIN_KANJI_DECKS)

  // Hydrate topics, lessons, and Kanji decks from Supabase PostgreSQL (falls back seamlessly to bundled data)
  useEffect(() => {
    let active = true
    fetchCloudCatalog().then((cloud) => {
      if (!active || !cloud) return
      if (cloud.topics.length > 0) setCatalogTopics(cloud.topics)
      if (cloud.kanjiDecks.length > 0) setCatalogKanjiDecks(cloud.kanjiDecks)
    })
    return () => {
      active = false
    }
  }, [])

  const allTopics = useMemo(
    () => [...catalogTopics, ...customTopics],
    [catalogTopics, customTopics],
  )

  const allKanjiDecks = useMemo(
    () => [...catalogKanjiDecks, ...customKanjiDecks],
    [catalogKanjiDecks, customKanjiDecks],
  )

  const activeTopic = useMemo(
    () => allTopics.find((t) => t.id === selectedTopicId) ?? null,
    [allTopics, selectedTopicId],
  )

  const activeLesson = useMemo(
    () => activeTopic?.lessons.find((l) => l.id === selectedLessonId) ?? null,
    [activeTopic, selectedLessonId],
  )

  const [unknownPath, setUnknownPath] = useState<boolean>(() => !isKnownRoutePath())

  const goHomeClean = () => {
    setUnknownPath(false)
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.history.replaceState(null, '', '/')
    }
    setSection('vocab')
    setSelectedTopicId(null)
    setSelectedLessonId(null)
    setActiveLessonTab('vocab')
    setTopicView('lessons')
  }

  // Track last studied lesson for 1-click "Tiếp tục học" on Home & Topic views
  useEffect(() => {
    if (section !== 'vocab' || !selectedTopicId || !selectedLessonId) return
    setProgress((prev) => {
      if (
        prev.lastStudied?.topicId === selectedTopicId &&
        prev.lastStudied?.lessonId === selectedLessonId
      ) {
        return prev
      }
      return {
        ...prev,
        lastStudied: {
          topicId: selectedTopicId,
          lessonId: selectedLessonId,
          timestamp: Date.now(),
        },
      }
    })
  }, [section, selectedTopicId, selectedLessonId])

  const isTopicNotFound = Boolean(
    section === 'vocab' && selectedTopicId && !activeTopic,
  )
  const isLessonNotFound = Boolean(
    section === 'vocab' && activeTopic && !activeTopic.isKanaStudio && selectedLessonId && !activeLesson,
  )

  const handleToggleMastered = (vocabId: string, value?: boolean) => {
    setProgress((prev) => ({
      ...prev,
      mastered: {
        ...prev.mastered,
        [vocabId]: value !== undefined ? value : !prev.mastered[vocabId],
      },
    }))
  }

  const handleToggleBookmark = (vocabId: string) => {
    setProgress((prev) => ({
      ...prev,
      bookmarked: {
        ...prev.bookmarked,
        [vocabId]: !prev.bookmarked[vocabId],
      },
    }))
  }

  const handleToggleKanjiMastered = (kanjiId: string, value?: boolean) => {
    setKanjiProgress((prev) => ({
      ...prev,
      mastered: {
        ...prev.mastered,
        [kanjiId]: value !== undefined ? value : !prev.mastered[kanjiId],
      },
    }))
  }

  const handleToggleKanjiBookmark = (kanjiId: string) => {
    setKanjiProgress((prev) => ({
      ...prev,
      bookmarked: {
        ...prev.bookmarked,
        [kanjiId]: !prev.bookmarked[kanjiId],
      },
    }))
  }

  const handleAddCustomKanji = (newItem: KanjiItem) => {
    setCustomKanjiDecks((prev) => {
      const customId = 'kanji-custom-deck'
      const existing = prev.find((d) => d.id === customId)
      if (existing) {
        return prev.map((d) =>
          d.id === customId ? { ...d, items: [newItem, ...d.items] } : d,
        )
      }
      return [
        ...prev,
        {
          id: customId,
          title: 'Bộ Kanji Mở Rộng (Tự thêm)',
          level: 'Custom',
          description: 'Các chữ Kanji bạn tự thêm vào để mở rộng việc học.',
          accentColor: '#D94F3D',
          isCustom: true,
          items: [newItem],
        },
      ]
    })
  }

  const handleDeleteCustomTopic = (topicId: string) => {
    setCustomTopics((prev) => prev.filter((t) => t.id !== topicId))
    if (selectedTopicId === topicId) {
      setSelectedTopicId(null)
      setSelectedLessonId(null)
    }
  }

  const handleImportTopics = (imported: Topic[]) => {
    setCustomTopics((prev) => {
      const existingIds = new Set(prev.map((t) => t.id))
      const deduped = imported.map((t) =>
        existingIds.has(t.id) ? { ...t, id: `${t.id}-${Date.now()}` } : t,
      )
      return [...prev, ...deduped]
    })
    alert(`Đã nhập thành công ${imported.length} chủ đề mới!`)
  }

  const handleExportTopics = () => {
    const sample = customTopics.length > 0 ? customTopics : [BUILTIN_TOPICS[0]]
    const blob = new Blob([JSON.stringify(sample, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'nihongo-topics-export.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleAddLessonToCustomTopic = (lesson: Lesson) => {
    if (!activeTopic?.isCustom) return
    setCustomTopics((prev) =>
      prev.map((t) =>
        t.id === activeTopic.id ? { ...t, lessons: [...t.lessons, lesson] } : t,
      ),
    )
  }

  const handleAddVocabToCustomLesson = (vocab: VocabItem) => {
    if (!activeTopic?.isCustom || !activeLesson) return
    setCustomTopics((prev) =>
      prev.map((t) =>
        t.id === activeTopic.id
          ? {
              ...t,
              lessons: t.lessons.map((l) =>
                l.id === activeLesson.id ? { ...l, vocab: [...l.vocab, vocab] } : l,
              ),
            }
          : t,
      ),
    )
  }

  return (
    <div className="min-h-screen flex bg-transparent">
      {/* Left Sidebar */}
      <Sidebar
        section={section}
        user={user}
        syncStatus={syncStatus}
        topics={allTopics}
        kanjiDecks={allKanjiDecks}
        selectedTopicId={selectedTopicId}
        topicGrammarOpen={section === 'vocab' && !selectedLessonId && topicView === 'grammar-summary'}
        progress={progress}
        kanjiProgress={kanjiProgress}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onOpenMobile={() => setMobileMenuOpen(true)}
        onGoHome={goHomeClean}
        onOpenGrammarPractice={(topicId = null) => {
          setUnknownPath(false)
          setSection('grammar-practice')
          setSelectedTopicId(topicId)
          setSelectedLessonId(null)
          setActiveLessonTab('vocab')
          setTopicView('lessons')
        }}
        onSelectTopicVocab={(id) => {
          setUnknownPath(false)
          if (window.location.pathname !== '/') window.history.replaceState(null, '', '/')
          setSection('vocab')
          setSelectedTopicId(id)
          setSelectedLessonId(null)
          setActiveLessonTab('vocab')
          setTopicView('lessons')
        }}
        onSelectTopicGrammar={(id) => {
          setUnknownPath(false)
          if (window.location.pathname !== '/') window.history.replaceState(null, '', '/')
          setSection('vocab')
          setSelectedTopicId(id)
          setSelectedLessonId(null)
          setActiveLessonTab('vocab')
          setTopicView('grammar-summary')
        }}
        onSelectTopicKanji={(id) => {
          setUnknownPath(false)
          if (window.location.pathname !== '/') window.history.replaceState(null, '', '/')
          setSection('kanji')
          setSelectedTopicId(id)
          setSelectedLessonId(null)
          setTopicView('lessons')
        }}
        onOpenLogin={handleOpenLogin}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        <Header
          section={section}
          activeTopic={activeTopic}
          activeLesson={activeLesson}
          displaySettings={displaySettings}
          voice={voice}
          theme={theme}
          onOpenMobile={() => setMobileMenuOpen(true)}
          onGoHome={goHomeClean}
          onBackToTopic={() => {
            setSection('vocab')
            setSelectedLessonId(null)
            setActiveLessonTab('vocab')
          }}
          onChangeFontScale={handleChangeFontScale}
          onSelectVoice={handleSelectVoice}
          onToggleIllustration={() =>
            setDisplaySettings((prev) => ({
              ...prev,
              showIllustration: !prev.showIllustration,
            }))
          }
          onToggleRomaji={handleToggleRomaji}
          onSelectTheme={setTheme}
        />

        <main className="flex-1">
          {unknownPath || isTopicNotFound || isLessonNotFound ? (
            <NotFoundView
              title={
                isLessonNotFound
                  ? 'Không tìm thấy bài học này'
                  : isTopicNotFound
                    ? 'Không tìm thấy chủ đề này'
                    : 'Không tìm thấy trang (404)'
              }
              description={
                isLessonNotFound
                  ? 'Bài học bạn đang mở không tồn tại trong chủ đề này.'
                  : isTopicNotFound
                    ? 'Chủ đề bạn đang truy cập không tồn tại hoặc đã bị xóa.'
                    : 'Đường dẫn bạn truy cập không hợp lệ. Hãy quay về Trang chủ để tiếp tục học tiếng Nhật.'
              }
              onGoHome={goHomeClean}
              onGoBack={
                isLessonNotFound
                  ? () => {
                      setSelectedLessonId(null)
                      setActiveLessonTab('vocab')
                    }
                  : undefined
              }
            />
          ) : section === 'grammar-practice' ? (
            <GrammarPractice
              topics={allTopics}
              initialTopicId={selectedTopicId}
              mode="studio"
              showRomaji={displaySettings.showRomaji}
              voice={voice}
              onToggleVoice={handleToggleVoice}
              onBack={() => {
                setSection('vocab')
                setSelectedLessonId(null)
              }}
            />
          ) : section === 'kanji' ? (
            <KanjiStudio
              decks={allKanjiDecks}
              topics={allTopics}
              activeTopicId={selectedTopicId}
              progress={kanjiProgress}
              onToggleMastered={handleToggleKanjiMastered}
              onToggleBookmark={handleToggleKanjiBookmark}
              onAddCustomKanji={handleAddCustomKanji}
            />
          ) : !activeTopic ? (
            <TopicDashboard
              topics={allTopics}
              kanjiDecks={allKanjiDecks}
              progress={progress}
              kanjiProgress={kanjiProgress}
              onSelectTopic={(id) => {
                setSelectedTopicId(id)
                setSelectedLessonId(null)
                setTopicView('lessons')
              }}
              onContinueLesson={(topicId, lessonId) => {
                setUnknownPath(false)
                setSection('vocab')
                setSelectedTopicId(topicId)
                setSelectedLessonId(lessonId)
                setActiveLessonTab('vocab')
              }}
              onOpenGrammarPractice={(topicId = null) => {
                setUnknownPath(false)
                setSection('grammar-practice')
                setSelectedTopicId(topicId)
                setSelectedLessonId(null)
              }}
              onOpenKanji={(topicId = null) => {
                setUnknownPath(false)
                setSection('kanji')
                setSelectedTopicId(topicId ?? 'minna-no-nihongo-n5')
                setSelectedLessonId(null)
              }}
              onDeleteCustomTopic={handleDeleteCustomTopic}
              onImportTopics={handleImportTopics}
              onExportTopics={handleExportTopics}
            />
          ) : activeTopic.isKanaStudio ? (
            <HiraKataStudio
              progress={progress}
              showRomaji={displaySettings.showRomaji}
              voice={voice}
              onToggleVoice={handleToggleVoice}
              onToggleRomaji={handleToggleRomaji}
              onToggleMastered={handleToggleMastered}
              onBack={() => setSelectedTopicId(null)}
            />
          ) : !activeLesson ? (
            <TopicDetail
              topic={activeTopic}
              progress={progress}
              showRomaji={displaySettings.showRomaji}
              activeView={topicView}
              onViewChange={setTopicView}
              onBack={() => {
                setSelectedTopicId(null)
                setTopicView('lessons')
              }}
              onSelectLesson={(lessonId) => {
                setSelectedLessonId(lessonId)
                setTopicView('lessons')
              }}
              onOpenGrammarPractice={() => {
                setUnknownPath(false)
                setSection('grammar-practice')
                setSelectedTopicId(activeTopic.id)
                setSelectedLessonId(null)
              }}
              onOpenKanji={() => {
                setUnknownPath(false)
                setSection('kanji')
                setSelectedTopicId(activeTopic.id)
                setSelectedLessonId(null)
              }}
              onAddLesson={activeTopic.isCustom ? () => setShowAddLesson(true) : undefined}
            />
          ) : (
            <LessonWorkspace
              topic={activeTopic}
              lesson={activeLesson}
              activeTab={activeLessonTab}
              onTabChange={setActiveLessonTab}
              progress={progress}
              displaySettings={displaySettings}
              onBackToTopic={() => {
                setSelectedLessonId(null)
                setActiveLessonTab('vocab')
              }}
              onSelectLesson={(lessonId) => {
                setSelectedLessonId(lessonId)
                setActiveLessonTab('vocab')
              }}
              onToggleMastered={handleToggleMastered}
              onToggleBookmark={handleToggleBookmark}
              onAddVocab={activeTopic.isCustom ? () => setShowAddVocab(true) : undefined}
            />
          )}
        </main>

        <footer className="pt-6 pb-24 px-4 text-center text-xs text-[var(--ink-tertiary)]">
          Nihongo Studio
        </footer>
      </div>

      {/* Quick Romaji Toggle Button (bottom-right, touch-friendly for iPad) */}
      {!(section === 'vocab' && activeLesson && activeLessonTab === 'word-search') && (
        <button
          type="button"
          onClick={handleToggleRomaji}
          aria-pressed={displaySettings.showRomaji}
          aria-label={displaySettings.showRomaji ? 'Ẩn phiên âm Romaji' : 'Hiện phiên âm Romaji'}
          title={displaySettings.showRomaji ? 'Romaji đang bật — nhấn để ẩn' : 'Romaji đang tắt — nhấn để hiện'}
          style={{
            bottom: `calc(${ENABLE_SENSEI_CHAT ? '5rem' : '1.25rem'} + env(safe-area-inset-bottom, 0px))`,
            right: 'calc(1.25rem + env(safe-area-inset-right, 0px))',
          }}
          className={`fixed z-40 h-11 min-w-[116px] px-4 rounded-full inline-flex items-center justify-center gap-2 text-sm font-semibold whitespace-nowrap select-none touch-manipulation transition-all duration-150 active:scale-95 cursor-pointer shadow-[var(--shadow-float)] backdrop-blur-xl ${
            displaySettings.showRomaji
              ? 'bg-[var(--ink-primary)] text-[var(--surface-card)] border border-transparent hover:opacity-92'
              : 'bg-[var(--surface-card)]/92 text-[var(--ink-secondary)] border border-[var(--border-default)] hover:text-[var(--ink-primary)]'
          }`}
        >
          <Type className="w-4 h-4 shrink-0" />
          <span>Romaji</span>
          <span
            aria-hidden="true"
            className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
              displaySettings.showRomaji
                ? 'bg-[#22C55E]'
                : 'bg-[var(--ink-tertiary)]/40'
            }`}
          />
        </button>
      )}

      {/* Floating Knowledge Chatbox (temporarily hidden via ENABLE_SENSEI_CHAT) */}
      {ENABLE_SENSEI_CHAT && (
        <SenseiChat
          topics={allTopics}
          kanjiDecks={allKanjiDecks}
          onNavigateToLesson={(topicId, lessonId, tab = 'vocab') => {
            setUnknownPath(false)
            setSection('vocab')
            setSelectedTopicId(topicId)
            setSelectedLessonId(lessonId)
            setActiveLessonTab(tab)
          }}
          onNavigateToKanji={(topicId) => {
            setUnknownPath(false)
            setSection('kanji')
            setSelectedTopicId(topicId ?? 'minna-no-nihongo-n5')
            setSelectedLessonId(null)
          }}
        />
      )}

      {/* Offline / Network Status Overlay & Banner */}
      <NetworkStatus />

      {/* Modals */}
      {showLoginModal && (
        <GoogleAuthModal
          onClose={() => setShowLoginModal(false)}
          onDemoLogin={handleDemoLogin}
        />
      )}
      {showAddLesson && activeTopic?.isCustom && (
        <AddLessonModal
          nextNumber={activeTopic.lessons.length + 1}
          onClose={() => setShowAddLesson(false)}
          onSave={handleAddLessonToCustomTopic}
        />
      )}
      {showAddVocab && activeTopic?.isCustom && activeLesson && (
        <AddVocabModal
          defaultGrammar={activeLesson.grammar[0]?.pattern}
          onClose={() => setShowAddVocab(false)}
          onSave={handleAddVocabToCustomLesson}
        />
      )}
    </div>
  )
}

export default App
