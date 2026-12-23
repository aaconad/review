import React, { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  ScrollText,
  Sparkles,
  Star,
  XCircle,
} from 'lucide-react'
import { loadViewState, saveViewState } from '../utils/viewMemory'
import { triggerCorrectFx, triggerFlipFx, triggerWrongFx } from '../utils/fxEngine'
import { MilitaryReferencesView } from './MilitaryReferencesView'
import type { MilitaryReferenceDoc } from '../data/humanities/militaryReferences'

export interface HumanitiesTopic {
  id: string
  unit: string
  title: string
  summary: string
  /** 支持用 {{关键词}} 标记核心采分点，开启挖空模式时自动变为可点击揭示的填空块 */
  keyPoints: string[]
  mnemonic: string
}

export interface HumanitiesFlashcard {
  id: string
  tag: string
  front: string
  back: string
}

export interface HumanitiesQuiz {
  id: string
  number: number
  unit: string
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
}

export type HumanitiesEssayType = '简答题' | '材料题' | '论述题' | '思考题'

export interface HumanitiesEssay {
  id: string
  type?: HumanitiesEssayType
  scoreLabel?: string
  source?: string
  title: string
  material?: string
  question: string
  framework: string[]
  keywords: string[]
}

export interface HumanitiesExamStructureItem {
  label: string
  detail: string
  total: string
}

export interface HumanitiesSubjectData {
  key: 'xigai' | 'military'
  title: string
  subtitle: string
  examLabel: string
  accent: 'red' | 'emerald'
  sourceNote?: string
  excludedNote?: string
  examStructure?: HumanitiesExamStructureItem[]
  topics: HumanitiesTopic[]
  flashcards: HumanitiesFlashcard[]
  quizzes: HumanitiesQuiz[]
  essays: HumanitiesEssay[]
  /** 优先参考资料的全文文档（军理） */
  references?: MilitaryReferenceDoc[]
}

interface HumanitiesSubjectViewProps {
  data: HumanitiesSubjectData
  solvedIds: string[]
  bookmarkedIds: string[]
  onToggleSolved: (id: string) => void
  onToggleBookmark: (id: string) => void
}

type HumTab = 'refs' | 'topics' | 'flashcards' | 'quiz' | 'essays'

const ClozeLine: React.FC<{ text: string; masked: boolean }> = ({ text, masked }) => {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({})
  const parts = text.split(/(\{\{[^}]+\}\})/g)

  return (
    <span>
      {parts.map((part, idx) => {
        if (part.startsWith('{{') && part.endsWith('}}')) {
          const inner = part.slice(2, -2)
          const isHidden = masked && !revealed[idx]
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                triggerFlipFx()
                setRevealed((r) => ({ ...r, [idx]: !r[idx] }))
              }}
              className={`btn-spring mx-0.5 px-1.5 py-0.5 rounded-md font-bold transition text-left inline ${
                isHidden
                  ? 'bg-slate-800 text-transparent select-none hover:bg-slate-700 border-b-2 border-amber-400'
                  : 'bg-amber-100/90 text-amber-950 border-b border-amber-400'
              }`}
              title={isHidden ? '点击揭示关键词' : '关键词'}
            >
              {inner}
            </button>
          )
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>
      })}
    </span>
  )
}

