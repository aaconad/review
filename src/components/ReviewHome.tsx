import React, { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  Flame,
  Lock,
  Pause,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Star,
  Swords,
  Trash2,
} from 'lucide-react'
import {
  DEFAULT_STUDY_TASKS,
  SUBJECTS_LIST,
  type StudyTask,
  type SubjectInfo,
} from '../data/subjects'
import { CH1_FLASHCARDS } from '../data/ch1Flashcards'
import { CH1_KNOWLEDGE } from '../data/ch1Knowledge'
import { CH1_PROBLEMS } from '../data/ch1Problems'
import { CH1_QUESTS } from '../data/ch1Quests'
import { MathFormula, MathText } from './MathText'

export type CalculusTabId =
  | 'visual'
  | 'knowledge'
  | 'techniques'
  | 'flashcards'
  | 'quest'
  | 'practice'

interface ReviewHomeProps {
  calculusStats: {
    masteredKnowledge: number
    knownFlashcards: number
    solvedProblems: number
    bookmarkedProblems: number
    totalStars: number
  }
  onEnterCalculus: (tab?: CalculusTabId) => void
}

const TASKS_KEY = 'review-hub-tasks-v1'
const EXAMS_KEY = 'review-hub-exams-v1'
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
  { pill: string; iconBg: string; borderHover: string; progress: string }
> = {
  blue: {
    pill: 'bg-blue-50 text-[#1E3A8A] border-blue-200',
    iconBg: 'bg-[#1E3A8A] text-white',
    borderHover: 'hover:border-[#1E3A8A]/50',
    progress: 'bg-[#1E3A8A]',
  },
  indigo: {
    pill: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    iconBg: 'bg-indigo-600 text-white',
    borderHover: 'hover:border-indigo-300',
    progress: 'bg-indigo-600',
  },
  emerald: {
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    iconBg: 'bg-emerald-600 text-white',
    borderHover: 'hover:border-emerald-300',
    progress: 'bg-emerald-600',
  },
  amber: {
    pill: 'bg-amber-50 text-amber-800 border-amber-200',
    iconBg: 'bg-amber-600 text-white',
    borderHover: 'hover:border-amber-300',
    progress: 'bg-amber-600',
  },
  rose: {
    pill: 'bg-rose-50 text-rose-700 border-rose-200',
    iconBg: 'bg-rose-600 text-white',
    borderHover: 'hover:border-rose-300',
    progress: 'bg-rose-600',
  },
}

