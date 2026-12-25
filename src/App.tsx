import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  Bell,
  BookA,
  Calculator,
  Code2,
  Grid2x2,
  Home,
  Landmark,
  Moon,
  Search,
  Shield,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { ALL_PYTHON_PROBLEMS, PYTHON_CHAPTERS, PYTHON_SORTING_SUMMARY } from './data/python'
import { ALL_CALCULUS_PROBLEMS, CALCULUS_CHAPTERS } from './data/calculus'
import { ALL_LINALG_PROBLEMS, LINALG_CHAPTERS } from './data/linalg'
import {
  ALL_ENGLISH_QUESTIONS,
  CET4_DICTIONARY,
  COMPLEX_SENTENCES,
  ENGLISH_CHAPTERS,
  GRAMMAR_POINTS,
} from './data/english'
import { XIGAI_DATA } from './data/humanities/xigaiData'
import { MILITARY_DATA } from './data/humanities/militaryData'
import { PythonVisualLabs } from './components/visualizers/PythonVisualLabs'
import { CalculusVisualLabs } from './components/visualizers/CalculusVisualLabs'
import { LinearAlgebraVisualLabs } from './components/visualizers/LinearAlgebraVisualLabs'
import {
  MathSubjectShell,
  type MathTabId,
  type SubjectProgressState,
} from './components/MathSubjectShell'
import {
  EnglishSubjectView,
  type VocabBookEntry,
} from './components/EnglishSubjectView'
import { HumanitiesSubjectView } from './components/HumanitiesSubjectView'
import { ReviewHome, type DailyStudyCard } from './components/ReviewHome'
import { WhuLogo } from './components/WhuLogo'
import { FloatingPomodoroBall } from './components/FloatingPomodoroBall'
import { FeedbackOverlay } from './components/FeedbackOverlay'
import { CommandPalette } from './components/CommandPalette'
import { useGlobalPomodoro } from './utils/pomodoroStore'
import {
  applyThemeToDocument,
  getRankForXp,
  loadFxProfile,
  PROFILE_EVENT_NAME,
  syncBoundXp,
  toggleSoundEnabled,
  toggleThemeMode,
  triggerSakuraRainFx,
  type GamificationProfile,
} from './utils/fxEngine'
import { computeProgressXp } from './utils/progressXp'
import {
  loadScrollPosition,
  loadViewState,
  saveScrollPosition,
  saveViewState,
} from './utils/viewMemory'

type PageKey = 'home' | 'python' | 'calculus' | 'linalg' | 'english' | 'xigai' | 'military'

interface RouteState {
  page: PageKey
  chapterId: number
  tab: MathTabId
}

interface AllStoredData {
  python: SubjectProgressState
  calculus: SubjectProgressState
  linalg: SubjectProgressState
  englishSolved: string[]
  englishBookmarked: string[]
  xigaiSolved: string[]
  xigaiBookmarked: string[]
  xigaiKnownCards: string[]
  militarySolved: string[]
  militaryBookmarked: string[]
  militaryKnownCards: string[]
  englishKnownCards: string[]
  vocabBook: VocabBookEntry[]
}

const STORAGE_KEY = 'whu-review-hub-v3'

const EMPTY_MATH_PROGRESS: SubjectProgressState = {
  masteredKnowledge: [],
  knownFlashcards: [],
  questScores: {},
  solvedProblems: [],
  bookmarkedProblems: [],
}

const DEFAULT_STORE: AllStoredData = {
  python: EMPTY_MATH_PROGRESS,
  calculus: EMPTY_MATH_PROGRESS,
  linalg: EMPTY_MATH_PROGRESS,
  englishSolved: [],
  englishBookmarked: [],
  xigaiSolved: [],
  xigaiBookmarked: [],
  xigaiKnownCards: [],
  militarySolved: [],
  militaryBookmarked: [],
  militaryKnownCards: [],
  englishKnownCards: [],
  vocabBook: [
    {
      word: 'inevitable',
      phonetic: '/ɪnˈevɪtəbl/',
      pos: 'adj.',
      meaning: '不可避免的；必然发生的',
      example: 'Technological change is an inevitable part of modern life.',
      mastered: false,
      addedAt: 1,
    },
    {
      word: 'sustain',
      phonetic: '/səˈsteɪn/',
      pos: 'v.',
      meaning: '维持；支撑；遭受',
      example: 'We must find ways to sustain economic growth without harming nature.',
      mastered: false,
      addedAt: 2,
    },
  ],
}

const VALID_TABS: MathTabId[] = [
  'visual',
  'knowledge',
  'techniques',
  'flashcards',
  'quest',
  'practice',
]

