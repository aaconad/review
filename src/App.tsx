import React, { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  ArrowLeft,
  BookOpen,
  Compass,
  FileCheck2,
  GraduationCap,
  Home,
  Layers,
  Lock,
  Sparkles,
  Swords,
} from 'lucide-react'
import { CHAPTERS_ROADMAP } from './data/chapters'
import { CH1_KNOWLEDGE } from './data/ch1Knowledge'
import { CH1_PROBLEMS } from './data/ch1Problems'
import { CH1_QUESTS } from './data/ch1Quests'
import { MathFormula } from './components/MathText'
import { Chapter1VisualLabs } from './components/visualizers/Chapter1VisualLabs'
import { KnowledgeMap } from './components/KnowledgeMap'
import { TechniquesGuide } from './components/TechniquesGuide'
import { FlashcardsDeck } from './components/FlashcardsDeck'
import { ChapterQuest } from './components/ChapterQuest'
import { PracticeArena } from './components/PracticeArena'
import { ReviewHome, type CalculusTabId } from './components/ReviewHome'

type PageView = 'home' | 'calculus'

interface RouteState {
  page: PageView
  tab: CalculusTabId
}

interface StoredProgress {
  masteredKnowledge: string[]
  knownFlashcards: string[]
  questScores: Record<string, number>
  solvedProblems: string[]
  bookmarkedProblems: string[]
}

const STORAGE_KEY = 'calculus-visual-hub-ch1-v1'

const DEFAULT_PROGRESS: StoredProgress = {
  masteredKnowledge: [],
  knownFlashcards: [],
  questScores: {},
  solvedProblems: [],
  bookmarkedProblems: [],
}

const VALID_TABS: CalculusTabId[] = [
  'visual',
  'knowledge',
  'techniques',
  'flashcards',
  'quest',
  'practice',
]

