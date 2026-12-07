import React, { useEffect, useMemo, useState } from 'react'
import {
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
  Sparkles,
} from 'lucide-react'
import { CH1_FLASHCARDS, type FlashcardItem } from '../data/ch1Flashcards'
import { MathText } from './MathText'

interface FlashcardsDeckProps {
  knownIds: string[]
  onToggleKnown: (id: string) => void
}

const CATEGORIES: Array<'全部' | FlashcardItem['category']> = [
  '全部',
  '概念辨析',
  '核心公式',
  '等价无穷小',
  '间断与连续',
  '易错反例',
]

export const FlashcardsDeck: React.FC<FlashcardsDeckProps> = ({
  knownIds,
  onToggleKnown,
}) => {
  const [category, setCategory] = useState<'全部' | FlashcardItem['category']>('全部')
  const [onlyUnlearned, setOnlyUnlearned] = useState(false)
  const [order, setOrder] = useState<string[]>(() => CH1_FLASHCARDS.map((c) => c.id))
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const cards = useMemo(() => {
    const map = new Map(CH1_FLASHCARDS.map((c) => [c.id, c]))
    return order
      .map((id) => map.get(id)!)
      .filter((c) => (category === '全部' ? true : c.category === category))
      .filter((c) => (onlyUnlearned ? !knownIds.includes(c.id) : true))
  }, [order, category, onlyUnlearned, knownIds])

  const safeIndex = cards.length === 0 ? 0 : Math.min(index, cards.length - 1)
  const current = cards[safeIndex]

  const handleNext = () => {
    if (cards.length === 0) return
    setFlipped(false)
    setIndex((i) => (i + 1) % cards.length)
  }

  const handlePrev = () => {
    if (cards.length === 0) return
    setFlipped(false)
    setIndex((i) => (i - 1 + cards.length) % cards.length)
  }

  const handleShuffle = () => {
    setFlipped(false)
    setIndex(0)
    setOrder((prev) => {
      const next = [...prev]
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[next[i], next[j]] = [next[j], next[i]]
      }
      return next
    })
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.code === 'Space') {
        e.preventDefault()
        setFlipped((f) => !f)
      } else if (e.code === 'ArrowRight') {
        handleNext()
      } else if (e.code === 'ArrowLeft') {
        handlePrev()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [cards.length])

  const isKnown = current ? knownIds.includes(current.id) : false

  return (
    <div className="space-y-5">
      {/* 筛选与统计 */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 md:p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              第 1 章 期末速记闪卡（20 张高频考点）
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              点击卡片或按空格键翻转查看口诀与公式，方向键 ← / → 极速切卡
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
              已牢记 {knownIds.filter((id) => id.startsWith('fc-')).length} / {CH1_FLASHCARDS.length}
            </span>
            <button
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition"
            >
              <Shuffle className="w-3.5 h-3.5" />
              随机洗牌
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setCategory(cat)
                  setIndex(0)
                  setFlipped(false)
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                  category === cat
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyUnlearned}
              onChange={(e) => {
                setOnlyUnlearned(e.target.checked)
                setIndex(0)
                setFlipped(false)
              }}
              className="rounded border-slate-300 text-[#1E3A8A]"
            />
            仅看未牢记卡片
          </label>
        </div>
      </div>

      {/* 3D 翻卡主区域 */}
      {current ? (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              第 <strong className="text-slate-800">{safeIndex + 1}</strong> / {cards.length} 张 ·{' '}
              <span className="text-[#1E3A8A] font-medium">{current.category}</span>
            </span>
            <span>点击卡片任意位置翻转</span>
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            className="perspective-1200 cursor-pointer select-none"
          >
            <div
              className={`relative w-full min-h-[300px] sm:min-h-[320px] transition-transform duration-500 transform-style-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* 正面 */}
              <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border-2 border-slate-200/90 shadow-lg shadow-slate-900/5 p-5 sm:p-7 md:p-9 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-[#1E3A8A]">
                    考题 / 提问面 · {current.category}
                  </span>
                  {isKnown && (
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                      已牢记
                    </span>
                  )}
                </div>

                <div className="my-auto py-5 text-center space-y-3">
                  <h3 className="text-xl font-bold text-slate-900">
                    <MathText text={current.frontTitle} />
                  </h3>
                  <p className="text-base text-slate-700 leading-relaxed">
                    <MathText text={current.frontBody} />
                  </p>
                </div>

                <div className="text-center text-xs text-slate-400">
                  先在脑中回想答案，再点击卡片翻面核对 ↻
                </div>
              </div>

              {/* 背面 */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-[#1E3A8A] to-[#172554] text-white rounded-3xl border-2 border-[#1E3A8A] shadow-xl p-5 sm:p-7 md:p-9 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/15 text-blue-100">
                    标准答案与解析面
                  </span>
                  <span className="text-xs text-blue-200">点击翻回正面</span>
                </div>

                <div className="my-auto py-3 space-y-3">
                  <h3 className="text-lg font-bold text-amber-300 text-center">
                    <MathText text={current.backTitle} />
                  </h3>
                  <div className="text-sm md:text-base text-blue-50 leading-relaxed text-center">
                    <MathText text={current.backBody} />
                  </div>
                </div>

                {current.mnemonic && (
                  <div className="bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-amber-200 text-center">
                    <MathText text={current.mnemonic} />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 底部控制栏 */}
          <div className="flex items-center justify-between gap-2 sm:gap-3 pt-1">
            <button
              onClick={handlePrev}
              className="inline-flex items-center gap-1 px-3 sm:px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 transition"
            >
              <ChevronLeft className="w-4 h-4" />
              上一张
            </button>

            <button
              onClick={() => onToggleKnown(current.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                isKnown
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-white text-emerald-700 border-emerald-300 hover:bg-emerald-50'
              }`}
            >
              <Check className="w-4 h-4" />
              {isKnown ? '已牢记' : '标为牢记'}
            </button>

            <button
              onClick={handleNext}
              className="inline-flex items-center gap-1 px-3 sm:px-4 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-xs sm:text-sm font-medium hover:bg-[#172554] transition"
            >
              下一张
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-3">
          <div className="text-lg font-bold text-emerald-700">太棒了！当前筛选下的卡片已全部牢记 🎉</div>
          <button
            onClick={() => setOnlyUnlearned(false)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E3A8A] text-white text-sm font-medium"
          >
            <RotateCcw className="w-4 h-4" />
            查看全部卡片复盘
          </button>
        </div>
      )}
    </div>
  )
}
