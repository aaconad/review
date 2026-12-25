import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  BookA,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Highlighter,
  Layers,
  Loader2,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
  XCircle,
} from 'lucide-react'
import type {
  ClauseRole,
  ComplexSentenceItem,
  DictWord,
  DifficultyTier,
  EnglishChapterId,
  EnglishChapterMeta,
  EnglishQuestion,
  GrammarPointItem,
} from '../types/learning'
import { LISTENING_SCRIPTS } from '../data/english/listeningScripts'
import {
  buildUnifiedIndex,
  fetchOnlineDictionaryFallback,
  loadExtendedDictionary,
  lookupWithLemmatize,
  type UnifiedDictEntry,
} from '../utils/extendedDictionary'
import { DragScrollRow } from './DragScrollRow'
import { ListeningExamPlayer } from './ListeningExamPlayer'
import { loadViewState, saveViewState } from '../utils/viewMemory'
import { triggerCorrectFx, triggerMasterFx, triggerUnmarkFx, triggerWrongFx } from '../utils/fxEngine'

export type EnglishViewTab = 'practice' | 'sentences' | 'grammar' | 'vocabBook' | 'dictionary'

export interface VocabBookEntry {
  word: string
  phonetic: string
  pos: string
  meaning: string
  example?: string
  mastered: boolean
  addedAt: number
}

interface EnglishSubjectViewProps {
  chapters: EnglishChapterMeta[]
  questions: EnglishQuestion[]
  dictionary: DictWord[]
  sentences: ComplexSentenceItem[]
  grammarPoints: GrammarPointItem[]
  solvedIds: string[]
  bookmarkedIds: string[]
  vocabBook: VocabBookEntry[]
  onToggleSolved: (id: string) => void
  onToggleBookmark: (id: string) => void
  onAddVocab: (entry: Omit<VocabBookEntry, 'mastered' | 'addedAt'>) => void
  onRemoveVocab: (word: string) => void
  onToggleVocabMastered: (word: string) => void
}

const ROLE_META: Record<ClauseRole, { label: string; cls: string }> = {
  subject: { label: '主语', cls: 'bg-blue-100/90 text-blue-950 border-b-2 border-blue-500' },
  verb: { label: '谓语', cls: 'bg-rose-100/90 text-rose-950 border-b-2 border-rose-500 font-bold' },
  object: { label: '宾/表语', cls: 'bg-emerald-100/90 text-emerald-950 border-b-2 border-emerald-500' },
  attributive: { label: '定语/定从', cls: 'bg-purple-100/85 text-purple-950 border-b-2 border-purple-500' },
  adverbial: { label: '状语/状从', cls: 'bg-amber-100/90 text-amber-950 border-b-2 border-amber-500' },
  nonfinite: { label: '非谓语', cls: 'bg-cyan-100/90 text-cyan-950 border-b-2 border-cyan-500' },
  connector: { label: '连接词', cls: 'bg-slate-200/90 text-slate-900 font-semibold' },
  plain: { label: '常规', cls: 'text-slate-800' },
}

const PAGE_SIZE = 12

const TIER_BADGE_CLS = {
  cet4: 'bg-amber-100 text-amber-900 border border-amber-300',
  cet6: 'bg-indigo-100 text-indigo-900 border border-indigo-300',
  daily: 'bg-slate-100 text-slate-600 border border-slate-200',
} as const