export const ReviewHome: React.FC<ReviewHomeProps> = ({
  calculusStats,
  onEnterCalculus,
}) => {
  // 考试日期自定义
  const [examDates, setExamDates] = useState<Record<string, string>>(() =>
    loadJSON(
      EXAMS_KEY,
      Object.fromEntries(SUBJECTS_LIST.map((s) => [s.id, s.defaultExamDate])),
    ),
  )
  const [editingExamId, setEditingExamId] = useState<string | null>(null)
  const [comingToast, setComingToast] = useState<string | null>(null)

  // 今日复习计划清单
  const [tasks, setTasks] = useState<StudyTask[]>(() =>
    loadJSON(TASKS_KEY, DEFAULT_STUDY_TASKS),
  )
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskSubject, setNewTaskSubject] = useState('高数 B 上')

  // 番茄专注计时器
  const [pomoPreset, setPomoPreset] = useState<number>(25)
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60)
  const [isRunning, setIsRunning] = useState<boolean>(false)
  const [pomoCount, setPomoCount] = useState<number>(() =>
    loadJSON(POMO_COUNT_KEY, 0),
  )

  // 每日一卡随机抽考
  const [dailyCardIdx, setDailyCardIdx] = useState<number>(() =>
    Math.floor(Math.random() * CH1_FLASHCARDS.length),
  )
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

  useEffect(() => {
    try {
      localStorage.setItem(POMO_COUNT_KEY, JSON.stringify(pomoCount))
    } catch {
      // ignore
    }
  }, [pomoCount])

  useEffect(() => {
    if (!isRunning) return
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          if (pomoPreset >= 15) {
            setPomoCount((c) => c + 1)
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [isRunning, pomoPreset])

  const nearestExam = useMemo(() => {
    const upcoming = SUBJECTS_LIST.map((s) => ({
      subject: s,
      days: daysUntil(examDates[s.id] || s.defaultExamDate),
    }))
      .filter((x) => x.days >= 0)
      .sort((a, b) => a.days - b.days)
    return upcoming[0] || { subject: SUBJECTS_LIST[0], days: 0 }
  }, [examDates])

  const calculusPercent = Math.round(
    ((calculusStats.masteredKnowledge +
      calculusStats.knownFlashcards +
      calculusStats.solvedProblems) /
      (CH1_KNOWLEDGE.length + CH1_FLASHCARDS.length + CH1_PROBLEMS.length)) *
      100,
  )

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

  const selectPreset = (mins: number) => {
    setIsRunning(false)
    setPomoPreset(mins)
    setSecondsLeft(mins * 60)
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')
  const pomoRatio = 1 - secondsLeft / (pomoPreset * 60)
  const circleC = 2 * Math.PI * 46

  const dailyCard = CH1_FLASHCARDS[dailyCardIdx]
  const doneTasksCount = tasks.filter((t) => t.done).length

  return (
    <div className="space-y-6">
      {/* 1. 顶部欢迎 + 考试倒计时 Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#172554] text-white p-5 sm:p-7 shadow-xl shadow-blue-900/15">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold bg-white/15 backdrop-blur-sm border border-white/15 px-3 py-1 rounded-full text-blue-100">
              <Flame className="w-3.5 h-3.5 text-amber-300" />
              <span>大一上期末可视化复习总控台 · 手机 & 桌面同步适配</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              把每一门硬核期末课，都变成看得懂的直觉与拿得稳的分数
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
              集中管理你的全科考试倒计时、每日复习清单、番茄专注钟，并一键直达各学科交互实验室与历年真题刷题馆。
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                onClick={() => onEnterCalculus('visual')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#1E3A8A] text-sm font-bold shadow-sm hover:bg-blue-50 active:scale-[0.98] transition"
              >
                进入高数视觉实验室
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onEnterCalculus('practice')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500/95 text-white text-sm font-bold hover:bg-emerald-500 active:scale-[0.98] transition"
              >
                <FileCheck2 className="w-4 h-4" />
                直达真题刷题馆
              </button>
            </div>
          </div>

          {/* 考试倒计时徽章卡 */}
          <div className="shrink-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-5 min-w-[230px] flex sm:flex-col items-center sm:items-start justify-between gap-3">
            <div>
              <div className="text-xs text-blue-200 flex items-center gap-1.5">
                <CalendarDays className="w-3.5 h-3.5" />
                最近一场考试倒计时
              </div>
              <div className="text-sm font-bold text-white mt-1">
                {nearestExam.subject.name}
              </div>
              <div className="text-[11px] text-blue-200/90 mt-0.5">
                目标日期：{examDates[nearestExam.subject.id] || nearestExam.subject.defaultExamDate}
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

        {/* 4 宫格实时数据看板（手机 2x2，桌面 4 列） */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mt-5 pt-5 border-t border-white/15">
          <button
            onClick={() => onEnterCalculus('knowledge')}
            className="text-left bg-white/10 hover:bg-white/15 rounded-2xl p-3 sm:p-3.5 transition"
          >
            <div className="text-[11px] text-blue-200">高数知识点掌握</div>
            <div className="text-lg sm:text-xl font-bold mt-0.5">
              {calculusStats.masteredKnowledge}
              <span className="text-xs font-normal text-blue-200"> / {CH1_KNOWLEDGE.length}</span>
            </div>
          </button>
          <button
            onClick={() => onEnterCalculus('flashcards')}
            className="text-left bg-white/10 hover:bg-white/15 rounded-2xl p-3 sm:p-3.5 transition"
          >
            <div className="text-[11px] text-blue-200">速记闪卡已牢记</div>
            <div className="text-lg sm:text-xl font-bold mt-0.5">
              {calculusStats.knownFlashcards}
              <span className="text-xs font-normal text-blue-200"> / {CH1_FLASHCARDS.length}</span>
            </div>
          </button>
          <button
            onClick={() => onEnterCalculus('practice')}
            className="text-left bg-white/10 hover:bg-white/15 rounded-2xl p-3 sm:p-3.5 transition"
          >
            <div className="text-[11px] text-blue-200">武大真题已刷完</div>
            <div className="text-lg sm:text-xl font-bold mt-0.5">
              {calculusStats.solvedProblems}
              <span className="text-xs font-normal text-blue-200"> / {CH1_PROBLEMS.length}</span>
            </div>
          </button>
          <button
            onClick={() => onEnterCalculus('quest')}
            className="text-left bg-white/10 hover:bg-white/15 rounded-2xl p-3 sm:p-3.5 transition"
          >
            <div className="text-[11px] text-blue-200">章节闯关总星数</div>
            <div className="text-lg sm:text-xl font-bold mt-0.5 flex items-center gap-1">
              {calculusStats.totalStars}
              <span className="text-xs font-normal text-blue-200"> / {CH1_QUESTS.length * 3}</span>
              <Star className="w-4 h-4 text-amber-300 fill-amber-300 ml-0.5" />
            </div>
          </button>
        </div>
      </section>

      {/* 2. 多学科入口网格 */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#1E3A8A]" />
              大一上期末学科入口
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              点击学科卡片进入复习空间；可点击右上角日期自定义你的真实考试日程
            </p>
          </div>
          {comingToast && (
            <span className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl">
              {comingToast}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                    ? 'md:col-span-2 lg:col-span-2 border-[#1E3A8A]/35 ring-1 ring-[#1E3A8A]/10 shadow-md'
                    : `border-slate-200/90 ${style.borderHover}`
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {isReady ? (
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-600 text-white">
                            已上线 · 推荐开刷
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500">
                            <Lock className="w-3 h-3" />
                            即将上线
                          </span>
                        )}
                        <span className="text-xs text-slate-400 font-medium">{sub.textbook}</span>
                      </div>
                      <h4 className="text-lg sm:text-xl font-extrabold text-slate-900">
                        {sub.name}
                      </h4>
                    </div>

                    {/* 可编辑考试倒计时 */}
                    <div className="text-right">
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
                          {dLeft >= 0 ? `距考 ${dLeft} 天` : '已考完'} · {curDate.slice(5)}
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {sub.subtitle}
                  </p>

                  {/* 学科代表公式 / 代码预览 */}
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

                  {/* 模块徽章 */}
                  <div className="flex flex-wrap gap-1.5">
                    {sub.modules.map((m) => (
                      <span
                        key={m}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-600"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 底部操作区 */}
                {isReady ? (
                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">第 1 章综合复习完成度</span>
                      <span className="font-bold text-[#1E3A8A]">{calculusPercent}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#1E3A8A] to-emerald-500 rounded-full transition-all duration-300"
                        style={{ width: `${Math.max(4, calculusPercent)}%` }}
                      />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                      <button
                        onClick={() => onEnterCalculus('visual')}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-xs font-bold hover:bg-[#172554] active:scale-[0.98] transition"
                      >
                        <Activity className="w-3.5 h-3.5" />
                        视觉探索
                      </button>
                      <button
                        onClick={() => onEnterCalculus('practice')}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 active:scale-[0.98] transition"
                      >
                        <FileCheck2 className="w-3.5 h-3.5" />
                        真题刷题
                      </button>
                      <button
                        onClick={() => onEnterCalculus('flashcards')}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold hover:bg-amber-100/70 transition"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        速记闪卡
                      </button>
                      <button
                        onClick={() => onEnterCalculus('quest')}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-blue-50 text-[#1E3A8A] border border-blue-200 text-xs font-bold hover:bg-blue-100/70 transition"
                      >
                        <Swords className="w-3.5 h-3.5" />
                        章节闯关
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-400">可先在下方添加该科复习任务</span>
                    <button
                      onClick={() => {
                        setComingToast(`「${sub.name}」模块已排入系列计划，可随时让我为你制作！`)
                        window.setTimeout(() => setComingToast(null), 3500)
                      }}
                      className="text-xs font-semibold text-slate-600 hover:text-[#1E3A8A] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-blue-50 transition"
                    >
                      预约扩展
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* 3. 实用效率三件套：每日一卡 + 复习计划清单 + 番茄专注钟 */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 左侧：今日复习计划清单（占 7 列） */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  今日复习计划清单
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  已完成 {doneTasksCount} / {tasks.length} 项（自动保存于本地）
                </p>
              </div>
              <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all"
                  style={{
                    width: `${tasks.length ? (doneTasksCount / tasks.length) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>

            {/* 新增任务表单 */}
            <form onSubmit={handleAddTask} className="flex flex-col sm:flex-row gap-2">
              <select
                value={newTaskSubject}
                onChange={(e) => setNewTaskSubject(e.target.value)}
                className="sm:w-28 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#1E3A8A]"
              >
                <option value="高数 B 上">高数 B 上</option>
                <option value="线代 A">线代 A</option>
                <option value="概率论 A">概率论 A</option>
                <option value="C 语言">C 语言</option>
                <option value="大学英语">大学英语</option>
                <option value="综合计划">综合计划</option>
              </select>
              <div className="flex flex-1 gap-2">
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="添加一条今日复习任务，如：刷完压轴 3 题..."
                  className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A]"
                />
                <button
                  type="submit"
                  className="shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#1E3A8A] text-white text-xs font-bold hover:bg-[#172554] transition"
                >
                  <Plus className="w-4 h-4" />
                  添加
                </button>
              </div>
            </form>

            {/* 任务列表 */}
            <div className="space-y-2 max-h-[310px] overflow-y-auto pr-0.5">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-2xl border transition ${
                    task.done
                      ? 'bg-emerald-50/40 border-emerald-200/70'
                      : 'bg-slate-50/60 border-slate-200/70 hover:bg-slate-50'
                  }`}
                >
                  <button
                    onClick={() =>
                      setTasks((prev) =>
                        prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t)),
                      )
                    }
                    className="flex items-center gap-2.5 text-left flex-1 min-w-0"
                  >
                    <span
                      className={`shrink-0 w-5 h-5 rounded-lg border flex items-center justify-center transition ${
                        task.done
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-white border-slate-300'
                      }`}
                    >
                      {task.done && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-sm leading-snug ${
                          task.done ? 'line-through text-slate-400' : 'text-slate-800 font-medium'
                        }`}
                      >
                        {task.title}
                      </div>
                    </div>
                  </button>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-500">
                      {task.subject}
                    </span>
                    <button
                      onClick={() => setTasks((prev) => prev.filter((t) => t.id !== task.id))}
                      aria-label="删除任务"
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧：番茄钟 + 碎片抽考卡（占 5 列） */}
        <div className="lg:col-span-5 space-y-5">
          {/* 番茄专注计时器 */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-5 h-5 text-rose-500" />
                番茄专注计时器
              </h3>
              <span className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full">
                已完成 {pomoCount} 颗 🍅
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative w-28 h-28 shrink-0">
                <svg viewBox="0 0 108 108" className="w-full h-full -rotate-90">
                  <circle
                    cx="54"
                    cy="54"
                    r="46"
                    fill="none"
                    stroke="#F1F5F9"
                    strokeWidth="8"
                  />
                  <circle
                    cx="54"
                    cy="54"
                    r="46"
                    fill="none"
                    stroke={pomoPreset === 5 ? '#059669' : '#1E3A8A'}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circleC}
                    strokeDashoffset={circleC * (1 - pomoRatio)}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-xl font-extrabold text-slate-900">
                    {mm}:{ss}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {pomoPreset === 5 ? '休息中' : '专注复习'}
                  </span>
                </div>
              </div>

              <div className="flex-1 space-y-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { m: 25, label: '25m 刷题' },
                    { m: 15, label: '15m 背卡' },
                    { m: 5, label: '5m 休息' },
                  ].map((p) => (
                    <button
                      key={p.m}
                      onClick={() => selectPreset(p.m)}
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition ${
                        pomoPreset === p.m
                          ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsRunning((r) => !r)}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition ${
                      isRunning
                        ? 'bg-amber-500 text-white hover:bg-amber-600'
                        : 'bg-[#1E3A8A] text-white hover:bg-[#172554]'
                    }`}
                  >
                    {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {isRunning ? '暂停' : '开始专注'}
                  </button>
                  <button
                    onClick={() => selectPreset(pomoPreset)}
                    aria-label="重置计时器"
                    className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 每日一卡 · 碎片抽考 */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                碎片抽考 · 每日一卡
              </h3>
              <button
                onClick={() => {
                  setDailyFlipped(false)
                  setDailyCardIdx((i) => (i + 1 + Math.floor(Math.random() * 5)) % CH1_FLASHCARDS.length)
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                换一张
              </button>
            </div>

            <div
              onClick={() => setDailyFlipped((f) => !f)}
              className={`cursor-pointer rounded-2xl p-4 border transition-all min-h-[126px] flex flex-col justify-between ${
                dailyFlipped
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                  : 'bg-[#FAF8F4] text-slate-800 border-slate-200 hover:border-blue-300'
              }`}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className={dailyFlipped ? 'text-amber-300 font-bold' : 'text-[#1E3A8A] font-bold'}>
                  {dailyFlipped ? '答案与解析' : `高数 B 上 · ${dailyCard.category}`}
                </span>
                <span className={dailyFlipped ? 'text-blue-200' : 'text-slate-400'}>
                  点击翻转 ↻
                </span>
              </div>
              <div className="py-2 text-sm leading-relaxed overflow-x-auto overflow-y-hidden">
                {dailyFlipped ? (
                  <MathText text={dailyCard.backBody} />
                ) : (
                  <MathText text={dailyCard.frontBody} />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
