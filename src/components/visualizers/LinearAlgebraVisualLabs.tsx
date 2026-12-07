import React, { useMemo, useState } from 'react'
import { MathFormula, MathText } from '../MathText'

// ==================== 第 1 章：行列式 = 平行四边形有向面积 ====================
const LaCh1DetLab: React.FC = () => {
  const [a, setA] = useState(2.0)
  const [b, setB] = useState(0.6)
  const [c, setC] = useState(0.5)
  const [d, setD] = useState(1.6)

  const det = a * d - b * c
  const W = 580
  const H = 300
  const cx = W / 2
  const cy = H / 2 + 20
  const scale = 46
  const sx = (x: number) => cx + x * scale
  const sy = (y: number) => cy - y * scale

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
          第 1 章交互实验 · 行列式的几何灵魂
        </span>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
          二阶行列式 = 两列向量张成平行四边形的<strong className="text-indigo-700">有向面积</strong>
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
        {[
          { label: 'a₁₁', v: a, set: setA },
          { label: 'a₂₁', v: c, set: setC },
          { label: 'a₁₂', v: b, set: setB },
          { label: 'a₂₂', v: d, set: setD },
        ].map((item) => (
          <div key={item.label} className="space-y-1">
            <div className="flex justify-between text-xs font-mono text-slate-700">
              <span>{item.label}</span>
              <span className="font-bold text-indigo-700">{item.v.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={-2.5}
              max={2.5}
              step={0.1}
              value={item.v}
              onChange={(e) => item.set(parseFloat(e.target.value))}
              className="math-slider w-full"
            />
          </div>
        ))}
        <div
          className={`col-span-2 sm:col-span-1 rounded-xl border px-3 py-2 flex flex-col justify-center text-center ${
            Math.abs(det) < 0.08
              ? 'bg-amber-50 border-amber-300 text-amber-900'
              : det > 0
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="text-[11px]">行列式 det(A)</div>
          <div className="font-mono text-lg font-black">{det.toFixed(2)}</div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-2.5 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[300px]">
          {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((k) => (
            <g key={k}>
              <line x1={sx(k)} y1={10} x2={sx(k)} y2={H - 10} stroke={k === 0 ? '#94A3B8' : '#F1F5F9'} />
              <line x1={10} y1={sy(k)} x2={W - 10} y2={sy(k)} stroke={k === 0 ? '#94A3B8' : '#F1F5F9'} />
            </g>
          ))}
          {/* 平行四边形面积 */}
          <polygon
            points={`${sx(0)},${sy(0)} ${sx(a)},${sy(c)} ${sx(a + b)},${sy(c + d)} ${sx(b)},${sy(d)}`}
            fill={det >= 0 ? 'rgba(79, 70, 229, 0.22)' : 'rgba(225, 29, 72, 0.22)'}
            stroke={det >= 0 ? '#4F46E5' : '#E11D48'}
            strokeWidth={2}
          />
          <line x1={sx(0)} y1={sy(0)} x2={sx(a)} y2={sy(c)} stroke="#1E3A8A" strokeWidth={3.2} />
          <circle cx={sx(a)} cy={sy(c)} r={4.5} fill="#1E3A8A" />
          <line x1={sx(0)} y1={sy(0)} x2={sx(b)} y2={sy(d)} stroke="#059669" strokeWidth={3.2} />
          <circle cx={sx(b)} cy={sy(d)} r={4.5} fill="#059669" />
          <text x={sx(a) + 8} y={sy(c) - 6} className="text-[11px] fill-[#1E3A8A] font-bold">
            α₁=({a.toFixed(1)}, {c.toFixed(1)})
          </text>
          <text x={sx(b) + 8} y={sy(d) - 6} className="text-[11px] fill-emerald-700 font-bold">
            α₂=({b.toFixed(1)}, {d.toFixed(1)})
          </text>
        </svg>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 bg-indigo-50/60 border border-indigo-100 rounded-xl px-4 py-2.5">
        <MathText text="**直观记忆**：当两向量共线（线性相关）时，平行四边形被压扁成一条线段，面积为 $0 \iff |A| = 0$；当空间被“翻面”镜像反转时，行列式变为负数！" />
      </p>
    </div>
  )
}

// ==================== 第 2 章：矩阵 = 线性变换沙盒 ====================
const LaCh2MatrixLab: React.FC = () => {
  const [preset, setPreset] = useState<'shear' | 'rotate' | 'scale' | 'singular'>('shear')
  const [t, setT] = useState(1.0) // 动画插值 0 -> 1

  const target = useMemo(() => {
    if (preset === 'shear') return [1, 1.2, 0, 1]
    if (preset === 'rotate') {
      const ang = Math.PI / 3
      return [Math.cos(ang), -Math.sin(ang), Math.sin(ang), Math.cos(ang)]
    }
    if (preset === 'scale') return [1.8, 0, 0, 0.7]
    return [1.4, 0.7, 0.8, 0.4] // rank = 1 奇异压扁
  }, [preset])

  const m = [
    1 + (target[0] - 1) * t,
    target[1] * t,
    target[2] * t,
    1 + (target[3] - 1) * t,
  ]

  const W = 580
  const H = 290
  const cx = W / 2
  const cy = H / 2
  const sc = 44
  const tx = (x: number, y: number) => cx + (m[0] * x + m[1] * y) * sc
  const ty = (x: number, y: number) => cy - (m[2] * x + m[3] * y) * sc

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
            第 2 章交互实验 · 矩阵即空间变换
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            拖动进度条观看矩阵 <MathFormula tex="A" /> 如何扭曲整个网格（不可逆矩阵 = 维度坍缩！）
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {([
            ['shear', '剪切变换'],
            ['rotate', '旋转 60°'],
            ['scale', '不等缩放'],
            ['singular', '奇异降维 (r=1)'],
          ] as const).map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => {
                setPreset(k)
                setT(1)
              }}
              className={`px-2.5 py-1 rounded-xl text-xs font-semibold border ${
                preset === k
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
        <div className="flex-1 min-w-[200px] space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>变换过程插值（0 = 单位阵 E，1 = 目标矩阵 A）</span>
            <span className="font-mono font-bold text-indigo-700">{Math.round(t * 100)}%</span>
          </div>
          <input type="range" min={0} max={1} step={0.02} value={t} onChange={(e) => setT(parseFloat(e.target.value))} className="math-slider w-full" />
        </div>
        <div className="bg-white rounded-xl border border-slate-200 px-3 py-1.5 text-xs">
          <MathFormula
            tex={`A = \\begin{pmatrix} ${m[0].toFixed(2)} & ${m[1].toFixed(2)} \\\\ ${m[2].toFixed(2)} & ${m[3].toFixed(2)} \\end{pmatrix}`}
          />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-2.5 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[290px]">
          {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
            <g key={k}>
              <line x1={tx(k, -3)} y1={ty(k, -3)} x2={tx(k, 3)} y2={ty(k, 3)} stroke={k === 0 ? '#6366F1' : '#E0E7FF'} strokeWidth={k === 0 ? 1.8 : 1} />
              <line x1={tx(-3, k)} y1={ty(-3, k)} x2={tx(3, k)} y2={ty(3, k)} stroke={k === 0 ? '#6366F1' : '#E0E7FF'} strokeWidth={k === 0 ? 1.8 : 1} />
            </g>
          ))}
          <polygon
            points={`${tx(0, 0)},${ty(0, 0)} ${tx(1, 0)},${ty(1, 0)} ${tx(1, 1)},${ty(1, 1)} ${tx(0, 1)},${ty(0, 1)}`}
            fill="rgba(79, 70, 229, 0.25)"
            stroke="#4F46E5"
            strokeWidth={2}
          />
          <line x1={tx(0, 0)} y1={ty(0, 0)} x2={tx(1, 0)} y2={ty(1, 0)} stroke="#E11D48" strokeWidth={3} />
          <line x1={tx(0, 0)} y1={ty(0, 0)} x2={tx(0, 1)} y2={ty(0, 1)} stroke="#059669" strokeWidth={3} />
        </svg>
      </div>
    </div>
  )
}