export const EnglishSubjectView: React.FC<EnglishSubjectViewProps> = ({
  chapters,
  questions,
  dictionary,
  sentences,
  grammarPoints,
  solvedIds,
  bookmarkedIds,
  vocabBook,
  onToggleSolved,
  onToggleBookmark,
  onAddVocab,
  onRemoveVocab,
  onToggleVocabMastered,
}) => {
  const enInit = useMemo(
    () =>
      loadViewState('english-view', {
        activeTab: 'practice' as EnglishViewTab,
        chapterId: (chapters[0]?.id || 'vocab') as EnglishChapterId,
        tier: '全部' as '全部' | DifficultyTier,
        onlyBookmarked: false,
        onlyAudio: false,
        page: 1,
        listeningExamMode: true,
        highlightCet: true,
        selectedMap: {} as Record<string, number>,
        openExpMap: {} as Record<string, boolean>,
      }),
    [chapters],
  )

  const [activeTab, setActiveTab] = useState<EnglishViewTab>(enInit.activeTab)
  const [chapterId, setChapterId] = useState<EnglishChapterId>(enInit.chapterId)
  const [tier, setTier] = useState<'全部' | DifficultyTier>(enInit.tier)
  const [onlyBookmarked, setOnlyBookmarked] = useState(enInit.onlyBookmarked)
  const [onlyAudio, setOnlyAudio] = useState(enInit.onlyAudio)
  const [page, setPage] = useState(enInit.page)

  // 四级考场模式（默认开启：隐藏听力原文与题干问题，仅显示 A/B/C/D 选项）
  const [listeningExamMode, setListeningExamMode] = useState(enInit.listeningExamMode)
  // 四六级词汇高亮开关（默认开启）
  const [highlightCet, setHighlightCet] = useState(enInit.highlightCet)

  // 单题已选选项记录（实时记忆，切换学科或刷新不丢失）
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>(enInit.selectedMap)
  const [openExpMap, setOpenExpMap] = useState<Record<string, boolean>>(enInit.openExpMap)

  useEffect(() => {
    saveViewState('english-view', {
      activeTab,
      chapterId,
      tier,
      onlyBookmarked,
      onlyAudio,
      page,
      listeningExamMode,
      highlightCet,
      selectedMap,
      openExpMap,
    })
  }, [activeTab, chapterId, tier, onlyBookmarked, onlyAudio, page, listeningExamMode, highlightCet, selectedMap, openExpMap])

  // 万词级日常 + 四六级扩展词典懒加载
  const [extendedWords, setExtendedWords] = useState<UnifiedDictEntry[]>([])
  useEffect(() => {
    let alive = true
    loadExtendedDictionary().then((rows) => {
      if (alive) setExtendedWords(rows)
    })
    return () => {
      alive = false
    }
  }, [])

  const { list: unifiedDict, map: unifiedMap } = useMemo(
    () => buildUnifiedIndex(dictionary, extendedWords),
    [dictionary, extendedWords],
  )

  // 全局快捷查词栏与浮窗 + 在线兜底查词
  const [quickQuery, setQuickQuery] = useState('')
  const [lookupWord, setLookupWord] = useState<string | null>(null)
  const [onlineFallback, setOnlineFallback] = useState<UnifiedDictEntry | null>(null)
  const [onlineLoading, setOnlineLoading] = useState(false)

  // 词典页筛选
  const [dictFilter, setDictFilter] = useState<'全部' | 'cet4' | 'cet6' | 'curated' | 'daily'>('全部')
  const [dictSearch, setDictSearch] = useState('')

  // 语法页筛选
  const [grammarCat, setGrammarCat] = useState('全部')

  // 生词本模式
  const [vocabMaskMeaning, setVocabMaskMeaning] = useState(false)
  const [vocabFilter, setVocabFilter] = useState<'all' | 'unmastered'>('all')
  const [customWord, setCustomWord] = useState('')
  const [customMeaning, setCustomMeaning] = useState('')

  const findUnifiedWord = useCallback(
    (raw: string): UnifiedDictEntry | undefined => {
      const exact = lookupWithLemmatize(raw, unifiedMap)
      if (exact) return exact
      const q = raw.trim().toLowerCase()
      if (!q) return undefined
      return unifiedDict.find((d) => d.word.toLowerCase() === q || d.meaning.includes(raw.trim()))
    },
    [unifiedMap, unifiedDict],
  )

  const lookupEntry = useMemo(
    () => (lookupWord ? findUnifiedWord(lookupWord) : undefined),
    [lookupWord, findUnifiedWord],
  )

  // 若本地万词库未命中，静默调用免费在线词典 API 兜底
  useEffect(() => {
    setOnlineFallback(null)
    if (!lookupWord || lookupEntry) {
      setOnlineLoading(false)
      return
    }
    let cancelled = false
    setOnlineLoading(true)
    fetchOnlineDictionaryFallback(lookupWord).then((res) => {
      if (!cancelled) {
        setOnlineFallback(res)
        setOnlineLoading(false)
      }
    })
    return () => {
      cancelled = true
    }
  }, [lookupWord, lookupEntry])

  // Esc 关闭查词弹窗
  useEffect(() => {
    if (!lookupWord) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLookupWord(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lookupWord])

  // 快捷查词智能排序：完全匹配 > 词形还原命中 > 前缀匹配（四六级优先）> 包含/中文释义匹配
  const quickResults = useMemo(() => {
    const raw = quickQuery.trim()
    const q = raw.toLowerCase()
    if (!q) return []
    const out: UnifiedDictEntry[] = []
    const added = new Set<string>()
    const push = (e?: UnifiedDictEntry) => {
      if (!e) return
      const k = e.word.toLowerCase()
      if (added.has(k)) return
      added.add(k)
      out.push(e)
    }

    push(lookupWithLemmatize(q, unifiedMap))

    // 前缀匹配（优先 CET-4 / CET-6）
    const prefixMatches: UnifiedDictEntry[] = []
    for (const d of unifiedDict) {
      if (out.length + prefixMatches.length >= 24) break
      if (d.word.toLowerCase().startsWith(q)) {
        prefixMatches.push(d)
      }
    }
    prefixMatches.sort((a, b) => {
      const score = (x: UnifiedDictEntry) => (x.tier === 'cet4' ? 3 : x.tier === 'cet6' ? 2 : 1) + (x.isCoreCurated ? 2 : 0)
      return score(b) - score(a) || a.word.length - b.word.length
    })
    for (const m of prefixMatches) {
      if (out.length >= 10) break
      push(m)
    }

    // 中文释义或英文子串兜底
    if (out.length < 10) {
      for (const d of unifiedDict) {
        if (out.length >= 10) break
        if (d.word.toLowerCase().includes(q) || d.meaning.includes(raw)) {
          push(d)
        }
      }
    }
    return out
  }, [quickQuery, unifiedDict, unifiedMap])

  const inVocabBook = (w: string) => vocabBook.some((v) => v.word.toLowerCase() === w.toLowerCase())

  /** 四六级核心词汇自动高亮渲染器：CET-4 琥珀高亮、CET-6 靛紫高亮，任意词点击即查 */
  const renderHighlightedText = useCallback(
    (text: string): React.ReactNode => {
      if (!text) return null
      const tokens = text.split(/([A-Za-z]+(?:[-'][A-Za-z]+)*)/g)
      return tokens.map((tok, idx) => {
        if (!/^[A-Za-z]/.test(tok) || tok.length < 3) {
          return <React.Fragment key={idx}>{tok}</React.Fragment>
        }
        const entry = lookupWithLemmatize(tok, unifiedMap)
        if (!entry) {
          return (
            <span
              key={idx}
              onClick={(e) => {
                e.stopPropagation()
                setLookupWord(tok)
              }}
              className="hover:underline decoration-slate-300 cursor-pointer"
            >
              {tok}
            </span>
          )
        }
        if (highlightCet && entry.tier === 'cet4') {
          return (
            <span
              key={idx}
              onClick={(e) => {
                e.stopPropagation()
                setLookupWord(tok)
              }}
              title={`[CET-4 四级核心] ${entry.word}: ${entry.meaning}`}
              className="cursor-pointer px-0.5 rounded bg-amber-100/85 text-amber-950 border-b border-amber-400 hover:bg-amber-200 transition"
            >
              {tok}
            </span>
          )
        }
        if (highlightCet && entry.tier === 'cet6') {
          return (
            <span
              key={idx}
              onClick={(e) => {
                e.stopPropagation()
                setLookupWord(tok)
              }}
              title={`[CET-6 六级高阶] ${entry.word}: ${entry.meaning}`}
              className="cursor-pointer px-0.5 rounded bg-indigo-100/85 text-indigo-950 border-b border-indigo-400 hover:bg-indigo-200 transition"
            >
              {tok}
            </span>
          )
        }
        return (
          <span
            key={idx}
            onClick={(e) => {
              e.stopPropagation()
              setLookupWord(tok)
            }}
            title={`${entry.word}: ${entry.meaning}`}
            className="cursor-pointer hover:bg-slate-100 hover:underline decoration-slate-300 rounded px-0.5 transition"
          >
            {tok}
          </span>
        )
      })
    },
    [unifiedMap, highlightCet],
  )

  const activeChapter = chapters.find((c) => c.id === chapterId) || chapters[0]

  useEffect(() => {
    setPage(1)
    if (chapterId !== 'listening_writing' && chapterId !== 'listening_cet4') setOnlyAudio(false)
  }, [chapterId, tier, onlyBookmarked, onlyAudio])

  const filteredQuestions = useMemo(() => {
    return questions
      .filter((q) => q.chapterId === chapterId)
      .filter((q) => (tier === '全部' ? true : q.difficulty === tier))
      .filter((q) => (onlyBookmarked ? bookmarkedIds.includes(q.id) : true))
      .filter((q) => (onlyAudio ? Boolean(LISTENING_SCRIPTS[q.id]) : true))
  }, [questions, chapterId, tier, onlyBookmarked, onlyAudio, bookmarkedIds])

  const chapterAudioCount = useMemo(
    () => questions.filter((q) => q.chapterId === chapterId && LISTENING_SCRIPTS[q.id]).length,
    [questions, chapterId],
  )

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageQuestions = filteredQuestions.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const grammarCategories = useMemo(
    () => ['全部', ...Array.from(new Set(grammarPoints.map((g) => g.category)))],
    [grammarPoints],
  )

  const dictStats = useMemo(() => {
    let cet4 = 0
    let cet6 = 0
    let daily = 0
    for (const d of unifiedDict) {
      if (d.tier === 'cet4') cet4++
      else if (d.tier === 'cet6') cet6++
      else daily++
    }
    return { total: unifiedDict.length, cet4, cet6, daily }
  }, [unifiedDict])

  const filteredDict = useMemo(() => {
    const raw = dictSearch.trim()
    const kw = raw.toLowerCase()
    return unifiedDict
      .filter((d) => {
        if (dictFilter === '全部') return true
        if (dictFilter === 'curated') return Boolean(d.isCoreCurated)
        return d.tier === dictFilter
      })
      .filter((d) => (kw ? d.word.toLowerCase().includes(kw) || d.meaning.includes(raw) : true))
  }, [unifiedDict, dictFilter, dictSearch])

  const visibleVocab = useMemo(
    () => (vocabFilter === 'unmastered' ? vocabBook.filter((v) => !v.mastered) : vocabBook),
    [vocabBook, vocabFilter],
  )

  const activeModalEntry = lookupEntry || onlineFallback

  const handleAddCustomVocab = (e: React.FormEvent) => {
    e.preventDefault()
    if (!customWord.trim() || !customMeaning.trim()) return
    onAddVocab({
      word: customWord.trim(),
      phonetic: '',
      pos: '自定义',
      meaning: customMeaning.trim(),
    })
    setCustomWord('')
    setCustomMeaning('')
  }

  return (
    <div className="space-y-5">
      {/* 顶部英语主看板 + 全局万词级快捷查词栏 */}
      <section className="bg-gradient-to-br from-rose-700 via-rose-600 to-amber-700 text-white rounded-3xl p-5 sm:p-6 shadow-lg space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-xs font-semibold bg-white/15 px-3 py-0.5 rounded-full text-rose-100">
              <span>大一上慢班期末 &amp; 四级（CET-4）全题型冲刺</span>
              <span className="opacity-60">·</span>
              <span className="text-amber-200">50 道 CET-4 真题原音听力已上线</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold">大学英语 · 全题型刷题与四六级词法实验室</h2>
            <p className="text-xs sm:text-sm text-rose-100/90">
              7 大题型 {questions.length} 题 · 65 题四级听力（15 AI + 50 真题原音）· {dictStats.total.toLocaleString()} 词日常/四六级离线大词典 · 四六级词汇自动高亮
            </p>
          </div>
          <div className="flex gap-2">
            <div className="bg-white/15 rounded-2xl px-3.5 py-2 text-center">
              <div className="text-[10px] text-rose-100">已刷题</div>
              <div className="font-bold text-base">
                {solvedIds.length}/{questions.length}
              </div>
            </div>
            <div className="bg-white/15 rounded-2xl px-3.5 py-2 text-center">
              <div className="text-[10px] text-rose-100">生词本</div>
              <div className="font-bold text-base">{vocabBook.length} 词</div>
            </div>
          </div>
        </div>

        {/* 全局快捷查词框（万词日常 + 四六级高亮 + 在线实时兜底） */}
        <div className="relative">
          <div className="flex items-center gap-2 bg-white rounded-2xl px-3.5 py-2 text-slate-800 shadow-sm">
            <Search className="w-4 h-4 text-rose-600 shrink-0" />
            <input
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder={`快捷查词（覆盖 ${dictStats.total.toLocaleString()}+ 日常/四六级词汇）：输入英文或中文，如 coffee / sustain / ubiquitous...`}
              className="flex-1 text-xs sm:text-sm bg-transparent focus:outline-none text-slate-900 placeholder:text-slate-400"
            />
            {quickQuery && (
              <button onClick={() => setQuickQuery('')} className="text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {quickQuery.trim() && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-xl z-20 p-2 max-h-80 overflow-y-auto">
              {quickResults.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {quickResults.map((d) => {
                    const saved = inVocabBook(d.word)
                    return (
                      <div key={d.word} className="p-2.5 flex items-start justify-between gap-3 hover:bg-rose-50/40 rounded-xl">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`font-bold text-sm px-1.5 py-0.5 rounded-md ${
                                d.tier === 'cet4'
                                  ? 'bg-amber-100 text-amber-950'
                                  : d.tier === 'cet6'
                                    ? 'bg-indigo-100 text-indigo-950'
                                    : 'text-slate-900'
                              }`}
                            >
                              {d.word}
                            </span>
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${TIER_BADGE_CLS[d.tier]}`}>
                              {d.tierLabel}
                            </span>
                            {d.phonetic && <span className="font-mono text-xs text-slate-400">{d.phonetic}</span>}
                            <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">{d.pos}</span>
                          </div>
                          <div className="text-xs text-slate-700 mt-1">{d.meaning}</div>
                          {d.collocation && <div className="text-[11px] text-slate-500 mt-0.5 italic">{d.collocation}</div>}
                        </div>
                        <button
                          onClick={() =>
                            saved
                              ? onRemoveVocab(d.word)
                              : onAddVocab({
                                  word: d.word,
                                  phonetic: d.phonetic,
                                  pos: d.pos,
                                  meaning: d.meaning,
                                  example: d.example,
                                })
                          }
                          className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-lg border ${
                            saved
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                          }`}
                        >
                          {saved ? '已收录' : '+ 生词本'}
                        </button>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="p-3 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
                  <span>离线词典未匹配 “{quickQuery.trim()}”，可点击弹窗实时在线查询或跳转词典：</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setLookupWord(quickQuery.trim())}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-semibold"
                    >
                      在线实时查词
                    </button>
                    <a
                      href={`https://dict.youdao.com/result?word=${encodeURIComponent(quickQuery.trim())}&lang=en`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 font-semibold"
                    >
                      有道查词 <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 五大功能导航 Tab（支持鼠标拖拽与滚轮横滑） */}
      <DragScrollRow innerClassName="flex items-center gap-1.5 sm:gap-2 py-0.5 px-1" showArrows={false}>
        {([
          { id: 'practice', label: `题型分章刷题 (${questions.length})`, icon: <FileText className="w-4 h-4" /> },
          { id: 'sentences', label: `重难句解析 (${sentences.length})`, icon: <Layers className="w-4 h-4" /> },
          { id: 'grammar', label: `句法语法积累 (${grammarPoints.length})`, icon: <BookOpen className="w-4 h-4" /> },
          { id: 'vocabBook', label: `我的生词本 (${vocabBook.length})`, icon: <Bookmark className="w-4 h-4" /> },
          { id: 'dictionary', label: `日常&四六级词库 (${dictStats.total.toLocaleString()})`, icon: <BookA className="w-4 h-4" /> },
        ] as const).map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border transition ${
              activeTab === t.id
                ? 'bg-rose-600 text-white border-rose-600 shadow-md'
                : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300'
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </DragScrollRow>

      {/* ==================== 1. 题型分章刷题（7 章 × 272 题） ==================== */}
      {activeTab === 'practice' && (
        <div className="space-y-4">
          {/* 7 大题型章节切换（修复电脑端无法拖动 Bug：支持鼠标左键拖拽 + 滚轮横滑 + 左右悬浮箭头） */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-sm space-y-3">
            <DragScrollRow innerClassName="flex items-center gap-2 pb-0.5 px-1">
              {chapters.map((ch) => {
                const active = ch.id === chapterId
                const chCount = questions.filter((q) => q.chapterId === ch.id).length
                const isListeningCh = ch.id === 'listening_writing' || ch.id === 'listening_cet4'
                return (
                  <button
                    key={ch.id}
                    onClick={() => setChapterId(ch.id)}
                    className={`shrink-0 px-3.5 py-2 rounded-xl border text-left transition ${
                      active
                        ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-xs font-bold flex items-center gap-1.5">
                      <span>{ch.code} · {ch.title}</span>
                      {isListeningCh && (
                        <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${active ? 'bg-amber-300 text-slate-950' : 'bg-indigo-100 text-indigo-800'}`}>
                          {ch.id === 'listening_cet4' ? '真题原音' : 'AI 音频'}
                        </span>
                      )}
                    </div>
                    <div className={`text-[10px] mt-0.5 ${active ? 'text-rose-100' : 'text-slate-400'}`}>
                      {ch.examWeight} · {chCount} 题
                    </div>
                  </button>
                )
              })}
            </DragScrollRow>

            {/* 本章应试攻略 */}
            <div className="bg-amber-50/70 border border-amber-200/70 rounded-xl p-3 text-xs text-amber-950 space-y-1">
              <div className="font-bold text-amber-900">
                {activeChapter.title} · 提分攻略（{activeChapter.subtitle}）
              </div>
              <ul className="list-disc list-inside space-y-0.5 text-slate-700">
                {activeChapter.strategyTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

            {/* 难度筛选 + 四六级词汇高亮开关 + 听力专练筛选 */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['全部', '基础夯实', '进阶强化', '压轴拔高'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTier(t)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-semibold border ${
                      tier === t ? 'bg-rose-600 text-white border-rose-600' : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {t}
                  </button>
                ))}
                {(chapterId === 'listening_writing' || chapterId === 'listening_cet4') && (
                  <button
                    onClick={() => setOnlyAudio((v) => !v)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold border transition ${
                      onlyAudio
                        ? 'bg-indigo-700 text-white border-indigo-700 shadow-sm'
                        : 'bg-indigo-50 text-indigo-800 border-indigo-200 hover:bg-indigo-100'
                    }`}
                  >
                    <Headphones className="w-3.5 h-3.5" />
                    仅看带音频听力题 ({chapterAudioCount}题)
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setHighlightCet((v) => !v)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold border transition ${
                    highlightCet
                      ? 'bg-amber-50 text-amber-900 border-amber-300'
                      : 'bg-white text-slate-500 border-slate-200'
                  }`}
                  title="开启后正文与选项中自动标注 CET-4（琥珀）与 CET-6（靛紫）词汇，点击任意词秒查"
                >
                  <Highlighter className="w-3.5 h-3.5 text-amber-600" />
                  四六级高亮：{highlightCet ? '开' : '关'}
                </button>
                <button
                  onClick={() => setOnlyBookmarked((v) => !v)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold border ${
                    onlyBookmarked ? 'bg-amber-50 text-amber-800 border-amber-300' : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" /> 收藏错题
                </button>
                <span className="text-xs text-slate-500">共 {filteredQuestions.length} 题</span>
              </div>
            </div>

            {highlightCet && (
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 pt-0.5">
                <span>词汇图例（点击正文任意单词可秒查释义）：</span>
                <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-950 border-b border-amber-400 font-semibold">
                  CET-4 四级核心
                </span>
                <span className="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-950 border-b border-indigo-400 font-semibold">
                  CET-6 六级高阶
                </span>
              </div>
            )}
          </div>

          {/* 题目卡片列表 */}
          <div className="space-y-4">
            {pageQuestions.map((q) => {
              const chosen = selectedMap[q.id]
              const isObjective = Array.isArray(q.options) && q.options.length > 0 && q.correctIndex !== undefined
              const answered = chosen !== undefined
              const showExp = openExpMap[q.id] || answered
              const solved = solvedIds.includes(q.id)
              const bookmarked = bookmarkedIds.includes(q.id)
              const listeningScript = LISTENING_SCRIPTS[q.id]
              const isCet4Listening = Boolean(listeningScript)
              // 四级全真听力考场模式：作答前隐藏听力原文和题干问题，只呈现播放器与 A/B/C/D 选项
              const hidePromptForExam = isCet4Listening && listeningExamMode && !answered

              return (
                <div
                  key={q.id}
                  className="luojia-card bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-lg bg-slate-900 text-white">
                        #{String(q.number).padStart(3, '0')}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                          isCet4Listening
                            ? 'bg-indigo-50 text-indigo-800 border-indigo-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}
                      >
                        {isCet4Listening
                          ? listeningScript?.sourceKind === 'cet4-real'
                            ? 'CET-4 真题听力'
                            : 'AI 四级听力'
                          : q.type}
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {q.difficulty}
                      </span>
                      <span className="text-[11px] text-slate-400">{q.source}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onToggleBookmark(q.id)}
                        className={`text-xs px-2.5 py-1 rounded-xl border inline-flex items-center gap-1 ${
                          bookmarked ? 'bg-amber-50 text-amber-700 border-amber-300' : 'bg-white text-slate-500 border-slate-200'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-amber-500' : ''}`} />
                        {bookmarked ? '已收藏' : '收藏'}
                      </button>
                      <button
                        onClick={(e) => {
                          if (!solved) {
                            triggerMasterFx('刷题打卡 +12 XP', e.clientX, e.clientY)
                          } else {
                            triggerUnmarkFx('取消打卡 -12 XP', e.clientX, e.clientY)
                          }
                          onToggleSolved(q.id)
                        }}
                        className={`btn-spring text-xs px-2.5 py-1 rounded-xl border inline-flex items-center gap-1 font-semibold ${
                          solved ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {solved ? '已刷' : '打卡'}
                      </button>
                    </div>
                  </div>

                  {/* 四级 AI 男女声听力播放器 */}
                  {listeningScript && (
                    <ListeningExamPlayer
                      script={listeningScript}
                      examMode={listeningExamMode}
                      answered={answered}
                      onToggleExamMode={() => setListeningExamMode((v) => !v)}
                      renderHighlightedText={renderHighlightedText}
                    />
                  )}

                  {/* 非听力题展示阅读材料 */}
                  {!isCet4Listening && q.passage && (
                    <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                      {renderHighlightedText(q.passage)}
                    </div>
                  )}

                  {/* 题干：四级听力全真模式下答题前隐藏问题文本（完全还原真卷），答题后自动显示 */}
                  {hidePromptForExam ? (
                    <div className="flex items-center justify-between text-xs text-slate-500 bg-slate-50 border border-dashed border-slate-300 rounded-xl px-3.5 py-2">
                      <span>🎯 Question {q.number}（四级真考场模式：问题随音频末尾播报，请先浏览下方 4 个选项）</span>
                    </div>
                  ) : (
                    <div className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed whitespace-pre-line">
                      {renderHighlightedText(q.prompt)}
                    </div>
                  )}

                  {/* 客观题选项 */}
                  {isObjective && q.options && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, idx) => {
                        let cls = 'border-slate-200 bg-white hover:border-rose-300 text-slate-800'
                        if (answered) {
                          if (idx === q.correctIndex) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold animate-pop-correct'
                          else if (idx === chosen) cls = 'border-rose-400 bg-rose-50 text-rose-900 animate-shake-wrong'
                          else cls = 'border-slate-200 bg-slate-50 text-slate-400'
                        }
                        const cleanOpt = opt.replace(/^[A-D]\.\s*/, '')
                        return (
                          <button
                            key={idx}
                            onClick={(e) => {
                              const alreadyPicked = selectedMap[q.id] === idx
                              setSelectedMap((m) => ({ ...m, [q.id]: idx }))
                              if (!alreadyPicked) {
                                if (idx === q.correctIndex) {
                                  triggerCorrectFx(e.clientX, e.clientY, !solved ? 12 : 0)
                                } else {
                                  triggerWrongFx()
                                }
                              }
                              if (!solved) onToggleSolved(q.id)
                            }}
                            className={`btn-spring text-left px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm transition flex items-start gap-2.5 ${cls}`}
                          >
                            <span className="shrink-0 w-6 h-6 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center mt-0.5">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="leading-relaxed">{renderHighlightedText(cleanOpt)}</span>
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {/* 重点词点击即查即收藏（带四六级分级色标） */}
                  {q.keyWords.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <span className="text-[11px] text-slate-400">核心词速查：</span>
                      {q.keyWords.map((w) => {
                        const info = lookupWithLemmatize(w, unifiedMap)
                        const pillCls =
                          info?.tier === 'cet6'
                            ? 'bg-indigo-50 text-indigo-800 border-indigo-200 hover:bg-indigo-100'
                            : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                        return (
                          <button
                            key={w}
                            onClick={() => setLookupWord(w)}
                            className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border transition inline-flex items-center gap-1 ${pillCls}`}
                          >
                            <span>{w}</span>
                            {info && (info.tier === 'cet4' || info.tier === 'cet6') && (
                              <span className="text-[9px] opacity-75 font-mono">
                                {info.tier === 'cet4' ? '4级' : '6级'}
                              </span>
                            )}
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {!isObjective && (
                    <div>
                      <button
                        onClick={() => setOpenExpMap((m) => ({ ...m, [q.id]: !m[q.id] }))}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100"
                      >
                        {showExp ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        {showExp ? '收起参考范文与解析' : '查看参考译文 / 范文与解析'}
                      </button>
                    </div>
                  )}

                  {showExp && (
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2 text-xs sm:text-sm">
                      {isObjective && (
                        <div className={`font-bold flex items-center gap-1.5 ${chosen === q.correctIndex ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {chosen === q.correctIndex ? (
                            <>
                              <CheckCircle2 className="w-4 h-4" /> 回答正确！
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4" /> 正确答案：{String.fromCharCode(65 + (q.correctIndex ?? 0))}
                            </>
                          )}
                        </div>
                      )}
                      <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl px-3.5 py-2.5 text-emerald-950 whitespace-pre-line">
                        <span className="font-bold text-emerald-800">参考答案：</span>
                        {q.referenceAnswer}
                      </div>
                      <div className="text-slate-700 leading-relaxed whitespace-pre-line">
                        <span className="font-bold text-slate-900">详细解析：</span>
                        {q.explanation}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                disabled={safePage <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1))
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold disabled:opacity-40"
              >
                上一页
              </button>
              <span className="text-xs font-semibold text-slate-600">
                第 {safePage} / {totalPages} 页
              </span>
              <button
                disabled={safePage >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1))
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="px-3.5 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-semibold disabled:opacity-40"
              >
                下一页
              </button>
            </div>
          )}
        </div>
      )}

      {/* ==================== 2. 重难句色块解剖台 ==================== */}
      {activeTab === 'sentences' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm space-y-2.5">
            <h3 className="text-base font-bold text-slate-900">四级 &amp; 慢班经典重难句可视化解剖（{sentences.length} 句）</h3>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {(['subject', 'verb', 'object', 'attributive', 'adverbial', 'nonfinite'] as ClauseRole[]).map((role) => (
                <span key={role} className={`px-2.5 py-0.5 rounded-md ${ROLE_META[role].cls}`}>
                  {ROLE_META[role].label}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {sentences.map((s, idx) => (
              <div key={s.id} className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-lg bg-rose-600 text-white">
                      句 #{idx + 1}
                    </span>
                    <span className="text-xs text-slate-500">{s.source}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {s.grammarTags.map((tag) => (
                      <span key={tag} className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-[#FAF8F4] border border-slate-200/80 rounded-2xl p-4 leading-loose text-sm sm:text-base flex flex-wrap items-baseline gap-x-1.5 gap-y-2">
                  {s.chunks.map((c, ci) => (
                    <span key={ci} className={`px-1.5 py-0.5 rounded-md ${ROLE_META[c.role].cls}`}>
                      {c.text}
                      {c.label && (
                        <sup className="ml-1 text-[10px] opacity-75 font-normal">[{c.label}]</sup>
                      )}
                    </span>
                  ))}
                </div>

                <div className="text-sm text-slate-800 bg-emerald-50/60 border border-emerald-200/80 rounded-xl px-4 py-2.5">
                  <span className="font-bold text-emerald-800">精准译文：</span>
                  {s.translation}
                </div>

                <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <span className="font-bold text-slate-900">结构解剖：</span>
                  {s.analysis}
                </div>

                <div className="text-xs text-[#1E3A8A] bg-blue-50/60 border border-blue-100 rounded-xl px-3.5 py-2.5 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">写作仿写模板：</span>
                    {s.imitationTip}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-slate-400">生词点查：</span>
                  {s.keyWords.map((w) => (
                    <button
                      key={w}
                      onClick={() => setLookupWord(w)}
                      className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100"
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== 3. 句法语法积累 ==================== */}
      {activeTab === 'grammar' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm flex flex-wrap gap-1.5">
            {grammarCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setGrammarCat(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                  grammarCat === cat ? 'bg-rose-600 text-white border-rose-600' : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {grammarPoints
              .filter((g) => (grammarCat === '全部' ? true : g.category === grammarCat))
              .map((g) => (
                <div key={g.id} className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                      {g.category}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900">{g.title}</h4>
                  <div className="bg-slate-900 text-amber-300 font-mono text-xs sm:text-sm rounded-xl px-3.5 py-2.5 overflow-x-auto">
                    {g.formula}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{g.explanation}</p>
                  <div className="space-y-1.5 text-xs">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-emerald-950">
                      <span className="font-bold text-emerald-700">✓ 正确例句：</span>
                      {renderHighlightedText(g.rightExample)}
                    </div>
                    {g.wrongExample && (
                      <div className="bg-rose-50 border border-rose-200 rounded-xl px-3 py-2 text-rose-950">
                        <span className="font-bold text-rose-700">✕ 常见错句：</span>
                        {g.wrongExample}
                      </div>
                    )}
                  </div>
                  <div className="text-xs text-[#1E3A8A] bg-blue-50/70 rounded-xl px-3 py-2">
                    <span className="font-bold">四级/期末提分点：</span>
                    {g.cet4Tip}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ==================== 4. 个人生词本 ==================== */}
      {activeTab === 'vocabBook' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">我的生词本（本地永久保存 · 同步首页抽考）</h3>
                <p className="text-xs text-slate-500">
                  共收录 {vocabBook.length} 词，已掌握 {vocabBook.filter((v) => v.mastered).length} 词
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setVocabMaskMeaning((v) => !v)}
                  className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl border ${
                    vocabMaskMeaning ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]' : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  {vocabMaskMeaning ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  {vocabMaskMeaning ? '显示释义' : '遮盖中文自测'}
                </button>
                <button
                  onClick={() => setVocabFilter((f) => (f === 'all' ? 'unmastered' : 'all'))}
                  className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700"
                >
                  {vocabFilter === 'all' ? '只看未掌握' : '显示全部'}
                </button>
              </div>
            </div>

            <form onSubmit={handleAddCustomVocab} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
              <input
                type="text"
                value={customWord}
                onChange={(e) => setCustomWord(e.target.value)}
                placeholder="输入新单词（如 resilient）"
                className="sm:col-span-4 rounded-xl border border-slate-200 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-rose-500"
              />
              <input
                type="text"
                value={customMeaning}
                onChange={(e) => setCustomMeaning(e.target.value)}
                placeholder="输入中文释义（如 adj. 有韧性的；适应力强的）"
                className="sm:col-span-6 rounded-xl border border-slate-200 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-rose-500"
              />
              <button
                type="submit"
                className="sm:col-span-2 inline-flex items-center justify-center gap-1 rounded-xl bg-rose-600 text-white text-xs font-bold py-2 px-3 hover:bg-rose-700"
              >
                <Plus className="w-4 h-4" /> 加入
              </button>
            </form>
          </div>

          {visibleVocab.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-3">
              <div className="text-sm font-bold text-slate-700">生词本暂时空空如也</div>
              <p className="text-xs text-slate-500">你可以在刷题、听力原文、长难句、顶部快捷查词框或大词库中点击任意单词一键收录！</p>
              <button
                onClick={() => setActiveTab('dictionary')}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold"
              >
                去日常 &amp; 四六级词库挑选生词
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {visibleVocab.map((item) => {
                const match = lookupWithLemmatize(item.word, unifiedMap)
                return (
                  <div
                    key={item.word}
                    className={`bg-white rounded-2xl border p-4 flex items-start justify-between gap-3 ${
                      item.mastered ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200/90'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-bold text-base text-slate-900">{item.word}</span>
                        {match && (
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${TIER_BADGE_CLS[match.tier]}`}>
                            {match.tierLabel}
                          </span>
                        )}
                        {item.phonetic && <span className="font-mono text-xs text-slate-400">{item.phonetic}</span>}
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">{item.pos}</span>
                      </div>
                      <div
                        className={`text-xs sm:text-sm ${
                          vocabMaskMeaning ? 'blur-sm hover:blur-none select-none cursor-pointer transition' : 'text-slate-700'
                        }`}
                      >
                        {item.meaning}
                      </div>
                      {item.example && <div className="text-[11px] text-slate-500 italic">{item.example}</div>}
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={(e) => {
                          if (!item.mastered) {
                            triggerMasterFx('词汇已掌握 +8 XP', e.clientX, e.clientY)
                          } else {
                            triggerUnmarkFx('取消掌握 -8 XP', e.clientX, e.clientY)
                          }
                          onToggleVocabMastered(item.word)
                        }}
                        title="标记掌握"
                        className={`p-1.5 rounded-lg border ${
                          item.mastered ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-500 border-slate-200'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onRemoveVocab(item.word)}
                        title="移除"
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== 5. 日常 & 四六级大词库 ==================== */}
      {activeTab === 'dictionary' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {([
                { k: '全部', label: `全部 (${dictStats.total.toLocaleString()})` },
                { k: 'cet4', label: `CET-4 高亮 (${dictStats.cet4.toLocaleString()})` },
                { k: 'cet6', label: `CET-6 高亮 (${dictStats.cet6.toLocaleString()})` },
                { k: 'curated', label: `真题详释 (${dictionary.length})` },
                { k: 'daily', label: `日常常用 (${dictStats.daily.toLocaleString()})` },
              ] as const).map((lv) => (
                <button
                  key={lv.k}
                  onClick={() => setDictFilter(lv.k)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    dictFilter === lv.k ? 'bg-rose-600 text-white border-rose-600' : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {lv.label}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={dictSearch}
              onChange={(e) => setDictSearch(e.target.value)}
              placeholder="输入任意英文单词或中文过滤..."
              className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs w-full sm:w-64 focus:outline-none focus:border-rose-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredDict.slice(0, 120).map((d) => {
              const saved = inVocabBook(d.word)
              return (
                <div
                  key={d.word}
                  className={`bg-white rounded-2xl border p-4 flex flex-col justify-between gap-2.5 ${
                    d.tier === 'cet4'
                      ? 'border-amber-200/90'
                      : d.tier === 'cet6'
                        ? 'border-indigo-200/90'
                        : 'border-slate-200/90'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`font-bold text-base px-1 py-0.5 rounded ${
                            d.tier === 'cet4'
                              ? 'bg-amber-100/80 text-amber-950'
                              : d.tier === 'cet6'
                                ? 'bg-indigo-100/80 text-indigo-950'
                                : 'text-slate-900'
                          }`}
                        >
                          {d.word}
                        </span>
                        {d.phonetic && <span className="ml-2 font-mono text-[11px] text-slate-400">{d.phonetic}</span>}
                      </div>
                      <span className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${TIER_BADGE_CLS[d.tier]}`}>
                        {d.tierLabel}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-slate-700">
                      <span className="text-slate-400 mr-1">{d.pos}</span>
                      {d.meaning}
                    </div>
                    {d.collocation && (
                      <div className="text-[11px] text-[#1E3A8A] bg-blue-50/50 rounded-lg px-2 py-1">
                        搭配：{d.collocation}
                      </div>
                    )}
                    {d.example && (
                      <div className="text-[11px] text-slate-500 leading-relaxed">
                        {d.example}
                        {d.exampleCn && <div className="text-slate-400">{d.exampleCn}</div>}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() =>
                      saved
                        ? onRemoveVocab(d.word)
                        : onAddVocab({
                            word: d.word,
                            phonetic: d.phonetic,
                            pos: d.pos,
                            meaning: d.meaning,
                            example: d.example,
                          })
                    }
                    className={`w-full py-1.5 rounded-xl text-xs font-semibold border transition ${
                      saved
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                    }`}
                  >
                    {saved ? '✓ 已在生词本' : '+ 加入生词本'}
                  </button>
                </div>
              )
            })}
          </div>
          {filteredDict.length > 120 && (
            <div className="text-center text-xs text-slate-500">
              当前词库共匹配 {filteredDict.length.toLocaleString()} 词，已展示前 120 词；请用上方搜索框精准定位。
            </div>
          )}
        </div>
      )}

      {/* ==================== 全局点击查词弹窗（Portal 挂载到 body，严格居中于当前屏幕视口） ==================== */}
      {lookupWord &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            onClick={() => setLookupWord(null)}
            className="fixed inset-0 z-[90] bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-md max-h-[85vh] overflow-y-auto p-5 space-y-3.5"
            >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-rose-600">快捷查词卡片</span>
                  {activeModalEntry && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${TIER_BADGE_CLS[activeModalEntry.tier]}`}>
                      {activeModalEntry.tierLabel}
                    </span>
                  )}
                </div>
                <h4 className="text-xl font-extrabold text-slate-900 mt-0.5">
                  {activeModalEntry ? activeModalEntry.word : lookupWord}
                </h4>
                {activeModalEntry && (
                  <div className="text-xs text-slate-400 font-mono">
                    {activeModalEntry.phonetic ? `${activeModalEntry.phonetic} · ` : ''}
                    {activeModalEntry.pos}
                  </div>
                )}
              </div>
              <button onClick={() => setLookupWord(null)} className="p-1.5 rounded-xl bg-slate-100 text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            {onlineLoading ? (
              <div className="py-6 flex items-center justify-center gap-2 text-xs text-slate-500">
                <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
                正在实时查询在线英语词典…
              </div>
            ) : activeModalEntry ? (
              <div className="space-y-2.5 text-sm">
                <div className="font-semibold text-slate-800">{activeModalEntry.meaning}</div>
                {activeModalEntry.collocation && (
                  <div className="bg-blue-50/70 rounded-xl px-3 py-2 text-xs text-[#1E3A8A]">
                    <strong>高频搭配：</strong>
                    {activeModalEntry.collocation}
                  </div>
                )}
                {activeModalEntry.example && (
                  <div className="bg-slate-50 rounded-xl px-3 py-2 text-xs text-slate-700 leading-relaxed">
                    <div>{activeModalEntry.example}</div>
                    {activeModalEntry.exampleCn && <div className="text-slate-500 mt-0.5">{activeModalEntry.exampleCn}</div>}
                  </div>
                )}
                <button
                  onClick={() =>
                    inVocabBook(activeModalEntry.word)
                      ? onRemoveVocab(activeModalEntry.word)
                      : onAddVocab({
                          word: activeModalEntry.word,
                          phonetic: activeModalEntry.phonetic,
                          pos: activeModalEntry.pos,
                          meaning: activeModalEntry.meaning,
                          example: activeModalEntry.example,
                        })
                  }
                  className={`w-full py-2.5 rounded-xl text-xs font-bold ${
                    inVocabBook(activeModalEntry.word)
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-600 text-white hover:bg-rose-700'
                  }`}
                >
                  {inVocabBook(activeModalEntry.word) ? '✓ 已收录到我的生词本（点击移除）' : '+ 一键加入我的生词本'}
                </button>
              </div>
            ) : (
              <div className="space-y-3 text-xs text-slate-600">
                <p>暂未匹配到 “{lookupWord}”，可一键打开外部权威词典查看完整例句：</p>
                <div className="flex gap-2">
                  <a
                    href={`https://dictionary.cambridge.org/zhs/词典/英语-汉语-简体/${encodeURIComponent(lookupWord)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center py-2 rounded-xl bg-blue-50 text-[#1E3A8A] font-bold"
                  >
                    剑桥词典 ↗
                  </a>
                  <a
                    href={`https://dict.youdao.com/result?word=${encodeURIComponent(lookupWord)}&lang=en`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center py-2 rounded-xl bg-rose-50 text-rose-700 font-bold"
                  >
                    有道词典 ↗
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>,
        document.body,
        )}
    </div>
  )
}
