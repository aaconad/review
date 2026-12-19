import React, { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  Award,
  Bookmark,
  BookOpen,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Eye,
  EyeOff,
  FileCheck2,
  Filter,
  Flame,
  HelpCircle,
  LayoutList,
  Lightbulb,
  Maximize2,
  RotateCcw,
  Search,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Star,
  Swords,
  XCircle,
} from 'lucide-react'
import type {
  DifficultyTier,
  MathChapterBundle,
  MathPracticeProblem,
  MathQuestLevel,
} from '../types/learning'
import { EQUIV_INFINITESIMALS } from '../data/ch1Knowledge'
import { MathFormula, MathText } from './MathText'
import { DragScrollRow } from './DragScrollRow'
import { loadViewState, saveViewState } from '../utils/viewMemory'
import {
  triggerCelebrateFx,
  triggerCorrectFx,
  triggerFlipFx,
  triggerMasterFx,
  triggerUnmarkFx,
  triggerWrongFx,
} from '../utils/fxEngine'

export type MathTabId =
  | 'visual'
  | 'knowledge'
  | 'techniques'
  | 'flashcards'
  | 'quest'
  | 'practice'

export interface SubjectProgressState {
  masteredKnowledge: string[]
  knownFlashcards: string[]
  questScores: Record<string, number>
  solvedProblems: string[]
  bookmarkedProblems: string[]
}

export interface SortingSummaryRow {
  name: string
  avg: string
  worst: string
  best: string
  space: string
  stable: string
  note: string
}

interface MathSubjectShellProps {
  subjectKey: 'calculus' | 'linalg' | 'python'
  subjectTitle: string
  textbookLabel: string
  accent: 'blue' | 'indigo' | 'amber'
  chapters: MathChapterBundle[]
  allProblems: MathPracticeProblem[]
  activeChapterId: number
  activeTab: MathTabId
  progress: SubjectProgressState
  sortingTable?: SortingSummaryRow[]
  renderVisualizer: (chapterId: number) => React.ReactNode
  onSelectChapter: (chapterId: number) => void
  onSelectTab: (tab: MathTabId) => void
  onToggleProgress: (
    field: 'masteredKnowledge' | 'knownFlashcards' | 'solvedProblems' | 'bookmarkedProblems',
    id: string,
  ) => void
  onSaveQuestScore: (questId: string, score: number) => void
}

const TAG_STYLE: Record<string, string> = {
  核心定义: 'bg-blue-50 text-[#1E3A8A] border-blue-200',
  核心定理: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  重要公式: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  高频考点: 'bg-rose-50 text-rose-700 border-rose-200',
  选学拔高: 'bg-amber-50 text-amber-800 border-amber-200',
}

const TIER_STYLES: Record<DifficultyTier, { badge: string; dot: string; border: string }> = {
  基础夯实: {
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    dot: 'bg-emerald-500',
    border: 'border-l-emerald-500',
  },
  进阶强化: {
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    dot: 'bg-amber-500',
    border: 'border-l-amber-500',
  },
  压轴拔高: {
    badge: 'bg-rose-50 text-rose-800 border-rose-200',
    dot: 'bg-rose-500',
    border: 'border-l-rose-500',
  },
}

const DIFF_BADGE: Record<MathQuestLevel['difficulty'], string> = {
  入门: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  进阶: 'bg-blue-50 text-[#1E3A8A] border-blue-200',
  困难: 'bg-amber-50 text-amber-800 border-amber-200',
  Boss: 'bg-rose-50 text-rose-700 border-rose-200',
}

const PAGE_SIZE = 12

