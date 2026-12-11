import React, { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  ArrowRight,
  Award,
  Bell,
  BellOff,
  BookA,
  Bookmark,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileText,
  Landmark,
  Layers,
  Pause,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Shield,
  Sparkles,
  Swords,
  Trash2,
} from 'lucide-react'
import {
  DEFAULT_STUDY_TASKS,
  SUBJECTS_LIST,
  type StudyTask,
  type SubjectInfo,
} from '../data/subjects'
import { MathFormula, MathText } from './MathText'
import type { MathTabId } from './MathSubjectShell'
import type { GlobalPomodoroAPI } from '../utils/pomodoroStore'

export interface DailyStudyCard {
  id: string
  rawId: string
  subjectId: SubjectInfo['id']
  subjectLabel: string
  chapterLabel: string
  front: string
  back: string
  mastered: boolean
  syncScore: number
  syncReason: string
  isMathText?: boolean
}

export interface HomeDashboardStats {
  pythonSolved: number
  pythonTotal: number
  calculusSolved: number
  calculusTotal: number
  linalgSolved: number
  linalgTotal: number
  englishSolved: number
  englishTotal: number
  xigaiSolved: number
  xigaiTotal: number
  militarySolved: number
  militaryTotal: number
  vocabCount: number
  totalAllQuestions: number
}

interface ReviewHomeProps {
  stats: HomeDashboardStats
  dailyCards: DailyStudyCard[]
  pomodoro: GlobalPomodoroAPI
  onToggleDailyCardMastered: (card: DailyStudyCard) => void
  onOpenPython: (tab?: MathTabId) => void
  onOpenCalculus: (tab?: MathTabId) => void
  onOpenLinalg: (tab?: MathTabId) => void
  onOpenEnglish: () => void
  onOpenXigai: () => void
  onOpenMilitary: () => void
}

const TASKS_KEY = 'review-hub-tasks-v2'
const EXAMS_KEY = 'review-hub-exams-v2'
const POMO_COUNT_KEY = 'review-hub-pomo-count-v1'

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function daysUntil(dateStr: string): number {
  const target = new Date(`${dateStr}T00:00:00`)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
}

const ACCENT_STYLES: Record<
  SubjectInfo['accent'],
  { pill: string; borderHover: string }
> = {
  blue: {
    pill: 'bg-blue-50 text-[#1E3A8A] border-blue-200',
    borderHover: 'hover:border-[#1E3A8A]/50',
  },
  indigo: {
    pill: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    borderHover: 'hover:border-indigo-400',
  },
  emerald: {
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    borderHover: 'hover:border-emerald-300',
  },
  amber: {
    pill: 'bg-amber-50 text-amber-800 border-amber-200',
    borderHover: 'hover:border-amber-300',
  },
  rose: {
    pill: 'bg-rose-50 text-rose-700 border-rose-200',
    borderHover: 'hover:border-rose-400',
  },
  slate: {
    pill: 'bg-slate-100 text-slate-700 border-slate-200',
    borderHover: 'hover:border-slate-400',
  },
}

