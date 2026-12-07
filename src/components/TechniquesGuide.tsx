import React, { useState } from 'react'
import { AlertCircle, ChevronDown, ChevronUp, Compass, Flame } from 'lucide-react'
import { CH1_TECHNIQUES } from '../data/ch1Techniques'
import { MathFormula, MathText } from './MathText'

export const TechniquesGuide: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>(CH1_TECHNIQUES[0].id)

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#1E3A8A]" />
            第 1 章 期末高分解题技巧宝典
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            针对武大高数 B 上历年真题提炼的 6 大核心破题套路，附真题实操演练与避坑红线
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl">
          <Flame className="w-4 h-4 text-amber-600" />
          6 大必杀技全覆盖第一章计算与证明
        </div>
      </div>

      <div className="space-y-4">
        {CH1_TECHNIQUES.map((tech) => {
          const isOpen = expandedId === tech.id
          return (
            <div
              key={tech.id}
              className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                isOpen
                  ? 'border-[#1E3A8A]/40 shadow-md shadow-blue-900/5'
                  : 'border-slate-200/90 shadow-sm hover:border-blue-200'
              }`}
            >
              <button
                onClick={() => setExpandedId(isOpen ? '' : tech.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#1E3A8A] text-white">
                      {tech.badge}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">
                      <MathText text={tech.title} />
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">适用题型：</span>
                    <MathText text={tech.scenario} />
                  </p>
                </div>
                <div className="shrink-0 w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 border-t border-slate-100 space-y-4">
                  {/* 核心公式 */}
                  <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl px-4 py-3 overflow-x-auto">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      核心工具公式
                    </div>
                    <MathFormula tex={tech.keyFormula} display />
                  </div>

                  {/* 双栏：操作步骤 + 真题示范 */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="bg-blue-50/40 border border-blue-100 rounded-xl p-4 space-y-2.5">
                      <div className="text-xs font-bold text-[#1E3A8A]">标准操作流水线</div>
                      <ol className="space-y-2 text-sm text-slate-700">
                        {tech.steps.map((step, i) => (
                          <li key={i} className="flex gap-2.5 leading-relaxed">
                            <span className="shrink-0 w-5 h-5 rounded-full bg-[#1E3A8A] text-white text-xs font-bold flex items-center justify-center mt-0.5">
                              {i + 1}
                            </span>
                            <span>
                              <MathText text={step} />
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="bg-emerald-50/35 border border-emerald-100 rounded-xl p-4 space-y-2.5">
                      <div className="text-xs font-bold text-emerald-800">
                        <MathText text={tech.exampleTitle} />
                      </div>
                      <div className="space-y-2 text-sm text-slate-700">
                        {tech.exampleSteps.map((st, idx) => (
                          <div key={idx} className="leading-relaxed pl-3 border-l-2 border-emerald-300">
                            <MathText text={st} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 避坑警示 */}
                  <div className="bg-rose-50/70 border border-rose-200/70 rounded-xl px-4 py-3 text-xs text-rose-900 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-rose-700">考场防失分红线：</span>
                      <MathText text={tech.warning} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