export const HumanitiesSubjectView: React.FC<HumanitiesSubjectViewProps> = ({
  data,
  solvedIds,
  bookmarkedIds,
  onToggleSolved,
  onToggleBookmark,
}) => {
  const memKey = `hum-view:${data.key}`
  const hasReferences = !!data.references && data.references.length > 0
  const defaultView = useMemo(
    () => ({
      tab: (hasReferences ? 'refs' : 'topics') as HumTab,
      maskCloze: false,
      fcIdx: 0,
      selectedMap: {} as Record<string, number>,
      onlyBookmarked: false,
      openEssays: {} as Record<string, boolean>,
      essayTypeFilter: '全部' as '全部' | HumanitiesEssayType,
    }),
    [hasReferences],
  )
  const initMem = useMemo(() => loadViewState(memKey, defaultView), [memKey, defaultView])

  const [tab, setTab] = useState<HumTab>(initMem.tab)
  const [maskCloze, setMaskCloze] = useState(initMem.maskCloze)
  const [fcIdx, setFcIdx] = useState(initMem.fcIdx)
  const [fcFlipped, setFcFlipped] = useState(false)
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>(initMem.selectedMap)
  const [onlyBookmarked, setOnlyBookmarked] = useState(initMem.onlyBookmarked)
  const [openEssays, setOpenEssays] = useState<Record<string, boolean>>(initMem.openEssays)
  const [essayTypeFilter, setEssayTypeFilter] = useState<'全部' | HumanitiesEssayType>(initMem.essayTypeFilter)

  // 切换习概/军理时加载各自记忆
  useEffect(() => {
    const saved = loadViewState(memKey, defaultView)
    setTab(saved.tab)
    setMaskCloze(saved.maskCloze)
    setFcIdx(saved.fcIdx)
    setFcFlipped(false)
    setSelectedMap(saved.selectedMap)
    setOnlyBookmarked(saved.onlyBookmarked)
    setOpenEssays(saved.openEssays)
    setEssayTypeFilter(saved.essayTypeFilter)
  }, [memKey, defaultView])

  useEffect(() => {
    saveViewState(memKey, {
      tab,
      maskCloze,
      fcIdx,
      selectedMap,
      onlyBookmarked,
      openEssays,
      essayTypeFilter,
    })
  }, [memKey, tab, maskCloze, fcIdx, selectedMap, onlyBookmarked, openEssays, essayTypeFilter])

  const isRed = data.accent === 'red'
  const heroCls = isRed
    ? 'from-red-800 via-rose-700 to-amber-700'
    : 'from-emerald-800 via-teal-700 to-slate-900'
  const activeTabCls = isRed ? 'bg-red-700 text-white border-red-700' : 'bg-emerald-700 text-white border-emerald-700'

  const filteredQuizzes = useMemo(() => {
    return onlyBookmarked ? data.quizzes.filter((q) => bookmarkedIds.includes(q.id)) : data.quizzes
  }, [data.quizzes, onlyBookmarked, bookmarkedIds])

  const essayTypes = useMemo(() => {
    const set = new Set<HumanitiesEssayType>()
    for (const e of data.essays) {
      if (e.type) set.add(e.type)
    }
    return Array.from(set)
  }, [data.essays])

  const filteredEssays = useMemo(() => {
    if (essayTypeFilter === '全部') return data.essays
    return data.essays.filter((e) => e.type === essayTypeFilter)
  }, [data.essays, essayTypeFilter])

  const correctCount = useMemo(
    () =>
      data.quizzes.filter((q) => selectedMap[q.id] !== undefined && selectedMap[q.id] === q.correctIndex).length,
    [data.quizzes, selectedMap],
  )

  const curCard = data.flashcards[Math.min(fcIdx, Math.max(0, data.flashcards.length - 1))]

  const tabs: { id: HumTab; label: string; icon: React.ReactNode }[] = [
    ...(hasReferences
      ? [
          {
            id: 'refs' as const,
            label: `优先参考资料 (${data.references!.length})`,
            icon: <Star className="w-4 h-4" />,
          },
        ]
      : []),
    {
      id: 'topics',
      label: `专题脉络 & 挖空速记 (${data.topics.length})`,
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      id: 'essays',
      label: `简答/材料/论述真题库 (${data.essays.length}题)`,
      icon: <HelpCircle className="w-4 h-4" />,
    },
    {
      id: 'flashcards',
      label: `高频速记闪卡 (${data.flashcards.length})`,
      icon: <Sparkles className="w-4 h-4" />,
    },
    {
      id: 'quiz',
      label: `概念自测 (${data.quizzes.length}题)`,
      icon: <FileText className="w-4 h-4" />,
    },
  ]

  return (
    <div className="space-y-5">
      {/* 头部横幅 */}
      <section className={`bg-gradient-to-br ${heroCls} text-white rounded-3xl p-5 sm:p-6 shadow-lg space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold bg-white/15 px-3 py-0.5 rounded-full">
              {data.examLabel}
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold">{data.title}</h2>
            <p className="text-xs sm:text-sm text-white/85 max-w-3xl">{data.subtitle}</p>
          </div>
          <div className="flex gap-2">
            <div className="bg-white/15 rounded-2xl px-3.5 py-2 text-center">
              <div className="text-[10px] text-white/80">核心专题</div>
              <div className="font-bold text-base">{data.topics.length} 章</div>
            </div>
            <div className="bg-white/15 rounded-2xl px-3.5 py-2 text-center">
              <div className="text-[10px] text-white/80">主观大题</div>
              <div className="font-bold text-base">{data.essays.length} 题</div>
            </div>
            <div className="bg-white/15 rounded-2xl px-3.5 py-2 text-center">
              <div className="text-[10px] text-white/80">客观自测</div>
              <div className="font-bold text-base">
                {data.quizzes.filter((q) => solvedIds.includes(q.id)).length}/{data.quizzes.length}
              </div>
            </div>
          </div>
        </div>

        {/* 考试题型与分值分布 */}
        {data.examStructure && data.examStructure.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-white/15">
            {data.examStructure.map((item) => (
              <div key={item.label} className="rounded-2xl bg-black/20 border border-white/15 px-3.5 py-2.5 flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-amber-200">{item.label}</div>
                  <div className="text-[11px] text-white/80">{item.detail}</div>
                </div>
                <span className="font-mono text-sm font-extrabold text-white bg-white/15 px-2.5 py-1 rounded-xl">
                  {item.total}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* 考纲范围/来源提示 */}
        {(data.excludedNote || data.sourceNote) && (
          <div className="flex flex-wrap gap-2 text-xs">
            {data.excludedNote && (
              <div className="inline-flex items-center gap-1.5 bg-amber-400/20 border border-amber-300/40 text-amber-100 px-3 py-1.5 rounded-xl">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-300" />
                <span>{data.excludedNote}</span>
              </div>
            )}
            {data.sourceNote && (
              <div className="inline-flex items-center gap-1.5 bg-white/12 border border-white/20 text-white/90 px-3 py-1.5 rounded-xl">
                <ScrollText className="w-3.5 h-3.5 shrink-0" />
                <span>{data.sourceNote}</span>
              </div>
            )}
          </div>
        )}

        {hasReferences && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-300/40 bg-amber-400/15 px-3.5 py-2.5 text-xs">
            <div className="flex items-start gap-1.5 text-amber-100">
              <Star className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-amber-300 text-amber-300" />
              <span>
                <strong className="font-bold">优先参考资料</strong>
                <span className="text-white/80">
                  {' '}
                  · {data.references!.map((doc) => doc.shortTitle).join(' / ')}（原文完整收录）
                </span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setTab('refs')}
              className="rounded-lg bg-white/15 px-2.5 py-1 font-bold text-white transition hover:bg-white/25"
            >
              查看原文
            </button>
          </div>
        )}
      </section>

      {/* 功能切换栏 */}
      <nav className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5">
        {tabs.map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border transition ${
              tab === item.id ? `${activeTabCls} shadow-md` : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>

      {/* 0. 优先参考资料全文 */}
      {tab === 'refs' && hasReferences && (
        <MilitaryReferencesView docs={data.references!} isRed={isRed} />
      )}

      {/* 1. 专题脉络 & 关键词挖空 */}
      {tab === 'topics' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm text-slate-600">
              开启<strong className="text-slate-900">「关键词挖空模式」</strong>后，所有核心采分点自动遮黑，点击即可逐个核对背诵！
            </div>
            <button
              onClick={() => setMaskCloze((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition ${
                maskCloze ? activeTabCls : 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
              }`}
            >
              {maskCloze ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              {maskCloze ? '关闭挖空（全部显示）' : '开启关键词挖空背诵'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {data.topics.map((tp) => (
              <div key={tp.id} className="luojia-card bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 space-y-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${isRed ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
                    {tp.unit}
                  </span>
                  <h3 className="text-base font-bold text-slate-900">{tp.title}</h3>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{tp.summary}</p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-800 leading-relaxed">
                  {tp.keyPoints.map((kp, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="font-bold text-amber-600 shrink-0">•</span>
                      <div className="flex-1">
                        <ClozeLine text={kp} masked={maskCloze} />
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2 text-xs text-slate-700">
                  <span className="font-bold text-slate-900">速记口诀：</span>
                  {tp.mnemonic}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. 高频速记闪卡 */}
      {tab === 'flashcards' && curCard && (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex justify-between text-xs text-slate-500 px-1">
            <span>
              第 <strong>{fcIdx + 1}</strong> / {data.flashcards.length} 张 · {curCard.tag}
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
              className={`relative w-full min-h-[260px] transition-transform duration-500 transform-style-3d ${
                fcFlipped ? 'rotate-y-180' : ''
              }`}
            >
              <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border-2 border-slate-200 shadow-lg p-6 sm:p-8 flex flex-col justify-between">
                <span className={`text-xs font-bold px-3 py-1 rounded-full self-start ${isRed ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
                  考题面 · {curCard.tag}
                </span>
                <div className="my-auto text-center text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
                  {curCard.front}
                </div>
                <div className="text-center text-xs text-slate-400">先在心中默背，点击翻面核对</div>
              </div>
              <div className={`absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br ${heroCls} text-white rounded-3xl shadow-xl p-6 sm:p-8 flex flex-col justify-between`}>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/15 self-start">精准背诵要点</span>
                <div className="my-auto text-center text-sm sm:text-base text-white/95 leading-relaxed whitespace-pre-line">
                  {curCard.back}
                </div>
                <div className="text-center text-xs text-white/70">点击翻回正面</div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                setFcFlipped(false)
                setFcIdx((i) => (i - 1 + data.flashcards.length) % data.flashcards.length)
              }}
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-semibold"
            >
              <ChevronLeft className="w-4 h-4" /> 上一张
            </button>
            <button
              onClick={() => {
                setFcFlipped(false)
                setFcIdx((i) => (i + 1) % data.flashcards.length)
              }}
              className={`inline-flex items-center gap-1 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold ${activeTabCls}`}
            >
              下一张 <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 3. 客观题自测 */}
      {tab === 'quiz' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs sm:text-sm text-slate-600">
              本次作答正确：<strong className="text-emerald-700">{correctCount}</strong> / {Object.keys(selectedMap).length} 题（自动记忆已选状态）
            </div>
            <button
              onClick={() => setOnlyBookmarked((v) => !v)}
              className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl border ${
                onlyBookmarked ? 'bg-amber-50 text-amber-800 border-amber-300' : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" /> 仅看收藏错题
            </button>
          </div>

          <div className="space-y-3.5">
            {filteredQuizzes.map((q) => {
              const chosen = selectedMap[q.id]
              const answered = chosen !== undefined
              const ok = chosen === q.correctIndex
              const bookmarked = bookmarkedIds.includes(q.id)
              return (
                <div key={q.id} className="luojia-card bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-lg bg-slate-900 text-white">
                        #{String(q.number).padStart(2, '0')}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">{q.unit}</span>
                    </div>
                    <button
                      onClick={() => onToggleBookmark(q.id)}
                      className={`text-xs px-2.5 py-1 rounded-xl border inline-flex items-center gap-1 ${
                        bookmarked ? 'bg-amber-50 text-amber-700 border-amber-300' : 'bg-white text-slate-500 border-slate-200'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-amber-500' : ''}`} />
                      {bookmarked ? '已收藏' : '收藏'}
                    </button>
                  </div>

                  <div className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">{q.prompt}</div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, idx) => {
                      let cls = 'border-slate-200 bg-white hover:border-slate-400 text-slate-800'
                      if (answered) {
                        if (idx === q.correctIndex) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold animate-pop-correct'
                        else if (idx === chosen) cls = 'border-rose-400 bg-rose-50 text-rose-900 animate-shake-wrong'
                        else cls = 'border-slate-200 bg-slate-50 text-slate-400'
                      }
                      return (
                        <button
                          key={idx}
                          onClick={(e) => {
                            const alreadyPicked = selectedMap[q.id] === idx
                            setSelectedMap((m) => ({ ...m, [q.id]: idx }))
                            if (!alreadyPicked) {
                              if (idx === q.correctIndex) {
                                const willCount = !solvedIds.includes(q.id)
                                triggerCorrectFx(e.clientX, e.clientY, willCount ? 12 : 0)
                              } else {
                                triggerWrongFx()
                              }
                            }
                            if (!solvedIds.includes(q.id)) onToggleSolved(q.id)
                          }}
                          className={`btn-spring text-left px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm transition flex items-center gap-2 ${cls}`}
                        >
                          <span className="shrink-0 w-6 h-6 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      )
                    })}
                  </div>

                  {answered && (
                    <div className={`rounded-2xl border px-4 py-3 text-xs sm:text-sm space-y-1 ${ok ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'}`}>
                      <div className={`font-bold flex items-center gap-1.5 ${ok ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {ok ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" /> 回答正确！
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" /> 正确答案：{String.fromCharCode(65 + q.correctIndex)}
                          </>
                        )}
                      </div>
                      <div className="text-slate-700 leading-relaxed">{q.explanation}</div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* 4. 简答 / 材料 / 论述主观真题库 */}
      {tab === 'essays' && (
        <div className="space-y-4">
          {essayTypes.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-sm flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['全部', ...essayTypes] as const).map((t) => {
                  const count = t === '全部' ? data.essays.length : data.essays.filter((e) => e.type === t).length
                  return (
                    <button
                      key={t}
                      onClick={() => setEssayTypeFilter(t)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                        essayTypeFilter === t
                          ? activeTabCls
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {t} ({count})
                    </button>
                  )
                })}
              </div>
              <button
                onClick={() => {
                  const allOpen = filteredEssays.every((e) => openEssays[e.id])
                  const next = { ...openEssays }
                  for (const e of filteredEssays) next[e.id] = !allOpen
                  setOpenEssays(next)
                }}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-xl bg-slate-100"
              >
                {filteredEssays.every((e) => openEssays[e.id]) ? '全部收起答案' : '全部展开答案'}
              </button>
            </div>
          )}

          {filteredEssays.map((e, idx) => {
            const open = !!openEssays[e.id]
            return (
              <div key={e.id} className="luojia-card bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${isRed ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
                        {e.type || '必背大题'} #{idx + 1}
                      </span>
                      {e.scoreLabel && (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">
                          {e.scoreLabel}
                        </span>
                      )}
                      {e.source && (
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {e.source}
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                      {e.title}
                    </h4>
                  </div>
                  <button
                    onClick={() => setOpenEssays((m) => ({ ...m, [e.id]: !m[e.id] }))}
                    className={`shrink-0 text-xs font-bold px-3 py-1.5 rounded-xl border ${open ? activeTabCls : 'bg-slate-50 text-slate-700 border-slate-200'}`}
                  >
                    {open ? '收起要点' : '展开得分框架'}
                  </button>
                </div>

                {e.material && (
                  <div className="rounded-2xl bg-[#FAF8F4] border border-slate-200/90 p-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                    <div className="text-[11px] font-bold text-slate-500 mb-1">【给定材料】</div>
                    {e.material}
                  </div>
                )}

                <div className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed whitespace-pre-line">
                  {e.question}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {e.keywords.map((kw) => (
                    <span key={kw} className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                      采分词：{kw}
                    </span>
                  ))}
                </div>

                {open && (
                  <ol className="space-y-2 pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                    {e.framework.map((line, i) => (
                      <li key={i} className="flex gap-2 leading-relaxed">
                        <span className="shrink-0 w-5 h-5 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                          {i + 1}
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export const CheckIconRef = Check