function parseHash(): RouteState {
  const hash = window.location.hash.replace(/^#\/?/, '')
  if (!hash) return { page: 'home', chapterId: 1, tab: 'visual' }
  const parts = hash.split('/')
  const page = parts[0]
  if (page === 'python' || page === 'calculus' || page === 'linalg') {
    const maxCh =
      page === 'python'
        ? PYTHON_CHAPTERS.length
        : page === 'calculus'
          ? CALCULUS_CHAPTERS.length
          : LINALG_CHAPTERS.length
    const p1 = parts[1]
    const p2 = parts[2]
    if (p1 && VALID_TABS.includes(p1 as MathTabId)) {
      return { page, chapterId: 1, tab: p1 as MathTabId }
    }
    const chNum = Math.min(maxCh, Math.max(1, parseInt(p1 || '1', 10) || 1))
    const tab = p2 && VALID_TABS.includes(p2 as MathTabId) ? (p2 as MathTabId) : 'visual'
    return { page, chapterId: chNum, tab }
  }
  if (page === 'english' || page === 'xigai' || page === 'military') {
    return { page, chapterId: 1, tab: 'visual' }
  }
  return { page: 'home', chapterId: 1, tab: 'visual' }
}

function buildHash(r: RouteState): string {
  if (r.page === 'home') return '#/'
  if (r.page === 'english' || r.page === 'xigai' || r.page === 'military') return `#/${r.page}`
  return `#/${r.page}/${r.chapterId}/${r.tab}`
}

function loadStore(): AllStoredData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('whu-review-hub-v2')
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AllStoredData>
      const store: AllStoredData = {
        python: { ...EMPTY_MATH_PROGRESS, ...(parsed.python || {}) },
        calculus: { ...EMPTY_MATH_PROGRESS, ...(parsed.calculus || {}) },
        linalg: { ...EMPTY_MATH_PROGRESS, ...(parsed.linalg || {}) },
        englishSolved: parsed.englishSolved || [],
        englishBookmarked: parsed.englishBookmarked || [],
        xigaiSolved: parsed.xigaiSolved || [],
        xigaiBookmarked: parsed.xigaiBookmarked || [],
        xigaiKnownCards: parsed.xigaiKnownCards || [],
        militarySolved: parsed.militarySolved || [],
        militaryBookmarked: parsed.militaryBookmarked || [],
        militaryKnownCards: parsed.militaryKnownCards || [],
        englishKnownCards: parsed.englishKnownCards || [],
        vocabBook: parsed.vocabBook || DEFAULT_STORE.vocabBook,
      }
      return (
        // 习概选择题库全量升级后，清理旧题库 ID，避免进度与总题数失真
        pruneStaleHumanitiesIds(store)
      )
    }
  } catch {
    // ignore
  }
  return DEFAULT_STORE
}

/**
 * 清理旧版习概题库（20 道）遗留的答题 / 收藏 / 卡片记忆 ID。
 * 只保留当前题库中真实存在的 ID，防止“已答数 > 总题数”。
 */
function pruneStaleHumanitiesIds(store: AllStoredData): AllStoredData {
  const quizIds = new Set(XIGAI_DATA.quizzes.map((q) => q.id))
  const cardIds = new Set(XIGAI_DATA.flashcards.map((f) => f.id))
  return {
    ...store,
    xigaiSolved: store.xigaiSolved.filter((id) => quizIds.has(id)),
    xigaiBookmarked: store.xigaiBookmarked.filter((id) => quizIds.has(id)),
    xigaiKnownCards: store.xigaiKnownCards.filter((id) => cardIds.has(id)),
  }
}

function routeKeyOf(r: RouteState): string {
  if (r.page === 'python' || r.page === 'calculus' || r.page === 'linalg') {
    return `${r.page}:${r.chapterId}:${r.tab}`
  }
  return r.page
}