export const ReviewHome: React.FC<ReviewHomeProps> = ({
  stats,
  dailyCards,
  pomodoro,
  onToggleDailyCardMastered,
  onOpenPython,
  onOpenCalculus,
  onOpenLinalg,
  onOpenEnglish,
  onOpenXigai,
  onOpenMilitary,
}) => {
  const [examDates, setExamDates] = useState<Record<string, string>>(() =>
    loadJSON(
      EXAMS_KEY,
      Object.fromEntries(SUBJECTS_LIST.map((s) => [s.id, s.defaultExamDate])),
    ),
  )
  const [editingExamId, setEditingExamId] = useState<string | null>(null)
  const [tasks, setTasks] = useState<StudyTask[]>(() =>
    loadJSON(TASKS_KEY, DEFAULT_STUDY_TASKS),
  )
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskSubject, setNewTaskSubject] = useState('Python')

  // 六科智能进度同步碎片抽考卡
  const [dailyFilter, setDailyFilter] = useState<'smart' | SubjectInfo['id']>('smart')
  const [dailyCardIdx, setDailyCardIdx] = useState<number>(0)
  const [dailyFlipped, setDailyFlipped] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
    } catch {
      // ignore
    }
  }, [tasks])

  useEffect(() => {
    try {
      localStorage.setItem(EXAMS_KEY, JSON.stringify(examDates))
    } catch {
      // ignore
    }
  }, [examDates])

  const examSchedule = useMemo(() => {
    return SUBJECTS_LIST.map((s) => ({
      subject: s,
      date: examDates[s.id] || s.defaultExamDate,
      days: daysUntil(examDates[s.id] || s.defaultExamDate),
    })).sort((a, b) => a.date.localeCompare(b.date))
  }, [examDates])

  const nearestExam = useMemo(() => {
    return examSchedule.find((x) => x.days >= 0) || examSchedule[0]
  }, [examSchedule])

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = newTaskTitle.trim()
    if (!trimmed) return
    setTasks((prev) => [
      { id: `t-${Date.now()}`, title: trimmed, subject: newTaskSubject, done: false },
      ...prev,
    ])
    setNewTaskTitle('')
  }

  const mm = String(Math.floor(pomodoro.secondsLeft / 60)).padStart(2, '0')
  const ss = String(pomodoro.secondsLeft % 60).padStart(2, '0')
  const pomoRatio = pomodoro.durationSec > 0 ? 1 - pomodoro.secondsLeft / pomodoro.durationSec : 0
  const circleC = 2 * Math.PI * 46

  const activeDailyPool = useMemo(() => {
    const base =
      dailyFilter === 'smart'
        ? [...dailyCards].sort((a, b) => b.syncScore - a.syncScore)
        : dailyCards
            .filter((c) => c.subjectId === dailyFilter)
            .sort((a, b) => Number(a.mastered) - Number(b.mastered) || b.syncScore - a.syncScore)
    return base
  }, [dailyCards, dailyFilter])

  const safeDailyIdx = activeDailyPool.length ? dailyCardIdx % activeDailyPool.length : 0
  const dailyCard = activeDailyPool[safeDailyIdx]
  const totalMasteredDaily = useMemo(() => dailyCards.filter((c) => c.mastered).length, [dailyCards])
  const doneTasksCount = tasks.filter((t) => t.done).length

  return (
    <div className="space-y-6">
      {/* 1. 顶部期末倒计时总控 Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#172554] text-white p-5 sm:p-7 shadow-xl shadow-blue-900/15">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold bg-white/15 backdrop-blur-sm border border-white/15 px-3 py-1 rounded-full text-blue-100">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>武汉大学数智马拉松参赛作品 · 6 门期末必考全量上线</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              珞珈智绘 · LuojiaViz
              <span className="block sm:inline sm:ml-2.5 text-base sm:text-lg font-bold text-amber-300">
                数智赋能多学科可视化期末复习平台
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
              以“直观几何 + 动态算法 + 印刷级 KaTeX + 交互挖空”重构大一理工科期末复习体验：覆盖 Python、英语、高数、习概、军理、线代全 6 科、18 大交互实验室与 {stats.totalAllQuestions}+ 分级题库，桌面手机无缝同步。
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                onClick={() => onOpenPython('visual')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold shadow-sm hover:bg-amber-300 transition"
              >
                Python (6章·首考) <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onOpenCalculus('visual')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-[#1E3A8A] text-xs sm:text-sm font-bold shadow-sm hover:bg-blue-50 transition"
              >
                高数 B 上 (7章) <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onOpenLinalg('visual')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-500 text-white text-xs sm:text-sm font-bold hover:bg-indigo-400 transition"
              >
                线代 A (5章) <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onOpenEnglish}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500 text-white text-xs sm:text-sm font-bold hover:bg-rose-400 transition"
              >
                大学英语 (6题型) <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onOpenXigai}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-600/90 text-white text-xs sm:text-sm font-bold hover:bg-red-500 transition"
              >
                习概速记 <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onOpenMilitary}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600/90 text-white text-xs sm:text-sm font-bold hover:bg-emerald-500 transition"
              >
                军理速记 <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 最近一场考试倒计时 */}
          <div className="shrink-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-5 min-w-[240px] flex sm:flex-col items-center sm:items-start justify-between gap-3">
            <div>
              <div className="text-xs text-blue-200 flex items-center gap-1.5">
                <CalendarDays className="w-3.5 h-3.5" />
                下一场考试倒计时
              </div>
              <div className="text-sm font-bold text-white mt-1">{nearestExam.subject.name}</div>
              <div className="text-[11px] text-blue-200/90 mt-0.5 font-mono">
                {nearestExam.date} {nearestExam.subject.examTime}
              </div>
            </div>
            <div className="flex items-baseline gap-1.5 sm:pt-2 sm:border-t sm:border-white/15 sm:w-full">
              <span className="text-4xl font-black text-amber-300 font-mono leading-none">
                {nearestExam.days}
              </span>
              <span className="text-xs text-blue-100 font-medium">天后开考</span>
            </div>
          </div>
        </div>

        {/* 6 宫格总进度看板 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3 mt-5 pt-5 border-t border-white/15">
          <button
            onClick={() => onOpenPython('practice')}
            className="text-left bg-white/10 hover:bg-white/15 rounded-2xl p-3 transition"
          >
            <div className="text-[11px] text-amber-200">Python（首考）</div>
            <div className="text-lg font-bold mt-0.5">
              {stats.pythonSolved}
              <span className="text-xs font-normal text-blue-200"> / {stats.pythonTotal}</span>
            </div>
          </button>
          <button
            onClick={() => onOpenCalculus('practice')}
            className="text-left bg-white/10 hover:bg-white/15 rounded-2xl p-3 transition"
          >
            <div className="text-[11px] text-blue-200">高数 B 上</div>
            <div className="text-lg font-bold mt-0.5">
              {stats.calculusSolved}
              <span className="text-xs font-normal text-blue-200"> / {stats.calculusTotal}</span>
            </div>
          </button>
          <button
            onClick={() => onOpenLinalg('practice')}
            className="text-left bg-white/10 hover:bg-white/15 rounded-2xl p-3 transition"
          >
            <div className="text-[11px] text-blue-200">线性代数 A</div>
            <div className="text-lg font-bold mt-0.5">
              {stats.linalgSolved}
              <span className="text-xs font-normal text-blue-200"> / {stats.linalgTotal}</span>
            </div>
          </button>
          <button
            onClick={onOpenEnglish}
            className="text-left bg-white/10 hover:bg-white/15 rounded-2xl p-3 transition"
          >
            <div className="text-[11px] text-blue-200">大学英语 / 词本</div>
            <div className="text-lg font-bold mt-0.5">
              {stats.englishSolved}/{stats.englishTotal}
              <span className="text-[11px] font-normal text-amber-200 ml-1">({stats.vocabCount}词)</span>
            </div>
          </button>
          <button
            onClick={onOpenXigai}
            className="text-left bg-white/10 hover:bg-white/15 rounded-2xl p-3 transition"
          >
            <div className="text-[11px] text-red-200">习概自测</div>
            <div className="text-lg font-bold mt-0.5">
              {stats.xigaiSolved}
              <span className="text-xs font-normal text-blue-200"> / {stats.xigaiTotal}</span>
            </div>
          </button>
          <button
            onClick={onOpenMilitary}
            className="text-left bg-white/10 hover:bg-white/15 rounded-2xl p-3 transition"
          >
            <div className="text-[11px] text-emerald-200">军理自测</div>
            <div className="text-lg font-bold mt-0.5">
              {stats.militarySolved}
              <span className="text-xs font-normal text-blue-200"> / {stats.militaryTotal}</span>
            </div>
          </button>
        </div>
      </section>

      {/* 2. 考试时间轴一览（严格 6 场真实考试） */}
      <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-[#1E3A8A]" />
            本学期期末考试日程表（共 6 门）
          </h3>
          <span className="text-[11px] text-slate-400">按开考时间排序</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {examSchedule.map(({ subject, date, days }) => {
            const isReady = subject.status === 'ready'
            return (
              <div
                key={subject.id}
                onClick={() => {
                  if (subject.id === 'python') onOpenPython('visual')
                  else if (subject.id === 'calculus') onOpenCalculus('visual')
                  else if (subject.id === 'linalg') onOpenLinalg('visual')
                  else if (subject.id === 'english') onOpenEnglish()
                  else if (subject.id === 'xigai') onOpenXigai()
                  else if (subject.id === 'military') onOpenMilitary()
                }}
                className={`rounded-2xl border p-3 transition ${
                  isReady
                    ? 'cursor-pointer bg-blue-50/40 border-blue-200 hover:border-[#1E3A8A]'
                    : 'bg-slate-50/70 border-slate-200/80'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-xs font-extrabold text-[#1E3A8A]">
                    {date.slice(5).replace('-', '.')}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">{subject.examTime}</span>
                </div>
                <div className="font-bold text-xs sm:text-sm text-slate-900 mt-1 truncate">
                  {subject.shortName}
                </div>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-[11px] font-semibold text-amber-700">
                    {days >= 0 ? `剩 ${days} 天` : '已考'}
                  </span>
                  {isReady && (
                    <span className="text-[10px] font-bold text-emerald-700">进入 →</span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 3. 六大真实考试学科卡片网格 */}
      <section className="space-y-3.5">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#1E3A8A]" />
            期末复习学科入口（仅含本学期必考 6 科）
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            全 6 门期末必考科目均已上线：4 大理工/语言主科配 18 个交互可视化实验室与 860+ 题库，习概与军理配关键词挖空背诵与论述采分框架
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {SUBJECTS_LIST.map((sub) => {
            const style = ACCENT_STYLES[sub.accent]
            const isReady = sub.status === 'ready'
            const curDate = examDates[sub.id] || sub.defaultExamDate
            const dLeft = daysUntil(curDate)

            return (
              <div
                key={sub.id}
                className={`bg-white rounded-3xl border p-5 shadow-sm transition-all flex flex-col justify-between gap-4 ${
                  isReady
                    ? `border-slate-300/90 ${style.borderHover} shadow-md`
                    : 'border-slate-200/80 bg-white/85'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {isReady ? (
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-600 text-white">
                            完整题库已上线
                          </span>
                        ) : (
                          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                            日程与计划追踪
                          </span>
                        )}
                        <span className="text-xs text-slate-400 font-medium">{sub.textbook}</span>
                      </div>
                      <h4 className="text-lg font-extrabold text-slate-900">{sub.name}</h4>
                    </div>

                    {editingExamId === sub.id ? (
                      <input
                        type="date"
                        value={curDate}
                        autoFocus
                        onBlur={() => setEditingExamId(null)}
                        onChange={(e) => {
                          setExamDates((prev) => ({ ...prev, [sub.id]: e.target.value }))
                          setEditingExamId(null)
                        }}
                        className="text-xs border border-blue-300 rounded-lg px-2 py-1 text-slate-800 bg-blue-50/40"
                      />
                    ) : (
                      <button
                        onClick={() => setEditingExamId(sub.id)}
                        title="点击修改考试日期"
                        className={`text-xs font-semibold px-2.5 py-1 rounded-xl border transition ${style.pill}`}
                      >
                        {curDate.slice(5)} {sub.examTime} · {dLeft >= 0 ? `剩 ${dLeft} 天` : '已考'}
                      </button>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{sub.subtitle}</p>

                  {sub.formulaTex && (
                    <div className="bg-[#FAF8F4] border border-slate-200/80 rounded-2xl px-3.5 py-2.5 overflow-x-auto overflow-y-hidden text-slate-800">
                      <MathFormula tex={sub.formulaTex} />
                    </div>
                  )}
                  {sub.codeBadge && (
                    <div className="bg-slate-900 text-emerald-300 font-mono text-xs rounded-2xl px-3.5 py-2.5 overflow-x-auto">
                      {sub.codeBadge}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {sub.modules.map((m) => (
                      <span key={m} className="text-[11px] font-medium px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-600">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                {sub.id === 'python' && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => onOpenPython('visual')}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold hover:bg-amber-700"
                    >
                      <Activity className="w-3.5 h-3.5" /> 算法实验
                    </button>
                    <button
                      onClick={() => onOpenPython('practice')}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
                    >
                      <FileCheck2 className="w-3.5 h-3.5" /> {stats.pythonTotal}题库
                    </button>
                    <button
                      onClick={() => onOpenPython('flashcards')}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> 速记卡
                    </button>
                    <button
                      onClick={() => onOpenPython('quest')}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-slate-900 text-amber-300 text-xs font-bold"
                    >
                      <Swords className="w-3.5 h-3.5" /> 18关闯关
                    </button>
                  </div>
                )}

                {sub.id === 'calculus' && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => onOpenCalculus('visual')}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-[#1E3A8A] text-white text-xs font-bold hover:bg-[#172554]"
                    >
                      <Activity className="w-3.5 h-3.5" /> 7章视觉
                    </button>
                    <button
                      onClick={() => onOpenCalculus('practice')}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
                    >
                      <FileCheck2 className="w-3.5 h-3.5" /> {stats.calculusTotal}题库
                    </button>
                    <button
                      onClick={() => onOpenCalculus('flashcards')}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> 速记卡
                    </button>
                    <button
                      onClick={() => onOpenCalculus('quest')}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-blue-50 text-[#1E3A8A] border border-blue-200 text-xs font-bold"
                    >
                      <Swords className="w-3.5 h-3.5" /> 闯关
                    </button>
                  </div>
                )}

                {sub.id === 'linalg' && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => onOpenLinalg('visual')}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-indigo-700 text-white text-xs font-bold hover:bg-indigo-800"
                    >
                      <Activity className="w-3.5 h-3.5" /> 5章几何
                    </button>
                    <button
                      onClick={() => onOpenLinalg('practice')}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
                    >
                      <FileCheck2 className="w-3.5 h-3.5" /> {stats.linalgTotal}题库
                    </button>
                    <button
                      onClick={() => onOpenLinalg('flashcards')}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> 速记卡
                    </button>
                    <button
                      onClick={() => onOpenLinalg('quest')}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold"
                    >
                      <Swords className="w-3.5 h-3.5" /> 闯关
                    </button>
                  </div>
                )}

                {sub.id === 'english' && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-100">
                    <button
                      onClick={onOpenEnglish}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
                    >
                      <FileCheck2 className="w-3.5 h-3.5" /> {stats.englishTotal}题库
                    </button>
                    <button
                      onClick={onOpenEnglish}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-purple-50 text-purple-800 border border-purple-200 text-xs font-bold"
                    >
                      <Layers className="w-3.5 h-3.5" /> 重难句
                    </button>
                    <button
                      onClick={onOpenEnglish}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold"
                    >
                      <Bookmark className="w-3.5 h-3.5" /> 生词本
                    </button>
                    <button
                      onClick={onOpenEnglish}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-blue-50 text-[#1E3A8A] border border-blue-200 text-xs font-bold"
                    >
                      <BookA className="w-3.5 h-3.5" /> 查词库
                    </button>
                  </div>
                )}

                {sub.id === 'xigai' && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-100">
                    <button
                      onClick={onOpenXigai}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-red-700 text-white text-xs font-bold hover:bg-red-800"
                    >
                      <Landmark className="w-3.5 h-3.5" /> 6大专题
                    </button>
                    <button
                      onClick={onOpenXigai}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> 挖空/闪卡
                    </button>
                    <button
                      onClick={onOpenXigai}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
                    >
                      <FileCheck2 className="w-3.5 h-3.5" /> {stats.xigaiTotal}题自测
                    </button>
                    <button
                      onClick={onOpenXigai}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-bold"
                    >
                      <FileText className="w-3.5 h-3.5" /> 论述框架
                    </button>
                  </div>
                )}

                {sub.id === 'military' && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-100">
                    <button
                      onClick={onOpenMilitary}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800"
                    >
                      <Shield className="w-3.5 h-3.5" /> 4大模块
                    </button>
                    <button
                      onClick={onOpenMilitary}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> 挖空/闪卡
                    </button>
                    <button
                      onClick={onOpenMilitary}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-[#1E3A8A] text-white text-xs font-bold hover:bg-[#172554]"
                    >
                      <FileCheck2 className="w-3.5 h-3.5" /> {stats.militaryTotal}题自测
                    </button>
                    <button
                      onClick={onOpenMilitary}
                      className="inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold"
                    >
                      <FileText className="w-3.5 h-3.5" /> 简答框架
                    </button>
                  </div>
                )}

                {!isReady && (
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span>可在下方复习清单添加「{sub.shortName}」每日打卡任务</span>
                    <span className="font-mono font-bold text-slate-700">{curDate.slice(5)}</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* 4. 复习计划清单 + 番茄钟 + 碎片抽考 */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                今日复习计划清单
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                已完成 {doneTasksCount} / {tasks.length} 项（本地持久化）
              </p>
            </div>
            <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all"
                style={{ width: `${tasks.length ? (doneTasksCount / tasks.length) * 100 : 0}%` }}
              />
            </div>
          </div>

          <form onSubmit={handleAddTask} className="flex flex-col sm:flex-row gap-2">
            <select
              value={newTaskSubject}
              onChange={(e) => setNewTaskSubject(e.target.value)}
              className="sm:w-28 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700"
            >
              <option value="Python">Python</option>
              <option value="大学英语">大学英语</option>
              <option value="高数 B 上">高数 B 上</option>
              <option value="习概">习概</option>
              <option value="军理">军理</option>
              <option value="线代 A">线代 A</option>
            </select>
            <div className="flex flex-1 gap-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="添加今日复习任务..."
                className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#1E3A8A]"
              />
              <button
                type="submit"
                className="shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#1E3A8A] text-white text-xs font-bold"
              >
                <Plus className="w-4 h-4" /> 添加
              </button>
            </div>
          </form>

          <div className="space-y-2 max-h-[300px] overflow-y-auto pr-0.5">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl border transition ${
                  task.done ? 'bg-emerald-50/40 border-emerald-200/70' : 'bg-slate-50/60 border-slate-200/70'
                }`}
              >
                <button
                  onClick={() =>
                    setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t)))
                  }
                  className="flex items-center gap-2.5 text-left flex-1 min-w-0"
                >
                  <span
                    className={`shrink-0 w-5 h-5 rounded-lg border flex items-center justify-center ${
                      task.done ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300'
                    }`}
                  >
                    {task.done && <Check className="w-3.5 h-3.5" />}
                  </span>
                  <span className={`text-sm ${task.done ? 'line-through text-slate-400' : 'text-slate-800 font-medium'}`}>
                    {task.title}
                  </span>
                </button>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-500">
                    {task.subject}
                  </span>
                  <button
                    onClick={() => setTasks((prev) => prev.filter((t) => t.id !== task.id))}
                    className="p-1 text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          {/* 全局持久化 25+5 番茄专注计时器（切换页面持续计时 + 浏览器通知） */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-5 h-5 text-rose-500" />
                番茄专注计时器（跨页运行）
              </h3>
              <span className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full">
                已完成 {pomodoro.completedCount} 颗 🍅
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0">
                <svg viewBox="0 0 108 108" className="w-full h-full -rotate-90">
                  <circle cx="54" cy="54" r="46" fill="none" stroke="#F1F5F9" strokeWidth="8" />
                  <circle
                    cx="54"
                    cy="54"
                    r="46"
                    fill="none"
                    stroke={pomodoro.mode === 'break' ? '#059669' : '#1E3A8A'}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circleC}
                    strokeDashoffset={circleC * (1 - pomoRatio)}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-lg sm:text-xl font-extrabold text-slate-900">
                    {mm}:{ss}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400">
                    {pomodoro.mode === 'break' ? '5m 休息' : '25m 专注'}
                  </span>
                </div>
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {([
                    { id: 'focus', label: '25m 专注' },
                    { id: 'break', label: '5m 休息' },
                  ] as const).map((p) => (
                    <button
                      key={p.id}
                      onClick={() => pomodoro.switchMode(p.id)}
                      className={`text-[11px] font-semibold px-3 py-1 rounded-lg border transition ${
                        pomodoro.mode === p.id
                          ? p.id === 'break'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={pomodoro.startOrPause}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition ${
                      pomodoro.isRunning
                        ? 'bg-amber-500 text-white hover:bg-amber-600'
                        : pomodoro.mode === 'break'
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-[#1E3A8A] text-white hover:bg-[#172554]'
                    }`}
                  >
                    {pomodoro.isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {pomodoro.isRunning ? '暂停' : pomodoro.mode === 'break' ? '开始休息' : '开始专注'}
                  </button>
                  <button
                    onClick={pomodoro.reset}
                    title="重置当前阶段"
                    className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="text-[11px] text-slate-500">
                    切换科目或刷新页面仍持续计时
                  </span>
                  {pomodoro.notificationPermission !== 'unsupported' && (
                    <button
                      onClick={pomodoro.requestNotificationPermission}
                      className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-lg border transition ${
                        pomodoro.notificationPermission === 'granted'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                      }`}
                    >
                      {pomodoro.notificationPermission === 'granted' ? (
                        <>
                          <Bell className="w-3 h-3" /> 通知已开
                        </>
                      ) : (
                        <>
                          <BellOff className="w-3 h-3" /> 开启通知
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 碎片抽考（全六科智能同步复习进度） */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  六科碎片抽考 · 进度同步
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  全六科 {dailyCards.length} 张卡池 · 已掌握 {totalMasteredDaily} 张（与各科闪卡/生词本双向同步）
                </p>
              </div>
              <button
                onClick={() => {
                  setDailyFlipped(false)
                  setDailyCardIdx((i) => (i + 1) % Math.max(1, activeDailyPool.length))
                }}
                className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] px-2.5 py-1 rounded-xl bg-blue-50 hover:bg-blue-100 transition"
              >
                <RefreshCw className="w-3.5 h-3.5" /> 换一张
              </button>
            </div>

            {/* 六科 + 智能同步切换胶囊 */}
            <div className="flex flex-wrap gap-1">
              {([
                { k: 'smart', label: '✨ 智能同步' },
                { k: 'python', label: 'Python' },
                { k: 'english', label: '英语' },
                { k: 'calculus', label: '高数' },
                { k: 'xigai', label: '习概' },
                { k: 'military', label: '军理' },
                { k: 'linalg', label: '线代' },
              ] as const).map((f) => (
                <button
                  key={f.k}
                  onClick={() => {
                    setDailyFilter(f.k)
                    setDailyCardIdx(0)
                    setDailyFlipped(false)
                  }}
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition ${
                    dailyFilter === f.k
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {dailyCard && (
              <>
                <div
                  onClick={() => setDailyFlipped((f) => !f)}
                  className={`cursor-pointer rounded-2xl p-4 border transition min-h-[145px] flex flex-col justify-between gap-2 ${
                    dailyFlipped ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]' : 'bg-[#FAF8F4] text-slate-800 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
                    <span className={dailyFlipped ? 'text-amber-300 font-bold' : 'text-[#1E3A8A] font-bold'}>
                      {dailyFlipped
                        ? `参考答案与解析 · ${dailyCard.subjectLabel}`
                        : `${dailyCard.subjectLabel} · ${dailyCard.chapterLabel}`}
                    </span>
                    <span className={dailyFlipped ? 'text-blue-200' : 'text-slate-400'}>点击翻转 ↻</span>
                  </div>
                  <div className="py-1 text-sm leading-relaxed overflow-x-auto overflow-y-hidden whitespace-pre-line">
                    {dailyCard.isMathText ? (
                      dailyFlipped ? <MathText text={dailyCard.back} /> : <MathText text={dailyCard.front} />
                    ) : (
                      <span>{dailyFlipped ? dailyCard.back : dailyCard.front}</span>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-[10px] pt-1 border-t border-current/10">
                    <span className={dailyFlipped ? 'text-blue-200' : 'text-slate-500'}>
                      🔄 {dailyCard.syncReason}
                    </span>
                    <span className={dailyCard.mastered ? 'text-emerald-400 font-bold' : dailyFlipped ? 'text-amber-200' : 'text-amber-700'}>
                      {dailyCard.mastered ? '✓ 已掌握' : '待巩固'}
                    </span>
                  </div>
                </div>

                {/* 双向同步已掌握按钮 */}
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => onToggleDailyCardMastered(dailyCard)}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold border transition ${
                      dailyCard.mastered
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {dailyCard.mastered ? '已同步为「掌握」' : '标记已掌握（同步进度）'}
                  </button>
                  <button
                    onClick={() => {
                      setDailyFlipped(false)
                      setDailyCardIdx((i) => (i + 1) % Math.max(1, activeDailyPool.length))
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
                  >
                    下一张 →
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