// ==================== 题目卡片 ====================
const MathProblemCard: React.FC<{
  problem: MathPracticeProblem
  chapterCode: string
  solved: boolean
  bookmarked: boolean
  onToggleSolved: () => void
  onToggleBookmark: () => void
}> = ({ problem, chapterCode, solved, bookmarked, onToggleSolved, onToggleBookmark }) => {
  const [showHint, setShowHint] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)
  const [showSolution, setShowSolution] = useState(false)
  const tierStyle = TIER_STYLES[problem.difficulty]

  return (
    <div
      className={`luojia-card bg-white rounded-3xl border border-slate-200/90 border-l-4 ${tierStyle.border} shadow-sm p-4 sm:p-6 space-y-3.5 transition hover:shadow-md`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-lg bg-slate-900 text-white">
              #{String(problem.number).padStart(3, '0')}
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
              {chapterCode}
            </span>
            <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${tierStyle.badge}`}>
              {problem.difficulty}
            </span>
            <span className="text-[11px] font-medium text-[#1E3A8A] bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full">
              {problem.source}
            </span>
          </div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900">
            <MathText text={problem.title} />
          </h3>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={onToggleBookmark}
            className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-xl border transition ${
              bookmarked
                ? 'bg-amber-50 text-amber-700 border-amber-300'
                : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
            {bookmarked ? '已收藏' : '收藏'}
          </button>
          <button
            onClick={(e) => {
              if (!solved) {
                triggerMasterFx('刷题打卡 +12 XP', e.clientX, e.clientY)
              } else {
                triggerUnmarkFx('取消打卡 -12 XP', e.clientX, e.clientY)
              }
              onToggleSolved()
            }}
            className={`btn-spring inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition ${
              solved
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-400 hover:text-emerald-700'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {solved ? '已刷' : '打卡'}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {problem.topics.map((t) => (
          <span key={t} className="text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md font-medium">
            # {t}
          </span>
        ))}
      </div>

      <div className="bg-[#FAF8F4] border border-slate-200/80 rounded-2xl px-4 py-3.5 text-sm sm:text-base text-slate-900 leading-relaxed whitespace-pre-line overflow-x-auto overflow-y-hidden">
        <MathText text={problem.statement} />
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-0.5">
        <button
          onClick={() => setShowHint((v) => !v)}
          className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl border transition ${
            showHint
              ? 'bg-amber-50 text-amber-800 border-amber-300'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          {showHint ? '隐藏提示' : '思路提示'}
        </button>

        <button
          onClick={() => setShowAnswer((v) => !v)}
          className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl border transition ${
            showAnswer
              ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          {showAnswer ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {showAnswer ? '隐藏答案' : '核对答案'}
        </button>

        <button
          onClick={() => setShowSolution((v) => !v)}
          className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl border transition ${
            showSolution
              ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
              : 'bg-blue-50 text-[#1E3A8A] border-blue-200 hover:bg-blue-100/70'
          }`}
        >
          <BookOpenCheck className="w-3.5 h-3.5" />
          {showSolution ? '收起解析' : '完整分步解析'}
        </button>
      </div>

      {showHint && (
        <div className="bg-amber-50/75 border border-amber-200/80 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-amber-950 leading-relaxed">
          <span className="font-bold text-amber-800">切入提示：</span>
          <MathText text={problem.hint} />
        </div>
      )}

      {showAnswer && (
        <div className="bg-emerald-50/75 border border-emerald-200 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-emerald-950 flex flex-wrap items-center gap-2 overflow-x-auto overflow-y-hidden">
          <span className="font-bold text-emerald-800">参考答案：</span>
          <div className="font-semibold text-emerald-900">
            <MathText text={problem.finalAnswer} />
          </div>
        </div>
      )}

      {showSolution && (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">标准分步解答</div>
          <ol className="space-y-2.5 text-xs sm:text-sm text-slate-800">
            {problem.solutionSteps.map((step, i) => (
              <li key={i} className="flex gap-2.5 leading-relaxed">
                <span className="shrink-0 w-5 h-5 rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A] text-xs font-bold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <div className="flex-1 overflow-x-auto overflow-y-hidden py-0.5">
                  <MathText text={step} />
                </div>
              </li>
            ))}
          </ol>
          <div className="pt-2 border-t border-slate-200/80 text-xs text-slate-700 flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900">复盘锦囊：</span>
              <MathText text={problem.takeaway} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export const MathSubjectShell: React.FC<MathSubjectShellProps> = ({
  subjectKey,
  subjectTitle,
  textbookLabel,
  accent,
  chapters,
  allProblems,
  activeChapterId,
  activeTab,
  progress,
  sortingTable,
  renderVisualizer,
  onSelectChapter,
  onSelectTab,
  onToggleProgress,
  onSaveQuestScore,
}) => {
  const chapter = chapters.find((c) => c.id === activeChapterId) || chapters[0]

  const memKey = `math:${subjectKey}:ch${chapter.id}`
  const initMem = useMemo(
    () =>
      loadViewState(memKey, {
        selectedSection: '全部',
        fcIdx: 0,
        scope: 'chapter' as 'chapter' | 'all',
        tier: '全部' as '全部' | DifficultyTier,
        searchKw: '',
        onlyBookmarked: false,
        viewMode: 'list' as 'list' | 'focus',
        page: 1,
        focusIdx: 0,
      }),
    [memKey],
  )

  // 知识点小节筛选
  const [selectedSection, setSelectedSection] = useState(initMem.selectedSection)
  const [showEquivTable, setShowEquivTable] = useState(true)

  // 解题技巧折叠
  const [expandedTechId, setExpandedTechId] = useState<string>(chapter.techniques[0]?.id || '')

  // 闪卡状态
  const [fcIdx, setFcIdx] = useState(initMem.fcIdx)
  const [fcFlipped, setFcFlipped] = useState(false)
  const [fcOnlyUnlearned, setFcOnlyUnlearned] = useState(false)
  const [fcOrder, setFcOrder] = useState<string[]>(() => chapter.flashcards.map((c) => c.id))

  // 闯关状态
  const [activeQuest, setActiveQuest] = useState<MathQuestLevel | null>(null)
  const [qIdx, setQIdx] = useState(0)
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null)
  const [qAnswers, setQAnswers] = useState<boolean[]>([])
  const [qFinished, setQFinished] = useState(false)

  // 刷题馆状态（实时记忆页码、题号与筛选）
  const [scope, setScope] = useState<'chapter' | 'all'>(initMem.scope)
  const [tier, setTier] = useState<'全部' | DifficultyTier>(initMem.tier)
  const [searchKw, setSearchKw] = useState(initMem.searchKw)
  const [onlyBookmarked, setOnlyBookmarked] = useState(initMem.onlyBookmarked)
  const [viewMode, setViewMode] = useState<'list' | 'focus'>(initMem.viewMode)
  const [page, setPage] = useState(initMem.page)
  const [focusIdx, setFocusIdx] = useState(initMem.focusIdx)

  // 切换章节时自动恢复该章节上次记忆的刷题/闪卡位置
  useEffect(() => {
    const saved = loadViewState(memKey, {
      selectedSection: '全部',
      fcIdx: 0,
      scope: 'chapter' as 'chapter' | 'all',
      tier: '全部' as '全部' | DifficultyTier,
      searchKw: '',
      onlyBookmarked: false,
      viewMode: 'list' as 'list' | 'focus',
      page: 1,
      focusIdx: 0,
    })
    setSelectedSection(saved.selectedSection)
    setExpandedTechId(chapter.techniques[0]?.id || '')
    setFcOrder(chapter.flashcards.map((c) => c.id))
    setFcIdx(saved.fcIdx)
    setFcFlipped(false)
    setActiveQuest(null)
    setScope(saved.scope)
    setTier(saved.tier)
    setSearchKw(saved.searchKw)
    setOnlyBookmarked(saved.onlyBookmarked)
    setViewMode(saved.viewMode)
    setPage(saved.page)
    setFocusIdx(saved.focusIdx)
  }, [memKey, chapter.id, subjectKey])

  // 实时写入本地记忆
  useEffect(() => {
    saveViewState(memKey, {
      selectedSection,
      fcIdx,
      scope,
      tier,
      searchKw,
      onlyBookmarked,
      viewMode,
      page,
      focusIdx,
    })
  }, [memKey, selectedSection, fcIdx, scope, tier, searchKw, onlyBookmarked, viewMode, page, focusIdx])

  const primaryBg =
    accent === 'indigo'
      ? 'bg-indigo-700'
      : accent === 'amber'
        ? 'bg-amber-600'
        : 'bg-[#1E3A8A]'
  const primaryText =
    accent === 'indigo'
      ? 'text-indigo-700'
      : accent === 'amber'
        ? 'text-amber-700'
        : 'text-[#1E3A8A]'
  const heroGradient =
    accent === 'indigo'
      ? 'from-indigo-800 via-indigo-700 to-slate-900'
      : accent === 'amber'
        ? 'from-amber-700 via-amber-600 to-slate-900'
        : 'from-[#1E3A8A] via-[#1E40AF] to-[#172554]'

  // 知识点过滤
  const filteredKnowledge = useMemo(() => {
    if (selectedSection === '全部') return chapter.knowledge
    return chapter.knowledge.filter((k) => k.section === selectedSection)
  }, [chapter.knowledge, selectedSection])

  // 闪卡过滤
  const activeFlashcards = useMemo(() => {
    const map = new Map(chapter.flashcards.map((c) => [c.id, c]))
    const ordered = fcOrder.length > 0 ? fcOrder.map((id) => map.get(id)).filter(Boolean) : chapter.flashcards
    return (ordered as typeof chapter.flashcards).filter((c) =>
      fcOnlyUnlearned ? !progress.knownFlashcards.includes(c.id) : true,
    )
  }, [chapter.flashcards, fcOrder, fcOnlyUnlearned, progress.knownFlashcards])

  const safeFcIdx = activeFlashcards.length === 0 ? 0 : Math.min(fcIdx, activeFlashcards.length - 1)
  const curFlashcard = activeFlashcards[safeFcIdx]

  // 刷题馆过滤
  const sourceProblems = scope === 'chapter' ? chapter.problems : allProblems
  const filteredProblems = useMemo(() => {
    const kw = searchKw.trim().toLowerCase()
    return sourceProblems
      .filter((p) => (tier === '全部' ? true : p.difficulty === tier))
      .filter((p) => (onlyBookmarked ? progress.bookmarkedProblems.includes(p.id) : true))
      .filter((p) =>
        kw
          ? p.title.toLowerCase().includes(kw) ||
            p.source.toLowerCase().includes(kw) ||
            p.topics.some((t) => t.toLowerCase().includes(kw)) ||
            String(p.number).includes(kw)
          : true,
      )
  }, [sourceProblems, tier, onlyBookmarked, progress.bookmarkedProblems, searchKw])

  const totalPages = Math.max(1, Math.ceil(filteredProblems.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageProblems = filteredProblems.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)
  const safeFocusIdx = filteredProblems.length === 0 ? 0 : Math.min(focusIdx, filteredProblems.length - 1)

  const chapterCodeMap = useMemo(
    () => Object.fromEntries(chapters.map((c) => [c.id, c.code])),
    [chapters],
  )

  const totalQuestQuestions = useMemo(
    () => chapters.reduce((s, c) => s + c.quests.reduce((a, q) => a + q.questions.length, 0), 0),
    [chapters],
  )

  const navItems: { id: MathTabId; label: string; icon: React.ReactNode; highlight?: boolean }[] = [
    { id: 'visual', label: '视觉探索馆', icon: <Activity className="w-4 h-4" /> },
    { id: 'knowledge', label: '必备知识点', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'techniques', label: '解题技巧', icon: <Compass className="w-4 h-4" /> },
    { id: 'flashcards', label: '速记闪卡', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'quest', label: '章节闯关', icon: <Swords className="w-4 h-4" /> },
    {
      id: 'practice',
      label: `真题刷题 (${allProblems.length}题)`,
      icon: <FileCheck2 className="w-4 h-4" />,
      highlight: true,
    },
  ]

  return (
    <div className="space-y-5">
      {/* 顶部章节胶囊切换条 */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-4 shadow-sm space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="font-bold text-slate-800 flex items-center gap-2">
            <span>{subjectTitle}</span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-500 font-medium">{textbookLabel}</span>
          </div>
          <div className="text-slate-500 font-medium">
            总题量：<strong className={primaryText}>{allProblems.length + totalQuestQuestions}</strong> 题（真题馆 {allProblems.length} + 闯关 {totalQuestQuestions}）
          </div>
        </div>

        <DragScrollRow innerClassName="flex items-center gap-1.5 pb-0.5 px-1">
          {chapters.map((ch) => {
            const active = ch.id === chapter.id
            const solvedInCh = ch.problems.filter((p) => progress.solvedProblems.includes(p.id)).length
            return (
              <button
                key={ch.id}
                onClick={() => onSelectChapter(ch.id)}
                className={`shrink-0 px-3 py-2 rounded-xl border text-left transition ${
                  active
                    ? `${primaryBg} text-white border-transparent shadow-sm`
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <span>{ch.code}</span>
                  <span>{ch.title}</span>
                </div>
                <div className={`text-[10px] mt-0.5 ${active ? 'text-blue-100' : 'text-slate-400'}`}>
                  已刷 {solvedInCh}/{ch.problems.length} 题
                </div>
              </button>
            )
          })}
        </DragScrollRow>
      </div>

      {/* 本章 Hero 横幅（刷题页隐藏以节省空间） */}
      {activeTab !== 'practice' && (
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold px-3 py-0.5 rounded-full bg-blue-50 text-[#1E3A8A] border border-blue-100">
                <span>
                  {chapter.code} · {chapter.title}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{chapter.subtitle}</h2>
            </div>

            <div className="shrink-0 bg-[#FAF8F4] border border-slate-200 rounded-2xl px-4 py-3 overflow-x-auto overflow-y-hidden max-w-full md:max-w-[340px]">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                本章灵魂公式
              </div>
              <div className={primaryText}>
                <MathFormula tex={chapter.keyFormula} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 六大模块 Tab */}
      <nav className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar md:flex-wrap -mx-3.5 px-3.5 sm:mx-0 sm:px-0 py-0.5">
        {navItems.map((item) => {
          const active = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border transition-all ${
                active
                  ? item.highlight
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                    : `${primaryBg} text-white border-transparent shadow-md`
                  : item.highlight
                    ? 'bg-emerald-50/70 text-emerald-800 border-emerald-200 hover:bg-emerald-100/70'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* ==================== 1. 视觉探索馆 ==================== */}
      {activeTab === 'visual' && renderVisualizer(chapter.id)}

      {/* ==================== 2. 必备知识点 ==================== */}
      {activeTab === 'knowledge' && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">
                {chapter.code} {chapter.title} · 必备知识点
              </h3>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl">
                已掌握 {chapter.knowledge.filter((k) => progress.masteredKnowledge.includes(k.id)).length} / {chapter.knowledge.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[{ code: '全部', title: '全部小节' }, ...chapter.sections].map((sec) => (
                <button
                  key={sec.code}
                  onClick={() => setSelectedSection(sec.code)}
                  className={`px-3 py-1 rounded-xl text-xs font-medium border transition ${
                    selectedSection === sec.code
                      ? `${primaryBg} text-white border-transparent`
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {sec.code === '全部' ? sec.title : `${sec.code} ${sec.title}`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredKnowledge.map((item) => {
              const mastered = progress.masteredKnowledge.includes(item.id)
              return (
                <div
                  key={item.id}
                  className={`luojia-card bg-white rounded-2xl border p-4 sm:p-5 space-y-3 transition ${
                    mastered ? 'border-emerald-300 bg-emerald-50/15' : 'border-slate-200/90 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-semibold text-slate-400">{item.sectionTitle}</span>
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${TAG_STYLE[item.tag] || ''}`}>
                          {item.tag}
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-slate-900">
                        <MathText text={item.title} />
                      </h4>
                    </div>
                    <button
                      onClick={(e) => {
                        if (!mastered) {
                          triggerMasterFx('掌握考点 +10 XP', e.clientX, e.clientY)
                        } else {
                          triggerUnmarkFx('取消掌握 -10 XP', e.clientX, e.clientY)
                        }
                        onToggleProgress('masteredKnowledge', item.id)
                      }}
                      className={`btn-spring shrink-0 inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-xl border transition ${
                        mastered
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-400'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {mastered ? '已掌握' : '打卡'}
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <MathText text={item.summary} />
                  </p>

                  {item.formula && (
                    <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl px-3.5 py-2.5 overflow-x-auto overflow-y-hidden">
                      <MathFormula tex={item.formula} display />
                    </div>
                  )}

                  <div className="bg-blue-50/60 border border-blue-100 rounded-xl px-3.5 py-2.5 text-xs text-slate-700 flex gap-2">
                    <Lightbulb className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#1E3A8A]">直观理解：</span>
                      <MathText text={item.intuition} />
                    </div>
                  </div>

                  {item.pitfall && (
                    <div className="bg-rose-50/65 border border-rose-100 rounded-xl px-3.5 py-2.5 text-xs text-rose-900 flex gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-rose-700">易错警报：</span>
                        <MathText text={item.pitfall} />
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* 高数第 1 章保留等价无穷小速查表 */}
          {subjectKey === 'calculus' && chapter.id === 1 && (
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
              <div className="px-5 py-4 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-300 shrink-0" />
                  <div>
                    <h3 className="font-bold text-sm sm:text-base">
                      期末必背：当 <MathFormula tex="x \to 0" /> 时的等价无穷小黄金速查表
                    </h3>
                  </div>
                </div>
                <button
                  onClick={() => setShowEquivTable((v) => !v)}
                  className="text-xs px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 shrink-0"
                >
                  {showEquivTable ? '收起' : '展开'}
                </button>
              </div>
              {showEquivTable && (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs sm:text-sm min-w-[540px]">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-left text-xs text-slate-500">
                        <th className="py-2.5 px-4">原始无穷小</th>
                        <th className="py-2.5 px-4">等价主部</th>
                        <th className="py-2.5 px-4">高阶展开参考</th>
                        <th className="py-2.5 px-4">批注</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {EQUIV_INFINITESIMALS.map((row, idx) => (
                        <tr key={idx} className="hover:bg-blue-50/30">
                          <td className="py-2.5 px-4"><MathFormula tex={row.expr} /></td>
                          <td className="py-2.5 px-4 text-[#1E3A8A] font-semibold"><MathFormula tex={`\\sim\\; ${row.equiv}`} /></td>
                          <td className="py-2.5 px-4 text-slate-600">{row.higherOrder && <MathFormula tex={row.higherOrder} />}</td>
                          <td className="py-2.5 px-4 text-xs text-slate-600"><MathText text={row.note} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Python 第 6 章展示八大经典排序算法黄金速查表 */}
          {subjectKey === 'python' && chapter.id === 6 && sortingTable && sortingTable.length > 0 && (
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
              <div className="px-5 py-4 bg-gradient-to-r from-amber-700 to-amber-600 text-white flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-200 shrink-0" />
                  <h3 className="font-bold text-sm sm:text-base">
                    期末必背：八大经典排序算法时间/空间复杂度与稳定性黄金速查表
                  </h3>
                </div>
                <button
                  onClick={() => setShowEquivTable((v) => !v)}
                  className="text-xs px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 shrink-0"
                >
                  {showEquivTable ? '收起' : '展开'}
                </button>
              </div>
              {showEquivTable && (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs sm:text-sm min-w-[620px]">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-left text-xs text-slate-500">
                        <th className="py-2.5 px-3.5">排序算法</th>
                        <th className="py-2.5 px-3.5">平均时间</th>
                        <th className="py-2.5 px-3.5">最坏时间</th>
                        <th className="py-2.5 px-3.5">最好时间</th>
                        <th className="py-2.5 px-3.5">空间</th>
                        <th className="py-2.5 px-3.5">稳定性</th>
                        <th className="py-2.5 px-3.5">核心要点</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {sortingTable.map((row, idx) => (
                        <tr key={idx} className="hover:bg-amber-50/35">
                          <td className="py-2.5 px-3.5 font-bold text-slate-900">{row.name}</td>
                          <td className="py-2.5 px-3.5"><MathText text={row.avg} /></td>
                          <td className="py-2.5 px-3.5"><MathText text={row.worst} /></td>
                          <td className="py-2.5 px-3.5"><MathText text={row.best} /></td>
                          <td className="py-2.5 px-3.5"><MathText text={row.space} /></td>
                          <td className="py-2.5 px-3.5">
                            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${row.stable.includes('不') ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'}`}>
                              {row.stable}
                            </span>
                          </td>
                          <td className="py-2.5 px-3.5 text-xs text-slate-600"><MathText text={row.note} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================== 3. 解题技巧 ==================== */}
      {activeTab === 'techniques' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Compass className={`w-5 h-5 ${primaryText}`} />
              {chapter.code} {chapter.title} · 期末高分解题必杀技
            </h3>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-xl">
              <Flame className="w-3.5 h-3.5 text-amber-600" />
              共 {chapter.techniques.length} 套破题模板
            </span>
          </div>

          {chapter.techniques.map((tech) => {
            const isOpen = expandedTechId === tech.id
            return (
              <div
                key={tech.id}
                className={`bg-white rounded-2xl border transition overflow-hidden ${
                  isOpen ? 'border-[#1E3A8A]/40 shadow-md' : 'border-slate-200/90 shadow-sm'
                }`}
              >
                <button
                  onClick={() => setExpandedTechId(isOpen ? '' : tech.id)}
                  className="w-full text-left px-4 sm:px-5 py-4 flex items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${primaryBg} text-white`}>
                        {tech.badge}
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-slate-900">
                        <MathText text={tech.title} />
                      </h4>
                    </div>
                    <p className="text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">适用：</span>
                      <MathText text={tech.scenario} />
                    </p>
                  </div>
                  <div className="shrink-0 w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-slate-100 space-y-4">
                    <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl px-4 py-2.5 overflow-x-auto overflow-y-hidden">
                      <MathFormula tex={tech.keyFormula} display />
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="bg-blue-50/40 border border-blue-100 rounded-xl p-4 space-y-2">
                        <div className="text-xs font-bold text-[#1E3A8A]">标准操作流水线</div>
                        <ol className="space-y-2 text-xs sm:text-sm text-slate-700">
                          {tech.steps.map((st, i) => (
                            <li key={i} className="flex gap-2 leading-relaxed">
                              <span className={`shrink-0 w-5 h-5 rounded-full ${primaryBg} text-white text-xs font-bold flex items-center justify-center mt-0.5`}>
                                {i + 1}
                              </span>
                              <span><MathText text={st} /></span>
                            </li>
                          ))}
                        </ol>
                      </div>
                      <div className="bg-emerald-50/35 border border-emerald-100 rounded-xl p-4 space-y-2">
                        <div className="text-xs font-bold text-emerald-800">
                          <MathText text={tech.exampleTitle} />
                        </div>
                        <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                          {tech.exampleSteps.map((st, idx) => (
                            <div key={idx} className="leading-relaxed pl-3 border-l-2 border-emerald-300 overflow-x-auto overflow-y-hidden">
                              <MathText text={st} />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="bg-rose-50/70 border border-rose-200/70 rounded-xl px-4 py-3 text-xs text-rose-900 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-rose-700">防失分红线：</span>
                        <MathText text={tech.warning} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* ==================== 4. 速记闪卡 ==================== */}
      {activeTab === 'flashcards' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {chapter.code} 速记闪卡（{chapter.flashcards.length} 张）
              </h3>
              <p className="text-xs text-slate-500">点击卡片翻转背诵公式与口诀</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={fcOnlyUnlearned}
                  onChange={(e) => {
                    setFcOnlyUnlearned(e.target.checked)
                    setFcIdx(0)
                    setFcFlipped(false)
                  }}
                />
                仅未牢记
              </label>
              <button
                onClick={() => {
                  setFcFlipped(false)
                  setFcIdx(0)
                  setFcOrder((prev) => [...prev].sort(() => Math.random() - 0.5))
                }}
                className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
              >
                <Shuffle className="w-3.5 h-3.5" />
                洗牌
              </button>
            </div>
          </div>

          {curFlashcard ? (
            <div className="max-w-2xl mx-auto space-y-4">
              <div className="flex justify-between text-xs text-slate-500 px-1">
                <span>
                  第 <strong>{safeFcIdx + 1}</strong> / {activeFlashcards.length} 张 · {curFlashcard.category}
                </span>
                <span>点击卡片翻转 ↻</span>
              </div>

              <div
                onClick={() => {
                  triggerFlipFx()
                  setFcFlipped((f) => !f)
                }}
                className="perspective-1200 cursor-pointer select-none"
              >
                <div
                  className={`relative w-full min-h-[290px] sm:min-h-[320px] transition-transform duration-500 transform-style-3d ${
                    fcFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border-2 border-slate-200 shadow-lg p-5 sm:p-8 flex flex-col justify-between">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-[#1E3A8A] self-start">
                      提问面 · {curFlashcard.category}
                    </span>
                    <div className="my-auto py-4 text-center space-y-2.5 overflow-x-auto overflow-y-hidden">
                      <h4 className="text-lg sm:text-xl font-bold text-slate-900">
                        <MathText text={curFlashcard.frontTitle} />
                      </h4>
                      <div className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        <MathText text={curFlashcard.frontBody} />
                      </div>
                    </div>
                    <div className="text-center text-xs text-slate-400">点击翻面核对答案</div>
                  </div>

                  <div className={`absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br ${heroGradient} text-white rounded-3xl border-2 border-transparent shadow-xl p-5 sm:p-8 flex flex-col justify-between`}>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/15 text-blue-100 self-start">
                      答案与口诀面
                    </span>
                    <div className="my-auto py-3 text-center space-y-2.5 overflow-x-auto overflow-y-hidden">
                      <h4 className="text-base sm:text-lg font-bold text-amber-300">
                        <MathText text={curFlashcard.backTitle} />
                      </h4>
                      <div className="text-sm sm:text-base text-blue-50 leading-relaxed">
                        <MathText text={curFlashcard.backBody} />
                      </div>
                    </div>
                    {curFlashcard.mnemonic && (
                      <div className="bg-white/10 border border-white/15 rounded-xl px-3.5 py-2 text-xs text-amber-200 text-center">
                        <MathText text={curFlashcard.mnemonic} />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setFcFlipped(false)
                    setFcIdx((i) => (i - 1 + activeFlashcards.length) % activeFlashcards.length)
                  }}
                  className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-medium"
                >
                  <ChevronLeft className="w-4 h-4" />
                  上一张
                </button>
                <button
                  onClick={(e) => {
                    if (!progress.knownFlashcards.includes(curFlashcard.id)) {
                      triggerMasterFx('闪卡牢记 +10 XP', e.clientX, e.clientY)
                    } else {
                      triggerUnmarkFx('取消牢记 -10 XP', e.clientX, e.clientY)
                    }
                    onToggleProgress('knownFlashcards', curFlashcard.id)
                  }}
                  className={`btn-spring inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                    progress.knownFlashcards.includes(curFlashcard.id)
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-emerald-700 border-emerald-300'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  {progress.knownFlashcards.includes(curFlashcard.id) ? '已牢记' : '标为牢记'}
                </button>
                <button
                  onClick={() => {
                    setFcFlipped(false)
                    setFcIdx((i) => (i + 1) % activeFlashcards.length)
                  }}
                  className={`inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl ${primaryBg} text-white text-xs sm:text-sm font-medium`}
                >
                  下一张
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-2">
              <div className="font-bold text-emerald-700">本章卡片已全部牢记 🎉</div>
              <button
                onClick={() => setFcOnlyUnlearned(false)}
                className={`px-4 py-2 rounded-xl ${primaryBg} text-white text-xs font-semibold`}
              >
                查看全部复盘
              </button>
            </div>
          )}
        </div>
      )}

      {/* ==================== 5. 章节闯关 ==================== */}
      {activeTab === 'quest' && (
        <div>
          {activeQuest ? (
            qFinished ? (
              <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 text-center space-y-4">
                <div className="inline-flex w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-500 items-center justify-center">
                  <Award className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{activeQuest.title} · 通关结算</h3>
                <div className="text-sm text-slate-700">
                  答对 <strong className="text-emerald-700 text-lg">{qAnswers.filter(Boolean).length}</strong> / {activeQuest.questions.length} 题
                </div>
                <div className="flex justify-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      setQIdx(0)
                      setSelectedOpt(null)
                      setQAnswers([])
                      setQFinished(false)
                    }}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 text-sm"
                  >
                    <RotateCcw className="w-4 h-4" />
                    再刷一遍
                  </button>
                  <button
                    onClick={() => setActiveQuest(null)}
                    className={`px-5 py-2 rounded-xl ${primaryBg} text-white text-sm font-semibold`}
                  >
                    返回关卡地图
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-w-3xl mx-auto space-y-4">
                <div className="flex items-center justify-between bg-white rounded-2xl border border-slate-200 px-4 py-3">
                  <button
                    onClick={() => setActiveQuest(null)}
                    className="text-xs font-semibold text-slate-600 px-2.5 py-1 rounded-lg bg-slate-100"
                  >
                    ← 退出
                  </button>
                  <span className="font-bold text-sm text-slate-900">{activeQuest.title}</span>
                  <span className="text-xs text-slate-500">
                    {qIdx + 1} / {activeQuest.questions.length}
                  </span>
                </div>

                {(() => {
                  const q = activeQuest.questions[qIdx]
                  const answered = selectedOpt !== null
                  const ok = selectedOpt === q.correctIndex
                  return (
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-4">
                      <div className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed overflow-x-auto overflow-y-hidden">
                        <MathText text={q.prompt} />
                      </div>
                      <div className="space-y-2.5">
                        {q.options.map((opt, idx) => {
                          let cls = 'border-slate-200 bg-white hover:border-blue-300 text-slate-800'
                          if (answered) {
                            if (idx === q.correctIndex) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold animate-pop-correct'
                            else if (idx === selectedOpt) cls = 'border-rose-400 bg-rose-50 text-rose-900 animate-shake-wrong'
                            else cls = 'border-slate-200 bg-slate-50 text-slate-400'
                          }
                          return (
                            <button
                              key={idx}
                              disabled={answered}
                              onClick={(e) => {
                                setSelectedOpt(idx)
                                const isRight = idx === q.correctIndex
                                setQAnswers((prev) => [...prev, isRight])
                                if (isRight) {
                                  triggerCorrectFx(e.clientX, e.clientY, 0, '答对了 ✓')
                                } else {
                                  triggerWrongFx()
                                }
                              }}
                              className={`btn-spring w-full text-left px-4 py-3 rounded-2xl border-2 transition flex items-center gap-3 ${cls}`}
                            >
                              <span className="shrink-0 w-7 h-7 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center">
                                {String.fromCharCode(65 + idx)}
                              </span>
                              <span className="text-sm sm:text-base overflow-x-auto overflow-y-hidden">
                                <MathText text={opt} />
                              </span>
                            </button>
                          )
                        })}
                      </div>

                      {answered && (
                        <div className={`rounded-2xl border p-4 space-y-2 ${ok ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'}`}>
                          <div className="flex items-center gap-2 font-bold text-sm">
                            {ok ? (
                              <>
                                <CheckCircle2 className="w-5 h-5 text-emerald-600" /> 回答正确！
                              </>
                            ) : (
                              <>
                                <XCircle className="w-5 h-5 text-rose-600" /> 正确答案：{String.fromCharCode(65 + q.correctIndex)}
                              </>
                            )}
                          </div>
                          <div className="text-xs sm:text-sm text-slate-700 leading-relaxed overflow-x-auto overflow-y-hidden">
                            <MathText text={q.explanation} />
                          </div>
                          <div className="flex justify-end pt-1">
                            <button
                              onClick={() => {
                                if (qIdx + 1 < activeQuest.questions.length) {
                                  setQIdx((i) => i + 1)
                                  setSelectedOpt(null)
                                } else {
                                  const score = qAnswers.filter(Boolean).length
                                  const prevBest = progress.questScores[activeQuest.id] ?? 0
                                  if (score > prevBest) {
                                    onSaveQuestScore(activeQuest.id, score)
                                    const gained = (score - prevBest) * 15
                                    if (score === activeQuest.questions.length) {
                                      triggerCelebrateFx(`🏆 满分通关！闯关突破 +${gained} XP`)
                                    } else {
                                      triggerMasterFx(`刷新纪录 +${gained} XP`)
                                    }
                                  } else if (score === activeQuest.questions.length) {
                                    triggerCelebrateFx(`🏆 太棒了！${activeQuest.title} 满分通关`)
                                  }
                                  setQFinished(true)
                                }
                              }}
                              className={`inline-flex items-center gap-1 px-4 py-2 rounded-xl ${primaryBg} text-white text-xs sm:text-sm font-semibold`}
                            >
                              {qIdx + 1 < activeQuest.questions.length ? '下一题' : '结算本关'}
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })()}
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {chapter.quests.map((quest) => {
                const best = progress.questScores[quest.id] ?? 0
                const total = quest.questions.length
                const stars = best === total ? 3 : best >= total - 1 ? 2 : best >= 1 ? 1 : 0
                return (
                  <div
                    key={quest.id}
                    className="luojia-card bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 flex flex-col justify-between gap-4 hover:border-blue-300 transition"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-white">
                            第 {quest.levelNumber} 关
                          </span>
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${DIFF_BADGE[quest.difficulty]}`}>
                            {quest.difficulty}
                          </span>
                        </div>
                        <div className="flex gap-0.5">
                          {[1, 2, 3].map((s) => (
                            <Star key={s} className={`w-4 h-4 ${s <= stars ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} />
                          ))}
                        </div>
                      </div>
                      <h4 className="text-base font-bold text-slate-900">{quest.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        <MathText text={quest.description} />
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        最佳 {best}/{total}
                      </span>
                      <button
                        onClick={() => {
                          setActiveQuest(quest)
                          setQIdx(0)
                          setSelectedOpt(null)
                          setQAnswers([])
                          setQFinished(false)
                        }}
                        className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl ${primaryBg} text-white text-xs font-semibold`}
                      >
                        开始闯关
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== 6. 分级真题刷题馆 (200+题) ==================== */}
      {activeTab === 'practice' && (
        <div className="space-y-4">
          <div className={`bg-gradient-to-br ${heroGradient} text-white rounded-3xl p-5 sm:p-6 shadow-lg`}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-blue-200">
                  {subjectTitle} · 全科 {allProblems.length} 道分级真题/习题库
                </div>
                <h3 className="text-xl sm:text-2xl font-bold">
                  {scope === 'chapter'
                    ? `${chapter.code} ${chapter.title}（${chapter.problems.length} 题）`
                    : `全学科总刷题库（${allProblems.length} 题）`}
                </h3>
              </div>
              <div className="bg-white/10 border border-white/15 rounded-2xl px-4 py-3 min-w-[170px]">
                <div className="text-xs text-blue-100">全学科已刷进度</div>
                <div className="text-xl font-bold mt-0.5">
                  {allProblems.filter((p) => progress.solvedProblems.includes(p.id)).length}
                  <span className="text-xs font-normal text-blue-200"> / {allProblems.length} 题</span>
                </div>
              </div>
            </div>
          </div>

          {/* 筛选工具栏 */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
                <button
                  onClick={() => {
                    setScope('chapter')
                    setPage(1)
                    setFocusIdx(0)
                  }}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    scope === 'chapter' ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-slate-600'
                  }`}
                >
                  仅看{chapter.code} ({chapter.problems.length})
                </button>
                <button
                  onClick={() => {
                    setScope('all')
                    setPage(1)
                    setFocusIdx(0)
                  }}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    scope === 'all' ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-slate-600'
                  }`}
                >
                  全学科总题库 ({allProblems.length})
                </button>
              </div>

              <div className="relative flex-1 min-w-[180px] max-w-xs">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchKw}
                  onChange={(e) => {
                    setSearchKw(e.target.value)
                    setPage(1)
                    setFocusIdx(0)
                  }}
                  placeholder="搜题号 / 考点 / 年份..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    setOnlyBookmarked((v) => !v)
                    setPage(1)
                  }}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border ${
                    onlyBookmarked ? 'bg-amber-50 text-amber-800 border-amber-300' : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  收藏
                </button>
                <div className="inline-flex rounded-xl bg-slate-100 p-0.5 text-xs">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-2 py-1 rounded-lg ${viewMode === 'list' ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-slate-600'}`}
                    title="列表分页"
                  >
                    <LayoutList className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setViewMode('focus')}
                    className={`px-2 py-1 rounded-lg ${viewMode === 'focus' ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-slate-600'}`}
                    title="专注单题"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
              <span className="text-xs text-slate-400 flex items-center gap-1 mr-1">
                <Filter className="w-3 h-3" /> 难度：
              </span>
              {(['全部', '基础夯实', '进阶强化', '压轴拔高'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setTier(t)
                    setPage(1)
                    setFocusIdx(0)
                  }}
                  className={`px-2.5 py-1 rounded-xl text-xs font-semibold border transition ${
                    tier === t
                      ? `${primaryBg} text-white border-transparent`
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {t}
                </button>
              ))}
              <span className="ml-auto text-xs text-slate-500">
                当前匹配 <strong>{filteredProblems.length}</strong> 题
              </span>
            </div>
          </div>

          {filteredProblems.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center text-sm text-slate-500">
              暂无符合条件的题目，请放宽筛选条件。
            </div>
          ) : viewMode === 'list' ? (
            <div className="space-y-4">
              {pageProblems.map((p) => (
                <MathProblemCard
                  key={p.id}
                  problem={p}
                  chapterCode={chapterCodeMap[p.chapterId] || `第${p.chapterId}章`}
                  solved={progress.solvedProblems.includes(p.id)}
                  bookmarked={progress.bookmarkedProblems.includes(p.id)}
                  onToggleSolved={() => onToggleProgress('solvedProblems', p.id)}
                  onToggleBookmark={() => onToggleProgress('bookmarkedProblems', p.id)}
                />
              ))}

              {/* 分页器 */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-2">
                  <button
                    disabled={safePage <= 1}
                    onClick={() => {
                      setPage((p) => Math.max(1, p - 1))
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold disabled:opacity-40"
                  >
                    上一页
                  </button>
                  <span className="text-xs font-semibold text-slate-600 px-2">
                    第 {safePage} / {totalPages} 页
                  </span>
                  <button
                    disabled={safePage >= totalPages}
                    onClick={() => {
                      setPage((p) => Math.min(totalPages, p + 1))
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className={`px-3 py-1.5 rounded-xl ${primaryBg} text-white text-xs font-semibold disabled:opacity-40`}
                  >
                    下一页
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between bg-white rounded-2xl border border-slate-200 px-4 py-2.5">
                <button
                  disabled={safeFocusIdx === 0}
                  onClick={() => setFocusIdx((i) => Math.max(0, i - 1))}
                  className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-slate-200 disabled:opacity-40"
                >
                  ← 上一题
                </button>
                <span className="text-xs font-semibold text-slate-600">
                  专注模式：{safeFocusIdx + 1} / {filteredProblems.length}
                </span>
                <button
                  disabled={safeFocusIdx >= filteredProblems.length - 1}
                  onClick={() => setFocusIdx((i) => Math.min(filteredProblems.length - 1, i + 1))}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-xl ${primaryBg} text-white disabled:opacity-40`}
                >
                  下一题 →
                </button>
              </div>
              <MathProblemCard
                key={filteredProblems[safeFocusIdx].id}
                problem={filteredProblems[safeFocusIdx]}
                chapterCode={chapterCodeMap[filteredProblems[safeFocusIdx].chapterId] || ''}
                solved={progress.solvedProblems.includes(filteredProblems[safeFocusIdx].id)}
                bookmarked={progress.bookmarkedProblems.includes(filteredProblems[safeFocusIdx].id)}
                onToggleSolved={() => onToggleProgress('solvedProblems', filteredProblems[safeFocusIdx].id)}
                onToggleBookmark={() => onToggleProgress('bookmarkedProblems', filteredProblems[safeFocusIdx].id)}
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
