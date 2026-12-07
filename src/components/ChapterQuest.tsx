import React, { useState } from 'react'
import {
  Award,
  CheckCircle2,
  ChevronRight,
  RotateCcw,
  ShieldCheck,
  Star,
  Swords,
  XCircle,
} from 'lucide-react'
import { CH1_QUESTS, type QuestLevel } from '../data/ch1Quests'
import { MathText } from './MathText'

interface ChapterQuestProps {
  questScores: Record<string, number>
  onSaveScore: (questId: string, score: number) => void
}

const DIFF_BADGE: Record<QuestLevel['difficulty'], string> = {
  入门: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  进阶: 'bg-blue-50 text-[#1E3A8A] border-blue-200',
  困难: 'bg-amber-50 text-amber-800 border-amber-200',
  Boss: 'bg-rose-50 text-rose-700 border-rose-200',
}

export const ChapterQuest: React.FC<ChapterQuestProps> = ({
  questScores,
  onSaveScore,
}) => {
  const [activeQuest, setActiveQuest] = useState<QuestLevel | null>(null)
  const [qIndex, setQIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [finished, setFinished] = useState(false)

  const startQuest = (quest: QuestLevel) => {
    setActiveQuest(quest)
    setQIndex(0)
    setSelectedOption(null)
    setAnswers([])
    setFinished(false)
  }

  const handleChoose = (optIdx: number) => {
    if (!activeQuest || selectedOption !== null) return
    setSelectedOption(optIdx)
    const isCorrect = optIdx === activeQuest.questions[qIndex].correctIndex
    setAnswers((prev) => [...prev, isCorrect])
  }

  const handleNextQuestion = () => {
    if (!activeQuest) return
    if (qIndex + 1 < activeQuest.questions.length) {
      setQIndex((i) => i + 1)
      setSelectedOption(null)
    } else {
      const correctCount = answers.filter(Boolean).length
      const prevBest = questScores[activeQuest.id] ?? 0
      if (correctCount > prevBest) {
        onSaveScore(activeQuest.id, correctCount)
      }
      setFinished(true)
    }
  }

  // 正在闯关界面
  if (activeQuest) {
    const total = activeQuest.questions.length

    if (finished) {
      const correctCount = answers.filter(Boolean).length
      const stars =
        correctCount === total ? 3 : correctCount >= total - 1 ? 2 : correctCount >= 1 ? 1 : 0

      return (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/90 shadow-md p-8 text-center space-y-5">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-500">
            <Award className="w-9 h-9" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400">
              第 {activeQuest.levelNumber} 关 · 结算报告
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{activeQuest.title}</h3>
          </div>

          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-8 h-8 ${
                  s <= stars ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                }`}
              />
            ))}
          </div>

          <div className="text-base text-slate-700">
            本关答对 <strong className="text-emerald-700 text-xl">{correctCount}</strong> / {total} 题
            {correctCount === total
              ? ' —— 完美三星通关！概念无懈可击！'
              : ' —— 建议复盘解析后再冲刺满星！'}
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={() => startQuest(activeQuest)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50"
            >
              <RotateCcw className="w-4 h-4" />
              重新挑战本关
            </button>
            <button
              onClick={() => setActiveQuest(null)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#172554]"
            >
              返回关卡地图
            </button>
          </div>
        </div>
      )
    }

    const q = activeQuest.questions[qIndex]
    const isAnswered = selectedOption !== null
    const isCorrect = selectedOption === q.correctIndex

    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="flex items-center justify-between bg-white rounded-2xl border border-slate-200 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveQuest(null)}
              className="text-xs font-medium text-slate-500 hover:text-slate-900 px-2.5 py-1 rounded-lg bg-slate-100"
            >
              ← 退出关卡
            </button>
            <span className="font-bold text-slate-900 text-sm">
              第 {activeQuest.levelNumber} 关：{activeQuest.title}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {activeQuest.questions.map((_, idx) => {
              const status = answers[idx]
              return (
                <div
                  key={idx}
                  className={`w-7 h-2 rounded-full transition-all ${
                    idx < answers.length
                      ? status
                        ? 'bg-emerald-500'
                        : 'bg-rose-500'
                      : idx === qIndex
                        ? 'bg-[#1E3A8A]'
                        : 'bg-slate-200'
                  }`}
                />
              )
            })}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 md:p-7 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#1E3A8A] bg-blue-50 px-2.5 py-1 rounded-full">
              第 {qIndex + 1} / {total} 题
            </span>
            <span className="text-xs text-slate-500">
              考查：<MathText text={q.keyPoint} />
            </span>
          </div>

          <div className="text-base md:text-lg font-semibold text-slate-900 leading-relaxed">
            <MathText text={q.prompt} />
          </div>

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const letter = String.fromCharCode(65 + idx)
              let style =
                'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/30 text-slate-800'
              if (isAnswered) {
                if (idx === q.correctIndex) {
                  style = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium'
                } else if (idx === selectedOption) {
                  style = 'border-rose-400 bg-rose-50 text-rose-900'
                } else {
                  style = 'border-slate-200 bg-slate-50/50 text-slate-400'
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => handleChoose(idx)}
                  className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 transition flex items-center gap-3 ${style}`}
                >
                  <span
                    className={`shrink-0 w-7 h-7 rounded-xl text-xs font-bold flex items-center justify-center ${
                      isAnswered && idx === q.correctIndex
                        ? 'bg-emerald-600 text-white'
                        : isAnswered && idx === selectedOption
                          ? 'bg-rose-500 text-white'
                          : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-sm md:text-base">
                    <MathText text={opt} />
                  </span>
                </button>
              )
            })}
          </div>

          {isAnswered && (
            <div
              className={`rounded-2xl border p-4 space-y-2 ${
                isCorrect
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50/70 border-rose-200 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    回答正确！思路非常清晰
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-600" />
                    差一点点！正确答案是 {String.fromCharCode(65 + q.correctIndex)}
                  </>
                )}
              </div>
              <p className="text-sm leading-relaxed text-slate-700">
                <MathText text={q.explanation} />
              </p>
              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#172554]"
                >
                  {qIndex + 1 < total ? '下一题' : '查看通关结算'}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  // 关卡地图总览界面
  const totalStars = CH1_QUESTS.reduce((acc, q) => {
    const best = questScores[q.id] ?? 0
    const s =
      best === q.questions.length ? 3 : best >= q.questions.length - 1 ? 2 : best >= 1 ? 1 : 0
    return acc + s
  }, 0)

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Swords className="w-5 h-5 text-[#1E3A8A]" />
            第 1 章 闯关挑战（4 大梯度关卡）
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            从基础概念辨析一路打通至武大期末 Boss 压轴，每关均配即时详细 KaTeX 解析
          </p>
        </div>
        <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 px-3.5 py-2 rounded-xl">
          <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
          <span className="text-sm font-bold text-amber-900">
            总星数：{totalStars} / {CH1_QUESTS.length * 3}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CH1_QUESTS.map((quest) => {
          const best = questScores[quest.id] ?? 0
          const total = quest.questions.length
          const stars = best === total ? 3 : best >= total - 1 ? 2 : best >= 1 ? 1 : 0

          return (
            <div
              key={quest.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-blue-300 transition p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-900 text-white">
                      第 {quest.levelNumber} 关
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                        DIFF_BADGE[quest.difficulty]
                      }`}
                    >
                      {quest.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= stars ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">{quest.title}</h3>
                  <div className="text-xs font-medium text-[#1E3A8A] mt-0.5">{quest.subtitle}</div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  <MathText text={quest.description} />
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <div className="text-xs text-slate-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  历史最佳：{best} / {total} 题
                </div>
                <button
                  onClick={() => startQuest(quest)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#172554] transition"
                >
                  {best > 0 ? '再次挑战' : '开始闯关'}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
