import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  BookA,
  Calculator,
  Clock,
  Code2,
  CornerDownLeft,
  Grid2x2,
  Home,
  Landmark,
  Moon,
  Search,
  Shield,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { PYTHON_CHAPTERS } from '../data/python'
import { CALCULUS_CHAPTERS } from '../data/calculus'
import { LINALG_CHAPTERS } from '../data/linalg'
import { ENGLISH_CHAPTERS } from '../data/english'
import type { MathTabId } from './MathSubjectShell'

export interface CommandPaletteProps {
  open: boolean
  theme: 'light' | 'dark'
  soundEnabled: boolean
  pomoRunning: boolean
  onClose: () => void
  onJumpSubject: (page: 'home' | 'python' | 'calculus' | 'linalg' | 'english' | 'xigai' | 'military', chapterId?: number, tab?: MathTabId) => void
  onToggleTheme: () => void
  onToggleSound: () => void
  onTogglePomodoro: () => void
  onTriggerSakura: () => void
}

interface CommandItem {
  id: string
  group: string
  title: string
  subtitle: string
  keywords: string
  icon: React.ReactNode
  action: () => void
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  theme,
  soundEnabled,
  pomoRunning,
  onClose,
  onJumpSubject,
  onToggleTheme,
  onToggleSound,
  onTogglePomodoro,
  onTriggerSakura,
}) => {
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const items: CommandItem[] = useMemo(() => {
    const list: CommandItem[] = [
      {
        id: 'act-home',
        group: '快捷导航',
        title: '返回总控台首页',
        subtitle: '期末倒计时 · 6 科进度总览 · 复习计划 · 碎片抽考',
        keywords: 'home 首页 总控台 倒计时 计划',
        icon: <Home className="w-4 h-4 text-[#1E3A8A]" />,
        action: () => onJumpSubject('home'),
      },
      {
        id: 'act-theme',
        group: '快捷操作',
        title: theme === 'dark' ? '切换为「珞珈宣纸」日间模式' : '切换为「东湖夜色」暗夜护眼模式',
        subtitle: '保护视力，随时切换日间宣纸质感与深夜低蓝光模式',
        keywords: 'dark light theme 暗夜 护眼 夜间 日间 主题',
        icon: theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-500" />,
        action: onToggleTheme,
      },
      {
        id: 'act-sound',
        group: '快捷操作',
        title: soundEnabled ? '静音交互反馈音效' : '开启交互反馈音效',
        subtitle: '答题正误、连击音阶、翻卡与通关庆祝音效',
        keywords: 'sound audio 音效 声音 静音',
        icon: soundEnabled ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-emerald-600" />,
        action: onToggleSound,
      },
      {
        id: 'act-pomo',
        group: '快捷操作',
        title: pomoRunning ? '暂停全局 25+5 番茄钟' : '开始全局 25+5 番茄钟',
        subtitle: '跨页面持续计时并在结束时推送浏览器通知',
        keywords: 'pomodoro 番茄钟 专注 休息 计时',
        icon: <Clock className="w-4 h-4 text-rose-500" />,
        action: onTogglePomodoro,
      },
      {
        id: 'act-sakura',
        group: '武大彩蛋',
        title: '召唤一场珞珈樱花雨 🌸',
        subtitle: '给正在认真冲刺期末的自己一点仪式感',
        keywords: 'sakura 樱花 彩蛋 特效 放松',
        icon: <Sparkles className="w-4 h-4 text-pink-500" />,
        action: onTriggerSakura,
      },
      {
        id: 'sub-xigai',
        group: '文科冲刺',
        title: '习概 · 思考题背诵要点 + 247 道期末选择题库',
        subtitle: '32 题要点与记忆钩子、期末复习清单 · 160 单选 + 87 多选 · 简答/材料/论述框架',
        keywords: 'xigai 习概 思考题 背诵要点 期末复习 记忆钩子 五中全会 二十届 全面从严治党 选择题 多选 单选 简答 材料 论述 思政',
        icon: <Landmark className="w-4 h-4 text-red-600" />,
        action: () => onJumpSubject('xigai'),
      },
      {
        id: 'sub-military',
        group: '文科冲刺',
        title: '军事理论 · OpenWHU 真题精编题库',
        subtitle: '中国国防 · 周边安全 · 孙子兵法 · 信息化战争与军事高技术',
        keywords: 'military 军理 军事理论 openwhu 孙子兵法 国防 信息化 高技术',
        icon: <Shield className="w-4 h-4 text-emerald-600" />,
        action: () => onJumpSubject('military'),
      },
    ]

    for (const ch of PYTHON_CHAPTERS) {
      list.push({
        id: `py-${ch.id}`,
        group: 'Python 章节',
        title: `Python ${ch.code} · ${ch.title}`,
        subtitle: ch.subtitle,
        keywords: `python py ${ch.code} ${ch.title} ${ch.subtitle} 算法 链表 栈 队列 树 图 排序`,
        icon: <Code2 className="w-4 h-4 text-amber-600" />,
        action: () => onJumpSubject('python', ch.id, 'visual'),
      })
    }
    for (const ch of CALCULUS_CHAPTERS) {
      list.push({
        id: `calc-${ch.id}`,
        group: '高数 B 上章节',
        title: `高数 ${ch.code} · ${ch.title}`,
        subtitle: ch.subtitle,
        keywords: `calculus 高数 微积分 ${ch.code} ${ch.title} ${ch.subtitle} 极限 导数 泰勒 积分 微分方程`,
        icon: <Calculator className="w-4 h-4 text-[#1E3A8A]" />,
        action: () => onJumpSubject('calculus', ch.id, 'visual'),
      })
    }
    for (const ch of LINALG_CHAPTERS) {
      list.push({
        id: `la-${ch.id}`,
        group: '线代 A 章节',
        title: `线代 ${ch.code} · ${ch.title}`,
        subtitle: ch.subtitle,
        keywords: `linalg 线代 线性代数 ${ch.code} ${ch.title} ${ch.subtitle} 行列式 矩阵 向量 特征值 二次型`,
        icon: <Grid2x2 className="w-4 h-4 text-indigo-600" />,
        action: () => onJumpSubject('linalg', ch.id, 'visual'),
      })
    }
    for (const ch of ENGLISH_CHAPTERS) {
      list.push({
        id: `en-${ch.id}`,
        group: '大学英语模块',
        title: `大学英语 · ${ch.title}`,
        subtitle: ch.examWeight,
        keywords: `english 英语 四级 cet4 cet6 ${ch.title} ${ch.examWeight} 听力 词汇 语法 翻译 写作`,
        icon: <BookA className="w-4 h-4 text-rose-600" />,
        action: () => onJumpSubject('english'),
      })
    }
    return list
  }, [theme, soundEnabled, pomoRunning, onJumpSubject, onToggleTheme, onToggleSound, onTogglePomodoro, onTriggerSakura])

  const filtered = useMemo(() => {
    const kw = query.trim().toLowerCase()
    if (!kw) return items.slice(0, 12)
    return items
      .filter(
        (it) =>
          it.title.toLowerCase().includes(kw) ||
          it.subtitle.toLowerCase().includes(kw) ||
          it.keywords.toLowerCase().includes(kw),
      )
      .slice(0, 16)
  }, [items, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIdx(0)
      window.setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  useEffect(() => {
    setActiveIdx(0)
  }, [query])

  if (!open) return null

  const runItem = (item: CommandItem) => {
    item.action()
    onClose()
  }

  return (
    <div
      data-testid="command-palette"
      className="fixed inset-0 z-[80] flex items-start justify-center pt-[10vh] px-3 sm:px-6 bg-slate-950/50 backdrop-blur-sm animate-page-enter"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-white border border-slate-200/90 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-slate-200/80">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                onClose()
              } else if (e.key === 'ArrowDown') {
                e.preventDefault()
                setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0))
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0))
              } else if (e.key === 'Enter' && filtered[activeIdx]) {
                e.preventDefault()
                runItem(filtered[activeIdx])
              }
            }}
            placeholder="搜索全 6 科章节、考点（如：泰勒、五中全会、护眼、樱花）..."
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="关闭命令面板"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-400">
              未找到匹配章节或操作，换个关键词试试吧
            </div>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === activeIdx
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => runItem(item)}
                  className={`w-full text-left px-3 py-2.5 rounded-2xl flex items-center gap-3 transition ${
                    selected
                      ? 'bg-blue-50/90 text-slate-900 ring-1 ring-blue-300/80'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm font-bold truncate">{item.title}</span>
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-500 shrink-0">
                        {item.group}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 truncate mt-0.5">{item.subtitle}</div>
                  </div>
                  {selected && <CornerDownLeft className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
                </button>
              )
            })
          )}
        </div>

        <div className="px-4 py-2 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500">
          <span>↑↓ 选择 · Enter 直达 · Esc 关闭</span>
          <span className="font-mono">Ctrl + K</span>
        </div>
      </div>
    </div>
  )
}
