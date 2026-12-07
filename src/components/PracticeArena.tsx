import React, { useMemo, useState } from 'react'
import {
  Bookmark,
  BookOpenCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Filter,
  HelpCircle,
  LayoutList,
  Maximize2,
  Sparkles,
} from 'lucide-react'
import {
  CH1_PROBLEMS,
  type DifficultyTier,
  type PracticeProblem,
} from '../data/ch1Problems'
import { MathText } from './MathText'

interface PracticeArenaProps {
  solvedIds: string[]
  bookmarkedIds: string[]
  onToggleSolved: (id: string) => void
  onToggleBookmark: (id: string) => void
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

const ALL_TOPICS = Array.from(new Set(CH1_PROBLEMS.flatMap((p) => p.topics)))

interface ProblemCardProps {
  problem: PracticeProblem
  solved: boolean
  bookmarked: boolean
  onToggleSolved: () => void
  onToggleBookmark: () => void
}

const ProblemCard: React.FC<ProblemCardProps> = ({
  problem,
  solved,
  bookmarked,
  onToggleSolved,
  onToggleBookmark,
}) => {
  const [showHint, setShowHint] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)
  const [showSolution, setShowSolution] = useState(false)

  const tierStyle = TIER_STYLES[problem.difficulty]

  return (
    <div
      className={`bg-white rounded-3xl border border-slate-200/90 border-l-4 ${tierStyle.border} shadow-sm p-5 md:p-6 space-y-4 transition hover:shadow-md`}
    >
      {/* 顶部元信息 */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-lg bg-slate-900 text-white">
              #{String(problem.number).padStart(2, '0')}
            </span>
            <span
              className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${tierStyle.badge}`}
            >
              {problem.difficulty}
            </span>
            <span className="text-xs font-medium text-[#1E3A8A] bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full">
              {problem.source}
            </span>
          </div>
          <h3 className="text-base md:text-lg font-bold text-slate-900">
            <MathText text={problem.title} />
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleBookmark}
            title="加入重点复盘 / 错题本"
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
            onClick={onToggleSolved}
            className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl border transition ${
              solved
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-400 hover:text-emerald-700'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {solved ? '已刷完' : '标记已刷'}
          </button>
        </div>
      </div>

      {/* 知识点标签 */}
      <div className="flex flex-wrap gap-1.5">
        {problem.topics.map((t) => (
          <span
            key={t}
            className="text-[11px] text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md font-medium"
          >
            # {t}
          </span>
        ))}
      </div>

      {/* 题干 */}
      <div className="bg-[#FAF8F4] border border-slate-200/80 rounded-2xl px-5 py-4 text-base text-slate-900 leading-relaxed whitespace-pre-line">
        <MathText text={problem.statement} />
      </div>

      {/* 操作按钮栏 */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          onClick={() => setShowHint((v) => !v)}
          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl border transition ${
            showHint
              ? 'bg-amber-50 text-amber-800 border-amber-300'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          {showHint ? '隐藏思路提示' : '解题思路提示'}
        </button>

        <button
          onClick={() => setShowAnswer((v) => !v)}
          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl border transition ${
            showAnswer
              ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          {showAnswer ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {showAnswer ? '隐藏答案' : '核对最终答案'}
        </button>

        <button
          onClick={() => setShowSolution((v) => !v)}
          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl border transition ${
            showSolution
              ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
              : 'bg-blue-50 text-[#1E3A8A] border-blue-200 hover:bg-blue-100/70'
          }`}
        >
          <BookOpenCheck className="w-3.5 h-3.5" />
          {showSolution ? '收起完整解析' : '展开完整分步解析'}
        </button>
      </div>

      {/* 思路提示 */}
      {showHint && (
        <div className="bg-amber-50/75 border border-amber-200/80 rounded-2xl px-4 py-3 text-sm text-amber-950 leading-relaxed">
          <span className="font-bold text-amber-800">切入提示：</span>
          <MathText text={problem.hint} />
        </div>
      )}

      {/* 最终答案 */}
      {showAnswer && (
        <div className="bg-emerald-50/75 border border-emerald-200 rounded-2xl px-4 py-3 text-sm text-emerald-950 flex flex-wrap items-center gap-2">
          <span className="font-bold text-emerald-800">参考答案：</span>
          <div className="font-semibold text-emerald-900">
            <MathText text={problem.finalAnswer} />
          </div>
        </div>
      )}

      {/* 完整分步解析 */}
      {showSolution && (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 md:p-5 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
            标准分步解答
          </div>
          <ol className="space-y-3 text-sm text-slate-800">
            {problem.solutionSteps.map((step, i) => (
              <li key={i} className="flex gap-3 leading-relaxed">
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

export const PracticeArena: React.FC<PracticeArenaProps> = ({
  solvedIds,
  bookmarkedIds,
  onToggleSolved,
  onToggleBookmark,
}) => {
  const [tier, setTier] = useState<'全部' | DifficultyTier>('全部')
  const [topic, setTopic] = useState<string>('全部')
  const [onlyBookmarked, setOnlyBookmarked] = useState(false)
  const [viewMode, setViewMode] = useState<'list' | 'focus'>('list')
  const [focusIdx, setFocusIdx] = useState(0)

  const filtered = useMemo(() => {
    return CH1_PROBLEMS.filter((p) => (tier === '全部' ? true : p.difficulty === tier))
      .filter((p) => (topic === '全部' ? true : p.topics.includes(topic)))
      .filter((p) => (onlyBookmarked ? bookmarkedIds.includes(p.id) : true))
  }, [tier, topic, onlyBookmarked, bookmarkedIds])

  const solvedCount = CH1_PROBLEMS.filter((p) => solvedIds.includes(p.id)).length
  const safeFocusIdx = filtered.length === 0 ? 0 : Math.min(focusIdx, filtered.length - 1)

  const tierCounts = {
    基础夯实: CH1_PROBLEMS.filter((p) => p.difficulty === '基础夯实').length,
    进阶强化: CH1_PROBLEMS.filter((p) => p.difficulty === '进阶强化').length,
    压轴拔高: CH1_PROBLEMS.filter((p) => p.difficulty === '压轴拔高').length,
  }

  return (
    <div className="space-y-5">
      {/* 刷题馆头部看板 */}
      <div className="bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#172554] text-white rounded-3xl p-6 md:p-7 shadow-lg shadow-blue-900/15">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 px-3 py-1 rounded-full text-blue-100">
              高数 B 上历年期中/期末真题 + 总习题一精选
            </div>
            <h2 className="text-2xl font-bold tracking-tight">
              第 1 章 专属真题刷题馆（18 道梯度精选）
            </h2>
            <p className="text-sm text-blue-100/90 max-w-2xl">
              全部题目精选自武大 2019–2025 历年期中、期末试卷与总习题一，按「基础夯实 → 进阶强化 → 压轴拔高」三级梯度编排，配规范 LaTeX 分步解答。
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-5 py-3.5 min-w-[190px]">
            <div className="text-xs text-blue-100">本章刷题进度</div>
            <div className="text-2xl font-bold mt-0.5">
              {solvedCount} <span className="text-sm font-normal text-blue-200">/ {CH1_PROBLEMS.length} 题</span>
            </div>
            <div className="w-full h-2 bg-white/20 rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-emerald-400 rounded-full transition-all duration-300"
                style={{ width: `${(solvedCount / CH1_PROBLEMS.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 筛选控制面板 */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 md:p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* 难度梯度按钮 */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5" />
              难度梯度：
            </span>
            {(['全部', '基础夯实', '进阶强化', '压轴拔高'] as const).map((t) => {
              const active = tier === t
              return (
                <button
                  key={t}
                  onClick={() => {
                    setTier(t)
                    setFocusIdx(0)
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {t !== '全部' && (
                    <span className={`w-2 h-2 rounded-full ${TIER_STYLES[t].dot}`} />
                  )}
                  {t}
                  <span className={`text-[11px] ${active ? 'text-blue-200' : 'text-slate-400'}`}>
                    ({t === '全部' ? CH1_PROBLEMS.length : tierCounts[t]})
                  </span>
                </button>
              )
            })}
          </div>

          {/* 视图切换 + 错题收藏过滤 */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setOnlyBookmarked((v) => !v)
                setFocusIdx(0)
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                onlyBookmarked
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${onlyBookmarked ? 'fill-amber-500' : ''}`} />
              重点收藏 ({bookmarkedIds.length})
            </button>

            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                  viewMode === 'list' ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-slate-600'
                }`}
              >
                <LayoutList className="w-3.5 h-3.5" />
                列表总览
              </button>
              <button
                onClick={() => setViewMode('focus')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                  viewMode === 'focus' ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-slate-600'
                }`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                专注单题
              </button>
            </div>
          </div>
        </div>

        {/* 知识点标签筛选 */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
          <span className="text-xs text-slate-400 mr-1">按考点筛：</span>
          {['全部', ...ALL_TOPICS].map((tp) => (
            <button
              key={tp}
              onClick={() => {
                setTopic(tp)
                setFocusIdx(0)
              }}
              className={`px-2.5 py-1 rounded-lg text-xs transition ${
                topic === tp
                  ? 'bg-blue-100 text-[#1E3A8A] font-semibold'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tp}
            </button>
          ))}
        </div>
      </div>

      {/* 题目展示区域 */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-2">
          <div className="text-base font-bold text-slate-700">当前筛选条件下暂无题目</div>
          <p className="text-xs text-slate-500">请尝试切换难度梯度、取消收藏过滤或选择“全部”考点。</p>
        </div>
      ) : viewMode === 'list' ? (
        <div className="space-y-4">
          {filtered.map((problem) => (
            <ProblemCard
              key={problem.id}
              problem={problem}
              solved={solvedIds.includes(problem.id)}
              bookmarked={bookmarkedIds.includes(problem.id)}
              onToggleSolved={() => onToggleSolved(problem.id)}
              onToggleBookmark={() => onToggleBookmark(problem.id)}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white rounded-2xl border border-slate-200 px-4 py-3">
            <button
              onClick={() => setFocusIdx((i) => Math.max(0, i - 1))}
              disabled={safeFocusIdx === 0}
              className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl border border-slate-200 disabled:opacity-40 hover:bg-slate-50"
            >
              <ChevronLeft className="w-4 h-4" />
              上一题
            </button>
            <div className="text-xs font-semibold text-slate-600">
              专注模式：第 <span className="text-[#1E3A8A] font-bold">{safeFocusIdx + 1}</span> / {filtered.length} 题
            </div>
            <button
              onClick={() => setFocusIdx((i) => Math.min(filtered.length - 1, i + 1))}
              disabled={safeFocusIdx === filtered.length - 1}
              className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl bg-[#1E3A8A] text-white disabled:opacity-40 hover:bg-[#172554]"
            >
              下一题
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <ProblemCard
            key={filtered[safeFocusIdx].id}
            problem={filtered[safeFocusIdx]}
            solved={solvedIds.includes(filtered[safeFocusIdx].id)}
            bookmarked={bookmarkedIds.includes(filtered[safeFocusIdx].id)}
            onToggleSolved={() => onToggleSolved(filtered[safeFocusIdx].id)}
            onToggleBookmark={() => onToggleBookmark(filtered[safeFocusIdx].id)}
          />
        </div>
      )}
    </div>
  )
}