export function App() {
  const [route, setRoute] = useState<RouteState>(() => {
    const rawHash = window.location.hash.replace(/^#\/?/, '')
    if (rawHash) return parseHash()
    return loadViewState<RouteState>('last-route', { page: 'home', chapterId: 1, tab: 'visual' })
  })
  const [store, setStore] = useState<AllStoredData>(() => loadStore())
  const pomodoro = useGlobalPomodoro()
  const [fxProfile, setFxProfile] = useState<GamificationProfile>(() => loadFxProfile())
  const [cmdOpen, setCmdOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const routeRef = useRef(route)
  routeRef.current = route
  const xpMountedRef = useRef(false)
  const progressXp = useMemo(() => computeProgressXp(store), [store])

  // 将全局 XP 严格同步为各科真实已掌握与已完成进度
  useEffect(() => {
    syncBoundXp(progressXp.totalXp, xpMountedRef.current)
    xpMountedRef.current = true
  }, [progressXp.totalXp])

  // 初始化主题并订阅全局 XP/音效/主题事件 + 绑定 Ctrl+K / ⌘K 快捷键
  useEffect(() => {
    applyThemeToDocument(loadFxProfile().theme)
    const onProfile = (e: Event) => {
      const detail = (e as CustomEvent<GamificationProfile>).detail
      if (detail) setFxProfile(detail)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((v) => !v)
      }
    }
    window.addEventListener(PROFILE_EVENT_NAME, onProfile)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener(PROFILE_EVENT_NAME, onProfile)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  // 同步当前路由到本地记忆与各科最后停留位置
  useEffect(() => {
    saveViewState('last-route', route)
    if (route.page === 'python' || route.page === 'calculus' || route.page === 'linalg') {
      saveViewState(`subject-last:${route.page}`, { chapterId: route.chapterId, tab: route.tab })
    }
    const targetHash = buildHash(route)
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash)
    }
  }, [route])

  // 实时记录滚动位置（节流），返回该页或刷新时精准恢复，同时驱动顶部阅读进度条
  useEffect(() => {
    let timer: number | null = null
    const updateScrollBar = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0
      setScrollProgress(pct)
    }
    const onScroll = () => {
      updateScrollBar()
      if (timer !== null) return
      timer = window.setTimeout(() => {
        timer = null
        saveScrollPosition(routeKeyOf(routeRef.current), window.scrollY)
      }, 180)
    }
    updateScrollBar()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (timer !== null) window.clearTimeout(timer)
    }
  }, [])

  // 切换路由或刷新时恢复目标视图上次的滚动位置
  useEffect(() => {
    const savedY = loadScrollPosition(routeKeyOf(route))
    const raf = window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        window.scrollTo({ top: savedY, behavior: 'instant' as ScrollBehavior })
      }, 40)
    })
    return () => window.cancelAnimationFrame(raf)
  }, [route.page, route.chapterId, route.tab])

  useEffect(() => {
    const onHashChange = () => {
      saveScrollPosition(routeKeyOf(routeRef.current), window.scrollY)
      setRoute(parseHash())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
    } catch {
      // ignore
    }
  }, [store])

  const navigate = (next: RouteState) => {
    saveScrollPosition(routeKeyOf(routeRef.current), window.scrollY)
    setRoute(next)
    const targetHash = buildHash(next)
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash
    }
  }

  // 切回某个学科时优先恢复该学科上次停留的章节与 Tab
  const openSubjectWithMemory = (page: PageKey, overrideTab?: MathTabId) => {
    if (page === 'python' || page === 'calculus' || page === 'linalg') {
      const saved = loadViewState<{ chapterId: number; tab: MathTabId }>(`subject-last:${page}`, {
        chapterId: 1,
        tab: 'visual',
      })
      navigate({
        page,
        chapterId: saved.chapterId || 1,
        tab: overrideTab ?? saved.tab ?? 'visual',
      })
      return
    }
    navigate({ page, chapterId: 1, tab: 'visual' })
  }

  const toggleMathProgress = (
    subject: 'python' | 'calculus' | 'linalg',
    field: 'masteredKnowledge' | 'knownFlashcards' | 'solvedProblems' | 'bookmarkedProblems',
    id: string,
  ) => {
    setStore((prev) => {
      const sub = prev[subject]
      const list = sub[field]
      const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
      return { ...prev, [subject]: { ...sub, [field]: next } }
    })
  }

  const saveMathQuestScore = (
    subject: 'python' | 'calculus' | 'linalg',
    questId: string,
    score: number,
  ) => {
    setStore((prev) => ({
      ...prev,
      [subject]: {
        ...prev[subject],
        questScores: { ...prev[subject].questScores, [questId]: score },
      },
    }))
  }

  const toggleListField = (
    field:
      | 'englishSolved'
      | 'englishBookmarked'
      | 'englishKnownCards'
      | 'xigaiSolved'
      | 'xigaiBookmarked'
      | 'xigaiKnownCards'
      | 'militarySolved'
      | 'militaryBookmarked'
      | 'militaryKnownCards',
    id: string,
  ) => {
    setStore((prev) => {
      const list = prev[field]
      const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
      return { ...prev, [field]: next }
    })
  }

  const addVocab = (entry: Omit<VocabBookEntry, 'mastered' | 'addedAt'>) => {
    setStore((prev) => {
      if (prev.vocabBook.some((v) => v.word.toLowerCase() === entry.word.toLowerCase())) {
        return prev
      }
      return {
        ...prev,
        vocabBook: [{ ...entry, mastered: false, addedAt: Date.now() }, ...prev.vocabBook],
      }
    })
  }

  const removeVocab = (word: string) => {
    setStore((prev) => ({
      ...prev,
      vocabBook: prev.vocabBook.filter((v) => v.word.toLowerCase() !== word.toLowerCase()),
    }))
  }

  const toggleVocabMastered = (word: string) => {
    setStore((prev) => ({
      ...prev,
      vocabBook: prev.vocabBook.map((v) =>
        v.word.toLowerCase() === word.toLowerCase() ? { ...v, mastered: !v.mastered } : v,
      ),
    }))
  }

  const homeStats = useMemo(
    () => ({
      pythonSolved: store.python.solvedProblems.length,
      pythonTotal: ALL_PYTHON_PROBLEMS.length,
      calculusSolved: store.calculus.solvedProblems.length,
      calculusTotal: ALL_CALCULUS_PROBLEMS.length,
      linalgSolved: store.linalg.solvedProblems.length,
      linalgTotal: ALL_LINALG_PROBLEMS.length,
      englishSolved: store.englishSolved.length,
      englishTotal: ALL_ENGLISH_QUESTIONS.length,
      xigaiSolved: store.xigaiSolved.length,
      xigaiTotal: XIGAI_DATA.quizzes.length,
      militarySolved: store.militarySolved.length,
      militaryTotal: MILITARY_DATA.quizzes.length,
      vocabCount: store.vocabBook.length,
      totalAllQuestions:
        ALL_PYTHON_PROBLEMS.length +
        ALL_CALCULUS_PROBLEMS.length +
        ALL_LINALG_PROBLEMS.length +
        ALL_ENGLISH_QUESTIONS.length +
        XIGAI_DATA.quizzes.length +
        MILITARY_DATA.quizzes.length,
    }),
    [store],
  )

  // 聚合全 6 科碎片抽考池并与各科实时复习进度、章节推进和生词本保持双向同步
  const dailyCardsPool: DailyStudyCard[] = useMemo(() => {
    const cards: DailyStudyCard[] = []

    // 辅助：计算某学科当前正在推进的“活跃章节号”（优先已刷题但未全掌握的章节，否则第 1 章）
    const getActiveChapterId = (
      chapters: typeof PYTHON_CHAPTERS,
      prog: SubjectProgressState,
    ) => {
      let best = chapters[0]?.id ?? 1
      for (const ch of chapters) {
        const solvedInCh = ch.problems.filter((p) => prog.solvedProblems.includes(p.id)).length
        const knownInCh = ch.flashcards.filter((c) => prog.knownFlashcards.includes(c.id)).length
        if (solvedInCh > 0 && knownInCh < ch.flashcards.length) {
          best = ch.id
        }
      }
      return best
    }

    const pyActiveCh = getActiveChapterId(PYTHON_CHAPTERS, store.python)
    for (const ch of PYTHON_CHAPTERS) {
      for (const fc of ch.flashcards) {
        const mastered = store.python.knownFlashcards.includes(fc.id)
        const isCurCh = ch.id === pyActiveCh
        cards.push({
          id: `py:${fc.id}`,
          rawId: fc.id,
          subjectId: 'python',
          subjectLabel: 'Python',
          chapterLabel: `${ch.code} · ${fc.category}`,
          front: fc.frontBody,
          back: fc.backBody,
          mastered,
          syncScore: (mastered ? 10 : 95) + (isCurCh ? 25 : 0),
          syncReason: isCurCh ? `同步进度 · Python 首考${ch.code}` : `Python · ${ch.code}`,
          isMathText: true,
        })
      }
    }

    // 大学英语：优先同步个人生词本未掌握词 + 精选句法语法卡
    for (const v of store.vocabBook) {
      cards.push({
        id: `en-vocab:${v.word}`,
        rawId: v.word,
        subjectId: 'english',
        subjectLabel: '大学英语',
        chapterLabel: `生词本 · ${v.pos || '词汇'}`,
        front: `【生词本自测】请说出单词 **${v.word}** ${v.phonetic ? `(${v.phonetic})` : ''} 的核心中文释义与用法`,
        back: `**${v.word}** ${v.pos} ${v.meaning}${v.example ? `\n例句：${v.example}` : ''}`,
        mastered: v.mastered,
        syncScore: v.mastered ? 15 : 115,
        syncReason: v.mastered ? '英语生词本（已掌握）' : '同步自我的生词本（待强化）',
        isMathText: true,
      })
    }
    for (const gp of GRAMMAR_POINTS) {
      const mastered = store.englishKnownCards.includes(gp.id)
      cards.push({
        id: `en-gram:${gp.id}`,
        rawId: gp.id,
        subjectId: 'english',
        subjectLabel: '大学英语',
        chapterLabel: `句法 · ${gp.category}`,
        front: `【四级句法】${gp.title}\n核心结构：\`${gp.formula}\``,
        back: `${gp.explanation}\n✓ 范例：${gp.rightExample}\n提分点：${gp.cet4Tip}`,
        mastered,
        syncScore: mastered ? 10 : 88,
        syncReason: '同步英语 01.04 考纲句法',
        isMathText: true,
      })
    }

    const calcActiveCh = getActiveChapterId(CALCULUS_CHAPTERS, store.calculus)
    for (const ch of CALCULUS_CHAPTERS) {
      for (const fc of ch.flashcards) {
        const mastered = store.calculus.knownFlashcards.includes(fc.id)
        const isCurCh = ch.id === calcActiveCh
        cards.push({
          id: `calc:${fc.id}`,
          rawId: fc.id,
          subjectId: 'calculus',
          subjectLabel: '高数 B 上',
          chapterLabel: `${ch.code} · ${fc.category}`,
          front: fc.frontBody,
          back: fc.backBody,
          mastered,
          syncScore: (mastered ? 10 : 84) + (isCurCh ? 22 : 0),
          syncReason: isCurCh ? `同步进度 · 高数${ch.code}` : `高数 B 上 · ${ch.code}`,
          isMathText: true,
        })
      }
    }

    for (const fc of XIGAI_DATA.flashcards) {
      const mastered = store.xigaiKnownCards.includes(fc.id)
      cards.push({
        id: `xigai:${fc.id}`,
        rawId: fc.id,
        subjectId: 'xigai',
        subjectLabel: '习概',
        chapterLabel: `专题 · ${fc.tag}`,
        front: fc.front,
        back: fc.back,
        mastered,
        syncScore: (mastered ? 8 : 78) + (store.xigaiSolved.length > 0 ? 10 : 0),
        syncReason: '同步习概核心背诵专题',
        isMathText: false,
      })
    }

    for (const fc of MILITARY_DATA.flashcards) {
      const mastered = store.militaryKnownCards.includes(fc.id)
      cards.push({
        id: `mil:${fc.id}`,
        rawId: fc.id,
        subjectId: 'military',
        subjectLabel: '军理',
        chapterLabel: `模块 · ${fc.tag}`,
        front: fc.front,
        back: fc.back,
        mastered,
        syncScore: (mastered ? 8 : 74) + (store.militarySolved.length > 0 ? 10 : 0),
        syncReason: '同步军事理论核心考点',
        isMathText: false,
      })
    }

    const laActiveCh = getActiveChapterId(LINALG_CHAPTERS, store.linalg)
    for (const ch of LINALG_CHAPTERS) {
      for (const fc of ch.flashcards) {
        const mastered = store.linalg.knownFlashcards.includes(fc.id)
        const isCurCh = ch.id === laActiveCh
        cards.push({
          id: `la:${fc.id}`,
          rawId: fc.id,
          subjectId: 'linalg',
          subjectLabel: '线代 A',
          chapterLabel: `${ch.code} · ${fc.category}`,
          front: fc.frontBody,
          back: fc.backBody,
          mastered,
          syncScore: (mastered ? 10 : 72) + (isCurCh ? 20 : 0),
          syncReason: isCurCh ? `同步进度 · 线代${ch.code}` : `线代 A · ${ch.code}`,
          isMathText: true,
        })
      }
    }

    return cards
  }, [store])

  const handleToggleDailyCardMastered = (card: DailyStudyCard) => {
    if (card.subjectId === 'python') {
      toggleMathProgress('python', 'knownFlashcards', card.rawId)
    } else if (card.subjectId === 'calculus') {
      toggleMathProgress('calculus', 'knownFlashcards', card.rawId)
    } else if (card.subjectId === 'linalg') {
      toggleMathProgress('linalg', 'knownFlashcards', card.rawId)
    } else if (card.subjectId === 'english') {
      if (card.id.startsWith('en-vocab:')) {
        toggleVocabMastered(card.rawId)
      } else {
        toggleListField('englishKnownCards', card.rawId)
      }
    } else if (card.subjectId === 'xigai') {
      toggleListField('xigaiKnownCards', card.rawId)
    } else if (card.subjectId === 'military') {
      toggleListField('militaryKnownCards', card.rawId)
    }
  }

  const headerTitle =
    route.page === 'home'
      ? '珞珈智绘 · LuojiaViz'
      : route.page === 'python'
        ? 'Python 数据结构与算法实验室'
        : route.page === 'calculus'
          ? '高等数学 B（上）视觉实验室'
          : route.page === 'linalg'
            ? '线性代数 A 几何实验室'
            : route.page === 'english'
              ? '大学英语 · 词汇语法刷题馆'
              : route.page === 'xigai'
                ? '习概 · 优先资料与 247 选择题库'
                : '军事理论 · 优先资料与真题速记'

  const headerSub =
    route.page === 'home'
      ? `武大数智马拉松参赛作品 · 全 6 科 ${homeStats.totalAllQuestions}+ 题库`
      : route.page === 'python'
        ? '12.26 首考冲刺 · 全 6 章算法可视化'
        : route.page === 'calculus'
          ? '齐民友·第二版（上册）全 7 章'
          : route.page === 'linalg'
            ? '胡新启·杨志坚 全 5 章'
            : route.page === 'english'
              ? '大一上慢班期末 & 历年四级全题型'
              : route.page === 'xigai'
                ? '优先资料 2 份 · 247 选择全量题库 · 20 道主观题'
                : '优先资料 2 份 · OpenWHU 真题 · 挖空背诵与自测'

  const currentRank = getRankForXp(progressXp.totalXp)

  return (
    <div className="min-h-screen bg-[#FAF8F4] bg-math-grid text-[#182230] flex flex-col overflow-x-hidden">
      {/* 顶部全局导航条 */}
      <header className="sticky top-0 z-30 bg-[#FAF8F4]/92 backdrop-blur-md border-b border-slate-200/80">
        {/* 顶部超细动态阅读进度条 */}
        <div className="h-[2.5px] w-full bg-transparent overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-400 via-rose-500 to-indigo-500 transition-[width] duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
          <button
            onClick={() => navigate({ page: 'home', chapterId: 1, tab: 'visual' })}
            className="flex items-center gap-2.5 text-left group min-w-0"
          >
            <WhuLogo className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 drop-shadow-sm group-hover:scale-105 transition" />
            <div className="min-w-0">
              <h1 className="font-bold text-sm sm:text-base tracking-tight text-slate-900 truncate">
                {headerTitle}
              </h1>
              <p className="text-[11px] text-slate-500 truncate">{headerSub}</p>
            </div>
          </button>

          {/* 桌面端顶栏快捷学科切换 */}
          <div className="hidden md:flex items-center gap-1">
            {([
              { key: 'home', label: '总控台', icon: <Home className="w-3.5 h-3.5" />, cls: 'bg-[#1E3A8A]' },
              { key: 'python', label: 'Python', icon: <Code2 className="w-3.5 h-3.5" />, cls: 'bg-amber-600' },
              { key: 'calculus', label: '高数', icon: <Calculator className="w-3.5 h-3.5" />, cls: 'bg-[#1E3A8A]' },
              { key: 'linalg', label: '线代', icon: <Grid2x2 className="w-3.5 h-3.5" />, cls: 'bg-indigo-700' },
              { key: 'english', label: '英语', icon: <BookA className="w-3.5 h-3.5" />, cls: 'bg-rose-600' },
              { key: 'xigai', label: '习概', icon: <Landmark className="w-3.5 h-3.5" />, cls: 'bg-red-700' },
              { key: 'military', label: '军理', icon: <Shield className="w-3.5 h-3.5" />, cls: 'bg-emerald-700' },
            ] as const).map((nav) => {
              const active = route.page === nav.key
              return (
                <button
                  key={nav.key}
                  onClick={() => openSubjectWithMemory(nav.key)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                    active
                      ? `${nav.cls} text-white border-transparent shadow-sm`
                      : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {nav.icon}
                  {nav.label}
                </button>
              )
            })}
          </div>

          {/* 右侧轻量快捷工具组（Ctrl+K 速查 / 音效 / 暗夜护眼 / 段位徽章） */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              data-testid="cmd-palette-trigger"
              onClick={() => setCmdOpen(true)}
              title="快捷搜索全 6 科章节与操作 (Ctrl+K)"
              className="btn-spring inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:border-blue-300 text-xs font-semibold"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">速查</span>
              <kbd className="hidden sm:inline font-mono text-[10px] px-1 py-0.2 rounded bg-slate-100 text-slate-500">⌘K</kbd>
            </button>
            <button
              type="button"
              data-testid="sound-toggle-btn"
              onClick={() => toggleSoundEnabled()}
              title={fxProfile.soundEnabled ? '点击静音交互音效' : '点击开启交互音效'}
              aria-label="切换交互音效"
              className="btn-spring p-1.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:border-blue-300"
            >
              {fxProfile.soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </button>
            <button
              type="button"
              data-testid="theme-toggle-btn"
              onClick={() => toggleThemeMode()}
              title={fxProfile.theme === 'dark' ? '切换为「珞珈宣纸」日间模式' : '切换为「东湖夜色」暗夜护眼模式'}
              aria-label="切换暗夜护眼模式"
              className="btn-spring p-1.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:border-blue-300"
            >
              {fxProfile.theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>
            <span
              data-testid="header-xp-badge"
              title={`当前段位：${currentRank.title} · 真实进度 ${progressXp.totalXp} XP · 最高 ${fxProfile.maxCombo} 连击`}
              className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-bold"
            >
              <span>{currentRank.icon}</span>
              <span>{progressXp.totalXp} XP</span>
            </span>

            {/* 手机端返回首页 */}
            {route.page !== 'home' && (
              <button
                onClick={() => navigate({ page: 'home', chapterId: 1, tab: 'visual' })}
                className="md:hidden shrink-0 inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                首页
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 番茄钟完成全局提示横幅 */}
      {pomodoro.lastFinishedNotice && (
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-2.5 shadow-md">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 shrink-0 animate-bounce" />
              <span>{pomodoro.lastFinishedNotice}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={pomodoro.startOrPause}
                className="px-3 py-1 rounded-lg bg-white text-emerald-800 text-xs font-bold hover:bg-emerald-50"
              >
                立即开始下一阶段
              </button>
              <button
                onClick={pomodoro.dismissNotice}
                className="p-1 rounded-lg hover:bg-white/15"
                aria-label="关闭提醒"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 主体内容区 */}
      <main className="max-w-6xl w-full mx-auto px-3.5 sm:px-6 pt-4 sm:pt-6 pb-24 md:pb-10 flex-1">
        <div key={route.page} className="animate-page-enter">
        {route.page === 'home' && (
          <ReviewHome
            stats={homeStats}
            boundXp={progressXp.totalXp}
            subjectXp={progressXp.bySubject}
            dailyCards={dailyCardsPool}
            pomodoro={pomodoro}
            onToggleDailyCardMastered={handleToggleDailyCardMastered}
            onOpenPython={(tab) => openSubjectWithMemory('python', tab)}
            onOpenCalculus={(tab) => openSubjectWithMemory('calculus', tab)}
            onOpenLinalg={(tab) => openSubjectWithMemory('linalg', tab)}
            onOpenEnglish={() => openSubjectWithMemory('english')}
            onOpenXigai={() => openSubjectWithMemory('xigai')}
            onOpenMilitary={() => openSubjectWithMemory('military')}
          />
        )}

        {route.page === 'python' && (
          <MathSubjectShell
            subjectKey="python"
            subjectTitle="Python 数据结构与程序设计"
            textbookLabel="全 6 章算法可视化 · 12.26 08:30 首考冲刺"
            accent="amber"
            chapters={PYTHON_CHAPTERS}
            allProblems={ALL_PYTHON_PROBLEMS}
            activeChapterId={route.chapterId}
            activeTab={route.tab}
            progress={store.python}
            sortingTable={PYTHON_SORTING_SUMMARY}
            renderVisualizer={(chId) => <PythonVisualLabs chapterId={chId} />}
            onSelectChapter={(chId) => navigate({ page: 'python', chapterId: chId, tab: route.tab })}
            onSelectTab={(tab) => navigate({ page: 'python', chapterId: route.chapterId, tab })}
            onToggleProgress={(field, id) => toggleMathProgress('python', field, id)}
            onSaveQuestScore={(qid, score) => saveMathQuestScore('python', qid, score)}
          />
        )}

        {route.page === 'calculus' && (
          <MathSubjectShell
            subjectKey="calculus"
            subjectTitle="高等数学 B（上）"
            textbookLabel="齐民友·第二版（上册）全 7 章"
            accent="blue"
            chapters={CALCULUS_CHAPTERS}
            allProblems={ALL_CALCULUS_PROBLEMS}
            activeChapterId={route.chapterId}
            activeTab={route.tab}
            progress={store.calculus}
            renderVisualizer={(chId) => <CalculusVisualLabs chapterId={chId} />}
            onSelectChapter={(chId) => navigate({ page: 'calculus', chapterId: chId, tab: route.tab })}
            onSelectTab={(tab) => navigate({ page: 'calculus', chapterId: route.chapterId, tab })}
            onToggleProgress={(field, id) => toggleMathProgress('calculus', field, id)}
            onSaveQuestScore={(qid, score) => saveMathQuestScore('calculus', qid, score)}
          />
        )}

        {route.page === 'linalg' && (
          <MathSubjectShell
            subjectKey="linalg"
            subjectTitle="线性代数 A"
            textbookLabel="胡新启·杨志坚 全 5 章"
            accent="indigo"
            chapters={LINALG_CHAPTERS}
            allProblems={ALL_LINALG_PROBLEMS}
            activeChapterId={route.chapterId}
            activeTab={route.tab}
            progress={store.linalg}
            renderVisualizer={(chId) => <LinearAlgebraVisualLabs chapterId={chId} />}
            onSelectChapter={(chId) => navigate({ page: 'linalg', chapterId: chId, tab: route.tab })}
            onSelectTab={(tab) => navigate({ page: 'linalg', chapterId: route.chapterId, tab })}
            onToggleProgress={(field, id) => toggleMathProgress('linalg', field, id)}
            onSaveQuestScore={(qid, score) => saveMathQuestScore('linalg', qid, score)}
          />
        )}

        {route.page === 'english' && (
          <EnglishSubjectView
            chapters={ENGLISH_CHAPTERS}
            questions={ALL_ENGLISH_QUESTIONS}
            dictionary={CET4_DICTIONARY}
            sentences={COMPLEX_SENTENCES}
            grammarPoints={GRAMMAR_POINTS}
            solvedIds={store.englishSolved}
            bookmarkedIds={store.englishBookmarked}
            vocabBook={store.vocabBook}
            onToggleSolved={(id) => toggleListField('englishSolved', id)}
            onToggleBookmark={(id) => toggleListField('englishBookmarked', id)}
            onAddVocab={addVocab}
            onRemoveVocab={removeVocab}
            onToggleVocabMastered={toggleVocabMastered}
          />
        )}

        {route.page === 'xigai' && (
          <HumanitiesSubjectView
            data={XIGAI_DATA}
            solvedIds={store.xigaiSolved}
            bookmarkedIds={store.xigaiBookmarked}
            onToggleSolved={(id) => toggleListField('xigaiSolved', id)}
            onToggleBookmark={(id) => toggleListField('xigaiBookmarked', id)}
          />
        )}

        {route.page === 'military' && (
          <HumanitiesSubjectView
            data={MILITARY_DATA}
            solvedIds={store.militarySolved}
            bookmarkedIds={store.militaryBookmarked}
            onToggleSolved={(id) => toggleListField('militarySolved', id)}
            onToggleBookmark={(id) => toggleListField('militaryBookmarked', id)}
          />
        )}
        </div>
      </main>

      {/* 桌面端页脚 */}
      <footer className="hidden md:block border-t border-slate-200/80 bg-white/70 mt-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            珞珈智绘 · LuojiaViz（武汉大学数智马拉松参赛作品）· 六科共 {homeStats.totalAllQuestions} 题 + 220 闯关题
          </span>
          <span>刷题进度、生词本与复习计划均离线自动保存于本地浏览器</span>
        </div>
      </footer>

      {/* 移动端底部 5 键原生导航栏 */}
      <nav
        aria-label="移动端学科导航"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-[0_-4px_20px_rgba(15,23,42,0.06)] pb-safe"
      >
        <div className="grid grid-cols-5 px-1 pt-1.5">
          {([
            { key: 'home', label: '总控台', icon: <Home className="w-5 h-5" />, activeCls: 'text-[#1E3A8A]' },
            { key: 'python', label: 'Python', icon: <Code2 className="w-5 h-5" />, activeCls: 'text-amber-600' },
            { key: 'calculus', label: '高数', icon: <Calculator className="w-5 h-5" />, activeCls: 'text-[#1E3A8A]' },
            { key: 'linalg', label: '线代', icon: <Grid2x2 className="w-5 h-5" />, activeCls: 'text-indigo-700' },
            { key: 'english', label: '英语', icon: <BookA className="w-5 h-5" />, activeCls: 'text-rose-600' },
          ] as const).map((item) => {
            const active = route.page === item.key
            return (
              <button
                key={item.key}
                onClick={() => openSubjectWithMemory(item.key)}
                className={`flex flex-col items-center justify-center py-1 rounded-xl transition ${
                  active ? `${item.activeCls} font-bold` : 'text-slate-500 font-medium'
                }`}
              >
                {item.icon}
                <span className="text-[10px] mt-0.5 leading-tight">{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>
      {/* 全站常驻可拖拽番茄钟悬浮球 */}
      <FloatingPomodoroBall pomodoro={pomodoro} />
      {/* 全局樱花/烟花粒子画布 + XP 飘字 + Toast */}
      <FeedbackOverlay />
      {/* 全站 Ctrl+K 快捷命令面板 */}
      <CommandPalette
        open={cmdOpen}
        theme={fxProfile.theme}
        soundEnabled={fxProfile.soundEnabled}
        pomoRunning={pomodoro.isRunning}
        onClose={() => setCmdOpen(false)}
        onJumpSubject={(page, chId, tab) => {
          if (page === 'python' || page === 'calculus' || page === 'linalg') {
            if (chId) {
              navigate({ page, chapterId: chId, tab: tab || 'visual' })
            } else {
              openSubjectWithMemory(page, tab)
            }
          } else {
            openSubjectWithMemory(page)
          }
        }}
        onToggleTheme={() => toggleThemeMode()}
        onToggleSound={() => toggleSoundEnabled()}
        onTogglePomodoro={pomodoro.startOrPause}
        onTriggerSakura={() => triggerSakuraRainFx()}
      />
    </div>
  )
}

export default App