// ==================== 第 3 章：向量线性组合与线性相关性 ====================
const LaCh3SpanLab: React.FC = () => {
  const [k1, setK1] = useState(1.2)
  const [k2, setK2] = useState(0.8)
  const [dependent, setDependent] = useState(false)

  const v1 = [1.8, 0.6]
  const v2 = dependent ? [0.9, 0.3] : [-0.7, 1.5]
  const res = [k1 * v1[0] + k2 * v2[0], k1 * v1[1] + k2 * v2[1]]

  const W = 580
  const H = 285
  const cx = W / 2
  const cy = H / 2 + 15
  const sc = 48
  const sx = (x: number) => cx + x * sc
  const sy = (y: number) => cy - y * sc

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
            第 3 章交互实验 · 线性组合与张成空间 Span
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            合成 <MathFormula tex="\vec{\beta} = k_1\vec{\alpha}_1 + k_2\vec{\alpha}_2" />，对比“无关满平面”与“相关塌成线”
          </h3>
        </div>
        <button
          onClick={() => setDependent((v) => !v)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
            dependent
              ? 'bg-rose-600 text-white border-rose-600'
              : 'bg-emerald-600 text-white border-emerald-600'
          }`}
        >
          当前：{dependent ? '线性相关 (r=1，仅一条线)' : '线性无关 (r=2，张成全平面)'} · 点击切换
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span>系数 <MathFormula tex="k_1" /></span>
            <span className="font-mono font-bold text-[#1E3A8A]">{k1.toFixed(1)}</span>
          </div>
          <input type="range" min={-1.8} max={1.8} step={0.1} value={k1} onChange={(e) => setK1(parseFloat(e.target.value))} className="math-slider w-full" />
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span>系数 <MathFormula tex="k_2" /></span>
            <span className="font-mono font-bold text-emerald-700">{k2.toFixed(1)}</span>
          </div>
          <input type="range" min={-1.8} max={1.8} step={0.1} value={k2} onChange={(e) => setK2(parseFloat(e.target.value))} className="math-slider w-full" />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-2.5 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[285px]">
          <line x1={10} y1={cy} x2={W - 10} y2={cy} stroke="#CBD5E1" />
          <line x1={cx} y1={10} x2={cx} y2={H - 10} stroke="#CBD5E1" />
          {dependent && (
            <line x1={sx(-5.4)} y1={sy(-1.8)} x2={sx(5.4)} y2={sy(1.8)} stroke="rgba(225,29,72,0.28)" strokeWidth={8} />
          )}
          <line x1={sx(0)} y1={sy(0)} x2={sx(k1 * v1[0])} y2={sy(k1 * v1[1])} stroke="#1E3A8A" strokeWidth={2.6} />
          <line x1={sx(k1 * v1[0])} y1={sy(k1 * v1[1])} x2={sx(res[0])} y2={sy(res[1])} stroke="#059669" strokeWidth={2.4} strokeDasharray="5 3" />
          <line x1={sx(0)} y1={sy(0)} x2={sx(res[0])} y2={sy(res[1])} stroke="#E11D48" strokeWidth={3.2} />
          <circle cx={sx(res[0])} cy={sy(res[1])} r={5.5} fill="#E11D48" stroke="#FFF" strokeWidth={1.6} />
          <text x={sx(res[0]) + 10} y={sy(res[1]) - 6} className="text-[11px] fill-rose-600 font-bold">
            β = ({res[0].toFixed(1)}, {res[1].toFixed(1)})
          </text>
        </svg>
      </div>
    </div>
  )
}

// ==================== 第 4 章：施密特正交化投影动态演示 ====================
const LaCh4GramSchmidtLab: React.FC = () => {
  const [angleDeg, setAngleDeg] = useState(42)
  const rad = (angleDeg * Math.PI) / 180
  const a1 = [2.4, 0]
  const a2 = [2.4 * Math.cos(rad), 2.4 * Math.sin(rad)]
  const projLen = (a2[0] * a1[0]) / (a1[0] * a1[0]) // 分量比
  const proj = [projLen * a1[0], 0]
  const b2 = [a2[0] - proj[0], a2[1] - proj[1]]

  const W = 580
  const H = 280
  const ox = 160
  const oy = 225
  const sc = 78
  const sx = (x: number) => ox + x * sc
  const sy = (y: number) => oy - y * sc

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
          第 4 章交互实验 · 施密特正交化本质 = 减去影子！
        </span>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
          <MathFormula tex="\vec{\beta}_2 = \vec{\alpha}_2 - \frac{(\vec{\alpha}_2, \vec{\beta}_1)}{(\vec{\beta}_1, \vec{\beta}_1)}\vec{\beta}_1" /> 几何投影实时可视化
        </h3>
      </div>

      <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 space-y-1.5">
        <div className="flex justify-between text-xs font-medium text-slate-700">
          <span>拖动向量 <MathFormula tex="\vec{\alpha}_2" /> 的夹角，观察减掉阴影分量后永远得到垂直的 <MathFormula tex="\vec{\beta}_2" /></span>
          <span className="font-mono font-bold text-indigo-700">{angleDeg}°</span>
        </div>
        <input type="range" min={15} max={155} step={1} value={angleDeg} onChange={(e) => setAngleDeg(parseInt(e.target.value, 10))} className="math-slider w-full" />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-2.5 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[285px]">
          <line x1={30} y1={oy} x2={W - 30} y2={oy} stroke="#CBD5E1" />
          {/* 投影阴影段 */}
          <line x1={sx(0)} y1={sy(0)} x2={sx(proj[0])} y2={sy(0)} stroke="#D97706" strokeWidth={5} opacity={0.45} />
          {/* α1 = β1 */}
          <line x1={sx(0)} y1={sy(0)} x2={sx(a1[0])} y2={sy(a1[1])} stroke="#1E3A8A" strokeWidth={3.2} />
          {/* α2 */}
          <line x1={sx(0)} y1={sy(0)} x2={sx(a2[0])} y2={sy(a2[1])} stroke="#94A3B8" strokeWidth={2.5} strokeDasharray="5 3" />
          {/* 垂线 */}
          <line x1={sx(a2[0])} y1={sy(a2[1])} x2={sx(proj[0])} y2={sy(0)} stroke="#D97706" strokeWidth={1.6} strokeDasharray="3 3" />
          {/* β2（垂直！） */}
          <line x1={sx(0)} y1={sy(0)} x2={sx(b2[0])} y2={sy(b2[1])} stroke="#059669" strokeWidth={3.5} />
          {/* 直角小方框 */}
          <rect x={sx(0)} y={sy(0) - 14} width={14} height={14} fill="none" stroke="#059669" strokeWidth={1.5} />
          <text x={sx(a1[0]) + 8} y={sy(0) + 4} className="text-[11px] fill-[#1E3A8A] font-bold">β₁ = α₁</text>
          <text x={sx(a2[0]) + 8} y={sy(a2[1]) - 4} className="text-[11px] fill-slate-500 font-bold">原始 α₂</text>
          <text x={sx(b2[0]) + 8} y={sy(b2[1]) + 4} className="text-[11px] fill-emerald-700 font-bold">正交化 β₂ (⊥ β₁)</text>
        </svg>
      </div>
    </div>
  )
}

// ==================== 第 5 章：特征向量雷达 & 二次型主轴旋转 ====================
const LaCh5EigenQuadLab: React.FC = () => {
  const [bVal, setBVal] = useState<number>(0.6) // x^2 + 2*b*x*y + y^2 = 1，特征值 1+b 与 1-b
  const l1 = 1 + bVal
  const l2 = 1 - bVal
  const isPosDef = l1 > 0.02 && l2 > 0.02

  const W = 580
  const H = 290
  const cx = W / 2
  const cy = H / 2
  const sc = 66

  // 采样隐函数曲线 x^2 + 2bxy + y^2 = 1（用极坐标 r(θ) = 1 / sqrt(1 + b sin(2θ))）
  const segments = useMemo(() => {
    const paths: string[] = []
    let cur: string[] = []
    for (let i = 0; i <= 360; i++) {
      const th = (i * Math.PI) / 180
      const denom = 1 + bVal * Math.sin(2 * th)
      if (denom > 0.08) {
        const r = Math.min(3.5, 1 / Math.sqrt(denom))
        const px = cx + r * Math.cos(th) * sc
        const py = cy - r * Math.sin(th) * sc
        cur.push(`${cur.length === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`)
      } else if (cur.length > 0) {
        paths.push(cur.join(' '))
        cur = []
      }
    }
    if (cur.length > 0) paths.push(cur.join(' '))
    return paths
  }, [bVal])

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
          第 5 章交互实验 · 实对称矩阵特征值与二次型正定性
        </span>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
          拖动交叉项 <MathFormula tex="2b" />（<MathFormula tex="x^2 + 2bxy + y^2 = 1" />），观察椭圆变为双曲线的临界时刻！
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
        <div className="md:col-span-2 space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>交叉项系数 <MathFormula tex="b" />（特征值 <MathFormula tex="\lambda_1 = 1+b,\; \lambda_2 = 1-b" />）</span>
            <span className="font-mono font-bold text-indigo-700">b = {bVal.toFixed(2)}</span>
          </div>
          <input type="range" min={-1.6} max={1.6} step={0.05} value={bVal} onChange={(e) => setBVal(parseFloat(e.target.value))} className="math-slider w-full" />
        </div>
        <div className={`rounded-xl border px-3 py-2 text-xs flex flex-col justify-center ${isPosDef ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
          <div className="font-bold">
            {isPosDef ? '正定二次型（封闭椭圆）' : '不定/退化（双曲线或平行线）'}
          </div>
          <div className="font-mono mt-0.5">
            λ₁={l1.toFixed(2)}, λ₂={l2.toFixed(2)}
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-2.5 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[290px]">
          <line x1={20} y1={cy} x2={W - 20} y2={cy} stroke="#CBD5E1" />
          <line x1={cx} y1={10} x2={cx} y2={H - 10} stroke="#CBD5E1" />
          {/* 正交特征主轴 y = x 与 y = -x */}
          <line x1={cx - 120} y1={cy + 120} x2={cx + 120} y2={cy - 120} stroke="#059669" strokeDasharray="5 4" strokeWidth={1.8} />
          <line x1={cx - 120} y1={cy - 120} x2={cx + 120} y2={cy + 120} stroke="#D97706" strokeDasharray="5 4" strokeWidth={1.8} />
          {segments.map((d, i) => (
            <path key={i} d={d} fill="none" stroke={isPosDef ? '#4F46E5' : '#E11D48'} strokeWidth={3} />
          ))}
          <text x={cx + 85} y={cy - 88} className="text-[11px] fill-emerald-700 font-bold">特征主轴 u₁=(1,1)</text>
          <text x={cx - 145} y={cy - 88} className="text-[11px] fill-amber-700 font-bold">特征主轴 u₂=(-1,1)</text>
        </svg>
      </div>
    </div>
  )
}

export const LinearAlgebraVisualLabs: React.FC<{ chapterId: number }> = ({ chapterId }) => {
  switch (chapterId) {
    case 1:
      return <LaCh1DetLab />
    case 2:
      return <LaCh2MatrixLab />
    case 3:
      return <LaCh3SpanLab />
    case 4:
      return <LaCh4GramSchmidtLab />
    case 5:
      return <LaCh5EigenQuadLab />
    default:
      return <LaCh1DetLab />
  }
}