function parseHash(): RouteState {
  const hash = window.location.hash.replace(/^#\/?/, '')
  if (!hash || hash === '') {
    return { page: 'home', tab: 'visual' }
  }
  const parts = hash.split('/')
  if (parts[0] === 'calculus') {
    const sub = parts[1] as CalculusTabId | undefined
    return {
      page: 'calculus',
      tab: sub && VALID_TABS.includes(sub) ? sub : 'visual',
    }
  }
  return { page: 'home', tab: 'visual' }
}

function buildHash(state: RouteState): string {
  if (state.page === 'home') return '#/'
  return `#/calculus/${state.tab}`
}

function loadProgress(): StoredProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHash())
  const [showRoadmap, setShowRoadmap] = useState(false)
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress())

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash())
      setShowRoadmap(false)
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // 忽略存储受限环境异常
    }
  }, [progress])

  const navigate = (next: RouteState) => {
    setRoute(next)
    setShowRoadmap(false)
    const targetHash = buildHash(next)
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleItem = (
    field: 'masteredKnowledge' | 'knownFlashcards' | 'solvedProblems' | 'bookmarkedProblems',
    id: string,
  ) => {
    setProgress((prev) => {
      const list = prev[field]
      const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
      return { ...prev, [field]: next }
    })
  }

  const saveQuestScore = (questId: string, score: number) => {
    setProgress((prev) => ({
      ...prev,
      questScores: { ...prev.questScores, [questId]: score },
    }))
  }

  const totalStars = useMemo(() => {
    return CH1_QUESTS.reduce((acc, q) => {
      const best = progress.questScores[q.id] ?? 0
      const s =
        best === q.questions.length
          ? 3
          : best >= q.questions.length - 1
            ? 2
            : best >= 1
              ? 1
              : 0
      return acc + s
    }, 0)
  }, [progress.questScores])

  const calculusStats = useMemo(
    () => ({
      masteredKnowledge: progress.masteredKnowledge.length,
      knownFlashcards: progress.knownFlashcards.filter((id) => id.startsWith('fc-')).length,
      solvedProblems: progress.solvedProblems.length,
      bookmarkedProblems: progress.bookmarkedProblems.length,
      totalStars,
    }),
    [progress, totalStars],
  )

  const navItems: {
    id: CalculusTabId
    label: string
    shortLabel: string
    icon: React.ReactNode
    highlight?: boolean
  }[] = [
    { id: 'visual', label: '视觉探索馆', shortLabel: '视觉', icon: <Activity className="w-4 h-4" /> },
    { id: 'knowledge', label: '必备知识点', shortLabel: '知识点', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'techniques', label: '解题技巧', shortLabel: '技巧', icon: <Compass className="w-4 h-4" /> },
    { id: 'flashcards', label: '速记闪卡', shortLabel: '闪卡', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'quest', label: '章节闯关', shortLabel: '闯关', icon: <Swords className="w-4 h-4" /> },
    {
      id: 'practice',
      label: '真题刷题馆',
      shortLabel: '刷题',
      icon: <FileCheck2 className="w-4 h-4" />,
      highlight: true,
    },
  ]

  const isHome = route.page === 'home'
  const activeTab = route.tab

  return (
    <div className="min-h-screen bg-[#FAF8F4] bg-math-grid text-[#182230] flex flex-col overflow-x-hidden">
      {/* 顶部导航条 */}
      <header className="sticky top-0 z-30 bg-[#FAF8F4]/92 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
          {/* 左侧品牌 / 返回首页 */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              onClick={() => navigate({ page: 'home', tab: 'visual' })}
              className="flex items-center gap-2.5 text-left group min-w-0"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-[#1E3A8A] text-white flex items-center justify-center shadow-sm shrink-0 group-hover:bg-[#172554] transition">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h1 className="font-bold text-sm sm:text-lg tracking-tight text-slate-900 truncate">
                    {isHome ? '大一期末复习总控台' : '高数视觉实验室'}
                  </h1>
                  <span className="hidden md:inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-[#1E3A8A] border border-blue-200 shrink-0">
                    {isHome ? 'Final Review Hub' : '齐民友·第二版（上册）'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 truncate">
                  {isHome
                    ? '多学科可视化复习与真题计划平台'
                    : '第 1 章 极限与连续 · 移动端已适配'}
                </p>
              </div>
            </button>
          </div>

          {/* 右侧快捷入口 */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {!isHome && (
              <>
                <button
                  onClick={() => navigate({ page: 'home', tab: 'visual' })}
                  className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-blue-300 hover:text-[#1E3A8A] transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">学科总控台</span>
                  <span className="sm:hidden">首页</span>
                </button>
                <button
                  onClick={() => setShowRoadmap((v) => !v)}
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-blue-300 hover:text-[#1E3A8A] transition"
                >
                  <Layers className="w-3.5 h-3.5" />
                  全书 7 章路线
                </button>
              </>
            )}

            <button
              onClick={() => navigate({ page: 'calculus', tab: 'practice' })}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl transition ${
                !isHome && activeTab === 'practice'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-[#1E3A8A] text-white hover:bg-[#172554]'
              }`}
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">真题刷题</span>
              <span>
                ({progress.solvedProblems.length}/{CH1_PROBLEMS.length})
              </span>
            </button>
          </div>
        </div>

        {/* 可折叠全书章节系列导航抽屉 */}
        {!isHome && showRoadmap && (
          <div className="border-t border-slate-200/80 bg-white/95 backdrop-blur-md">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
              <div className="text-xs font-bold text-slate-500 mb-3">
                《高等数学（齐民友·第二版）上册》复习网站全系列蓝图
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {CHAPTERS_ROADMAP.map((ch) => (
                  <div
                    key={ch.id}
                    className={`rounded-2xl border p-3 transition ${
                      ch.status === 'ready'
                        ? 'bg-blue-50/70 border-[#1E3A8A] shadow-sm'
                        : 'bg-slate-50/70 border-slate-200/80 opacity-75'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[#1E3A8A]">{ch.code}</span>
                      {ch.status === 'ready' ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white">
                          当前已上线
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] text-slate-500">
                          <Lock className="w-3 h-3" />
                          规划中
                        </span>
                      )}
                    </div>
                    <div className="font-bold text-sm text-slate-900 mt-1">{ch.title}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{ch.subtitle}</div>
                    <div className="mt-2 pt-2 border-t border-slate-200/60 text-xs text-slate-700 overflow-x-auto overflow-y-hidden">
                      <MathFormula tex={ch.keyFormula} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 主体内容区（移动端底部为固定底栏预留安全间距 pb-24） */}
      <main className="max-w-6xl w-full mx-auto px-3.5 sm:px-6 pt-4 sm:pt-6 pb-24 md:pb-10 space-y-5 sm:space-y-6 flex-1">
        {isHome ? (
          <ReviewHome
            calculusStats={calculusStats}
            onEnterCalculus={(tab = 'visual') => navigate({ page: 'calculus', tab })}
          />
        ) : (
          <>
            {/* 第一章 Hero 横幅（非刷题页面时展示） */}
            {activeTab !== 'practice' && (
              <section className="relative overflow-hidden bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 md:p-7">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-5">
                  <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#1E3A8A] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                      <span>第 1 章 · 极限与连续</span>
                      <span className="text-slate-300">|</span>
                      <span>教材 1.1 – 1.9 节全覆盖</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                      把“无限逼近”变成看得见的几何直觉
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      先通过交互滑块亲手玩转 <MathFormula tex="\varepsilon - \delta" />、夹逼准则与等价无穷小，再用知识地图与解题宝典建立体系，最后刷完 18 道武大历年真题彻底拿捏第一章！
                    </p>
                  </div>

                  {/* 右侧核心公式卡片 */}
                  <div className="shrink-0 bg-[#FAF8F4] border border-slate-200 rounded-2xl px-4 py-3.5 space-y-2 md:min-w-[250px] overflow-x-auto">
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      本章核心灵魂公式
                    </div>
                    <div className="text-[#1E3A8A] overflow-x-auto overflow-y-hidden">
                      <MathFormula tex="\lim_{x \to 0} \frac{\sin x}{x} = 1, \quad \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n = e" />
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-500 pt-1.5 border-t border-slate-200/70">
                      <span>知识点：{progress.masteredKnowledge.length}/{CH1_KNOWLEDGE.length}</span>
                      <span>真题：{progress.solvedProblems.length}/{CH1_PROBLEMS.length}</span>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* 六大功能模块 Tab 栏（移动端单行丝滑横滑，桌面自动铺开） */}
            <nav className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar md:flex-wrap -mx-3.5 px-3.5 sm:mx-0 sm:px-0 py-0.5">
              {navItems.map((item) => {
                const active = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate({ page: 'calculus', tab: item.id })}
                    className={`shrink-0 inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border transition-all ${
                      active
                        ? item.highlight
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-900/15'
                          : 'bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-md shadow-blue-900/15'
                        : item.highlight
                          ? 'bg-emerald-50/70 text-emerald-800 border-emerald-200 hover:bg-emerald-100/70'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:text-[#1E3A8A]'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                )
              })}
            </nav>

            {/* 当前模块主视图 */}
            <div>
              {activeTab === 'visual' && <Chapter1VisualLabs />}
              {activeTab === 'knowledge' && (
                <KnowledgeMap
                  masteredIds={progress.masteredKnowledge}
                  onToggleMaster={(id) => toggleItem('masteredKnowledge', id)}
                />
              )}
              {activeTab === 'techniques' && <TechniquesGuide />}
              {activeTab === 'flashcards' && (
                <FlashcardsDeck
                  knownIds={progress.knownFlashcards}
                  onToggleKnown={(id) => toggleItem('knownFlashcards', id)}
                />
              )}
              {activeTab === 'quest' && (
                <ChapterQuest
                  questScores={progress.questScores}
                  onSaveScore={saveQuestScore}
                />
              )}
              {activeTab === 'practice' && (
                <PracticeArena
                  solvedIds={progress.solvedProblems}
                  bookmarkedIds={progress.bookmarkedProblems}
                  onToggleSolved={(id) => toggleItem('solvedProblems', id)}
                  onToggleBookmark={(id) => toggleItem('bookmarkedProblems', id)}
                />
              )}
            </div>
          </>
        )}
      </main>

      {/* 桌面端页脚 */}
      <footer className="hidden md:block border-t border-slate-200/80 bg-white/70 mt-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>大一期末可视化复习计划 · 参考教材《高等数学（齐民友·第二版）上册》· KaTeX 标准排版</span>
          <span>学习进度、计划清单与番茄数均自动保存于本设备</span>
        </div>
      </footer>

      {/* 移动端专属底部导航栏（大拇指单手友好，原生 App 体验） */}
      <nav
        aria-label="移动端快捷导航"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-[0_-4px_20px_rgba(15,23,42,0.06)] pb-safe"
      >
        <div className="grid grid-cols-5 px-1.5 pt-1.5">
          {[
            {
              key: 'home',
              label: '总控台',
              icon: <Home className="w-5 h-5" />,
              active: isHome,
              onClick: () => navigate({ page: 'home', tab: 'visual' }),
            },
            {
              key: 'visual',
              label: '实验室',
              icon: <Activity className="w-5 h-5" />,
              active: !isHome && activeTab === 'visual',
              onClick: () => navigate({ page: 'calculus', tab: 'visual' }),
            },
            {
              key: 'knowledge',
              label: '知识点',
              icon: <BookOpen className="w-5 h-5" />,
              active: !isHome && (activeTab === 'knowledge' || activeTab === 'techniques'),
              onClick: () => navigate({ page: 'calculus', tab: 'knowledge' }),
            },
            {
              key: 'quest',
              label: '闪卡闯关',
              icon: <Swords className="w-5 h-5" />,
              active: !isHome && (activeTab === 'quest' || activeTab === 'flashcards'),
              onClick: () => navigate({ page: 'calculus', tab: 'quest' }),
            },
            {
              key: 'practice',
              label: '刷真题',
              icon: <FileCheck2 className="w-5 h-5" />,
              active: !isHome && activeTab === 'practice',
              onClick: () => navigate({ page: 'calculus', tab: 'practice' }),
            },
          ].map((btn) => (
            <button
              key={btn.key}
              onClick={btn.onClick}
              className={`flex flex-col items-center justify-center py-1 rounded-xl transition ${
                btn.active
                  ? btn.key === 'practice'
                    ? 'text-emerald-600 font-bold'
                    : 'text-[#1E3A8A] font-bold'
                  : 'text-slate-500 font-medium'
              }`}
            >
              {btn.icon}
              <span className="text-[10px] mt-0.5 leading-tight">{btn.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}

export default App
