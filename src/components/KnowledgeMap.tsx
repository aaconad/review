import React, { useMemo, useState } from 'react'
import { AlertTriangle, BookOpen, CheckCircle2, Lightbulb, Sparkles } from 'lucide-react'
import {
  CH1_KNOWLEDGE,
  CH1_SECTIONS,
  EQUIV_INFINITESIMALS,
} from '../data/ch1Knowledge'
import { MathFormula, MathText } from './MathText'

interface KnowledgeMapProps {
  masteredIds: string[]
  onToggleMaster: (id: string) => void
}

const TAG_STYLE: Record<string, string> = {
  核心定义: 'bg-blue-50 text-[#1E3A8A] border-blue-200',
  核心定理: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  重要公式: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  高频考点: 'bg-rose-50 text-rose-700 border-rose-200',
  选学拔高: 'bg-amber-50 text-amber-800 border-amber-200',
}

export const KnowledgeMap: React.FC<KnowledgeMapProps> = ({
  masteredIds,
  onToggleMaster,
}) => {
  const [selectedSection, setSelectedSection] = useState<string>('全部')
  const [showEquivTable, setShowEquivTable] = useState<boolean>(true)

  const filtered = useMemo(() => {
    if (selectedSection === '全部') return CH1_KNOWLEDGE
    return CH1_KNOWLEDGE.filter((item) => item.section === selectedSection)
  }, [selectedSection])

  const masteredCount = CH1_KNOWLEDGE.filter((k) => masteredIds.includes(k.id)).length

  return (
    <div className="space-y-6">
      {/* 顶部进度与小节筛选 */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 md:p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#1E3A8A]" />
              第 1 章 必备知识点总览（齐民友·第二版）
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              按教材 1.1 至 1.9 节全量梳理，涵盖核心定义、几何直觉与期末避坑点
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs text-slate-500">已掌握知识点</div>
              <div className="text-sm font-bold text-emerald-700">
                {masteredCount} / {CH1_KNOWLEDGE.length}
              </div>
            </div>
            <div className="w-28 h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                style={{ width: `${(masteredCount / CH1_KNOWLEDGE.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CH1_SECTIONS.map((sec) => {
            const active = selectedSection === sec.code
            return (
              <button
                key={sec.code}
                onClick={() => setSelectedSection(sec.code)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition border ${
                  active
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {sec.code === '全部' ? sec.title : `${sec.code} ${sec.title}`}
              </button>
            )
          })}
        </div>
      </div>

      {/* 知识点卡片网格 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((item) => {
          const mastered = masteredIds.includes(item.id)
          return (
            <div
              key={item.id}
              className={`bg-white rounded-2xl border p-5 transition-all flex flex-col justify-between ${
                mastered
                  ? 'border-emerald-300/90 bg-emerald-50/15 shadow-sm'
                  : 'border-slate-200/90 shadow-sm hover:border-blue-200'
              }`}
            >
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-slate-400">
                        {item.sectionTitle}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                          TAG_STYLE[item.tag] || 'bg-slate-50 text-slate-600'
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      <MathText text={item.title} />
                    </h3>
                  </div>

                  <button
                    onClick={() => onToggleMaster(item.id)}
                    className={`shrink-0 inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-xl border transition ${
                      mastered
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-400 hover:text-emerald-700'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {mastered ? '已掌握' : '打卡'}
                  </button>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  <MathText text={item.summary} />
                </p>

                {item.formula && (
                  <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl px-4 py-2.5 overflow-x-auto">
                    <MathFormula tex={item.formula} display />
                  </div>
                )}

                <div className="bg-blue-50/60 border border-blue-100 rounded-xl px-3.5 py-2.5 text-xs text-slate-700 leading-relaxed flex gap-2">
                  <Lightbulb className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#1E3A8A]">直观记忆：</span>
                    <MathText text={item.intuition} />
                  </div>
                </div>

                {item.pitfall && (
                  <div className="bg-rose-50/65 border border-rose-100 rounded-xl px-3.5 py-2.5 text-xs text-rose-900 leading-relaxed flex gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-rose-700">期末易错警报：</span>
                      <MathText text={item.pitfall} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* 等价无穷小期末速查黄金表 */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="px-5 py-4 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <div>
              <h3 className="font-bold text-base">
                期末必背：当 <MathFormula tex="x \to 0" /> 时的等价无穷小黄金速查表
              </h3>
              <p className="text-xs text-blue-100">
                <MathText text="含二阶、三阶高频主部，直接秒杀绝大多数 $\frac{0}{0}$ 与 $1^\infty$ 极限计算" />
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowEquivTable((v) => !v)}
            className="text-xs px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition font-medium"
          >
            {showEquivTable ? '收起表格' : '展开表格'}
          </button>
        </div>

        {showEquivTable && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-left text-xs text-slate-500">
                  <th className="py-3 px-4 font-semibold">原始无穷小</th>
                  <th className="py-3 px-4 font-semibold">等价主部（一阶/主导阶）</th>
                  <th className="py-3 px-4 font-semibold">高阶展开参考（加减消零备用）</th>
                  <th className="py-3 px-4 font-semibold">实战批注</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {EQUIV_INFINITESIMALS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-blue-50/30 transition">
                    <td className="py-3 px-4 font-medium text-slate-900">
                      <MathFormula tex={row.expr} />
                    </td>
                    <td className="py-3 px-4 text-[#1E3A8A] font-semibold">
                      <MathFormula tex={`\\sim\\; ${row.equiv}`} />
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {row.higherOrder && <MathFormula tex={row.higherOrder} />}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600">
                      <MathText text={row.note} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
