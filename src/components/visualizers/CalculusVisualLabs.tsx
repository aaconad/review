import React, { useMemo, useState } from 'react'
import { MathFormula, MathText } from '../MathText'
import { Chapter1VisualLabs } from './Chapter1VisualLabs'

// ==================== 第 2 章：导数与微分（切线逼近与线性主部） ====================
const Ch2DerivativeLab: React.FC = () => {
  const [x0, setX0] = useState(1.0)
  const [dx, setDx] = useState(0.85)

  const f = (x: number) => 0.45 * x * x + 0.35
  const df = (x: number) => 0.9 * x

  const y0 = f(x0)
  const y1 = f(x0 + dx)
  const dyActual = y1 - y0
  const dyDiff = df(x0) * dx
  const secantSlope = dyActual / dx
  const tangentSlope = df(x0)

  const W = 620
  const H = 290
  const padL = 48
  const padR = 24
  const padT = 22
  const padB = 34
  const mx = (x: number) => padL + (x / 2.8) * (W - padL - padR)
  const my = (y: number) => H - padB - (y / 4.2) * (H - padT - padB)

  const curvePath = useMemo(() => {
    const pts: string[] = []
    for (let i = 0; i <= 120; i++) {
      const x = (i / 120) * 2.75
      pts.push(`${i === 0 ? 'M' : 'L'} ${mx(x).toFixed(1)} ${my(f(x)).toFixed(1)}`)
    }
    return pts.join(' ')
  }, [])

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1E3A8A]">
            第 2 章交互实验 · 割线趋近切线 & 微分线性近似
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            拖动 <MathFormula tex="\Delta x \to 0" />，亲眼看割线变成切线、真实增量 <MathFormula tex="\Delta y" /> 贴合微分 <MathFormula tex="\mathrm{d}y" />
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 sm:p-4">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>切点位置 <MathFormula tex="x_0" /></span>
            <span className="font-mono font-bold text-[#1E3A8A]">{x0.toFixed(2)}</span>
          </div>
          <input type="range" min={0.3} max={1.7} step={0.05} value={x0} onChange={(e) => setX0(parseFloat(e.target.value))} className="math-slider w-full" />
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>自变量增量 <MathFormula tex="\Delta x" /></span>
            <span className="font-mono font-bold text-rose-600">{dx.toFixed(2)}</span>
          </div>
          <input type="range" min={0.05} max={1.0} step={0.01} value={dx} onChange={(e) => setDx(parseFloat(e.target.value))} className="math-slider w-full" />
        </div>
        <div className="bg-white rounded-xl border border-slate-200 px-3 py-2 text-xs space-y-1">
          <div className="flex justify-between">
            <span className="text-rose-600 font-medium">割线斜率 <MathFormula tex="\frac{\Delta y}{\Delta x}" /></span>
            <span className="font-mono font-bold">{secantSlope.toFixed(3)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-emerald-700 font-medium">切线导数 <MathFormula tex="f'(x_0)" /></span>
            <span className="font-mono font-bold text-emerald-700">{tangentSlope.toFixed(3)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">误差 <MathFormula tex="|\Delta y - \mathrm{d}y|" /></span>
            <span className="font-mono">{Math.abs(dyActual - dyDiff).toFixed(4)}</span>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-2.5 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[300px]">
          {[1, 2, 3, 4].map((v) => (
            <line key={v} x1={padL} y1={my(v)} x2={W - padR} y2={my(v)} stroke="#F1F5F9" />
          ))}
          <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#94A3B8" />
          <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#94A3B8" />

          {/* 切线（绿） */}
          <line
            x1={mx(Math.max(0, x0 - 0.7))}
            y1={my(y0 + tangentSlope * (Math.max(0, x0 - 0.7) - x0))}
            x2={mx(Math.min(2.75, x0 + dx + 0.3))}
            y2={my(y0 + tangentSlope * (Math.min(2.75, x0 + dx + 0.3) - x0))}
            stroke="#059669"
            strokeWidth={2.2}
            strokeDasharray="6 4"
          />

          {/* 割线（红） */}
          <line
            x1={mx(Math.max(0, x0 - 0.3))}
            y1={my(y0 + secantSlope * (Math.max(0, x0 - 0.3) - x0))}
            x2={mx(Math.min(2.75, x0 + dx + 0.2))}
            y2={my(y0 + secantSlope * (Math.min(2.75, x0 + dx + 0.2) - x0))}
            stroke="#E11D48"
            strokeWidth={2}
          />

          {/* 曲线 */}
          <path d={curvePath} fill="none" stroke="#1E3A8A" strokeWidth={3} />

          {/* Δx, dy, Δy 直角边标注 */}
          <line x1={mx(x0)} y1={my(y0)} x2={mx(x0 + dx)} y2={my(y0)} stroke="#64748B" strokeDasharray="3 3" />
          <line x1={mx(x0 + dx)} y1={my(y0)} x2={mx(x0 + dx)} y2={my(y0 + dyDiff)} stroke="#059669" strokeWidth={3.5} />
          <line x1={mx(x0 + dx)} y1={my(y0 + dyDiff)} x2={mx(x0 + dx)} y2={my(y1)} stroke="#D97706" strokeWidth={3.5} />

          <circle cx={mx(x0)} cy={my(y0)} r={5.5} fill="#1E3A8A" stroke="#FFF" strokeWidth={1.8} />
          <circle cx={mx(x0 + dx)} cy={my(y1)} r={5.5} fill="#E11D48" stroke="#FFF" strokeWidth={1.8} />
          <circle cx={mx(x0 + dx)} cy={my(y0 + dyDiff)} r={4.5} fill="#059669" />

          <text x={mx(x0 + dx) + 8} y={my(y0 + dyDiff * 0.5) + 4} className="text-[11px] fill-emerald-700 font-bold">
            dy = {dyDiff.toFixed(2)}
          </text>
          <text x={mx(x0 + dx) + 8} y={my((y1 + y0 + dyDiff) * 0.5) + 3} className="text-[10px] fill-amber-700 font-semibold">
            o(Δx)
          </text>
        </svg>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 bg-blue-50/60 border border-blue-100 rounded-xl px-4 py-2.5">
        <MathText text="**几何灵魂**：函数可微 $\iff$ 局部可用切线线性替代曲线！绿段为微分 $\mathrm{d}y = f'(x_0)\Delta x$，橙段为高阶误差 $\Delta y - \mathrm{d}y = o(\Delta x)$，把 $\Delta x$ 拖小到 $0.1$ 时橙段几乎消失。" />
      </p>
    </div>
  )
}

// ==================== 第 3 章：拉格朗日中值定理 & 泰勒多阶逼近 ====================
const Ch3MvtTaylorLab: React.FC = () => {
  const [mode, setMode] = useState<'mvt' | 'taylor'>('taylor')
  const [order, setOrder] = useState<number>(3) // 1, 3, 5, 7
  const [bVal, setBVal] = useState<number>(2.4)

  const W = 620
  const H = 290
  const padL = 48
  const padR = 24
  const padT = 22
  const padB = 34

  // 泰勒逼近 sin(x) 在 [-4.5, 4.5]
  const taylorSin = (x: number, n: number) => {
    let sum = 0
    let term = x
    for (let k = 0; 2 * k + 1 <= n; k++) {
      if (k > 0) term = (-term * x * x) / (2 * k * (2 * k + 1))
      sum += term
    }
    return sum
  }

  const tmx = (x: number) => padL + ((x + 4.5) / 9) * (W - padL - padR)
  const tmy = (y: number) => H - padB - ((y + 2.2) / 4.4) * (H - padT - padB)

  const { sinPath, polyPath } = useMemo(() => {
    const sp: string[] = []
    const pp: string[] = []
    for (let i = 0; i <= 160; i++) {
      const x = -4.5 + (i / 160) * 9
      const sy = Math.sin(x)
      const py = taylorSin(x, order)
      sp.push(`${i === 0 ? 'M' : 'L'} ${tmx(x).toFixed(1)} ${tmy(sy).toFixed(1)}`)
      if (Math.abs(py) <= 2.6) {
        pp.push(`${pp.length === 0 ? 'M' : 'L'} ${tmx(x).toFixed(1)} ${tmy(py).toFixed(1)}`)
      }
    }
    return { sinPath: sp.join(' '), polyPath: pp.join(' ') }
  }, [order])

  // 拉格朗日中值定理：f(x) = -0.35(x-1.4)^2 + 2.1 在 [0.2, bVal]
  const aVal = 0.2
  const mf = (x: number) => -0.35 * (x - 1.4) * (x - 1.4) + 2.1
  const mSlope = (mf(bVal) - mf(aVal)) / (bVal - aVal)
  // 二次函数中值点严格等于中点 (a+b)/2
  const xi = (aVal + bVal) / 2
  const mmx = (x: number) => padL + (x / 3.0) * (W - padL - padR)
  const mmy = (y: number) => H - padB - ((y - 0.5) / 2.0) * (H - padT - padB)
  const mvtPath = useMemo(() => {
    const pts: string[] = []
    for (let i = 0; i <= 100; i++) {
      const x = (i / 100) * 2.9
      pts.push(`${i === 0 ? 'M' : 'L'} ${mmx(x).toFixed(1)} ${mmy(mf(x)).toFixed(1)}`)
    }
    return pts.join(' ')
  }, [])

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl bg-slate-100 p-1">
          <button
            onClick={() => setMode('taylor')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition ${
              mode === 'taylor' ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-slate-600'
            }`}
          >
            泰勒展开多阶逼近 <MathFormula tex="\sin x" />
          </button>
          <button
            onClick={() => setMode('mvt')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition ${
              mode === 'mvt' ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-slate-600'
            }`}
          >
            拉格朗日中值定理寻点 <MathFormula tex="\xi" />
          </button>
        </div>
      </div>

      {mode === 'taylor' ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold text-slate-600">选择展开阶数：</span>
              {[1, 3, 5, 7, 9].map((k) => (
                <button
                  key={k}
                  onClick={() => setOrder(k)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold border transition ${
                    order === k
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  {k} 阶
                </button>
              ))}
            </div>
            <div className="text-xs text-[#1E3A8A] overflow-x-auto">
              <MathFormula
                tex={
                  order === 1
                    ? 'P_1(x) = x'
                    : order === 3
                      ? 'P_3(x) = x - \\frac{x^3}{3!}'
                      : order === 5
                        ? 'P_5(x) = x - \\frac{x^3}{3!} + \\frac{x^5}{5!}'
                        : order === 7
                          ? 'P_7(x) = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\frac{x^7}{7!}'
                          : 'P_9(x) = \\sum_{k=0}^{4} (-1)^k \\frac{x^{2k+1}}{(2k+1)!}'
                }
              />
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-2.5 overflow-x-auto">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[295px]">
              <line x1={padL} y1={tmy(0)} x2={W - padR} y2={tmy(0)} stroke="#CBD5E1" />
              <line x1={tmx(0)} y1={padT} x2={tmx(0)} y2={H - padB} stroke="#CBD5E1" />
              <path d={sinPath} fill="none" stroke="#1E3A8A" strokeWidth={3} />
              <path d={polyPath} fill="none" stroke="#E11D48" strokeWidth={2.5} strokeDasharray="6 4" />
              <text x={W - padR - 4} y={padT + 14} textAnchor="end" className="text-[11px] fill-[#1E3A8A] font-semibold">
                蓝实线：y = sin x
              </text>
              <text x={W - padR - 4} y={padT + 30} textAnchor="end" className="text-[11px] fill-rose-600 font-semibold">
                红虚线：{order} 阶麦克劳林多项式
              </text>
            </svg>
          </div>
        </>
      ) : (
        <>
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-slate-700">
              <span>拖动右端点 <MathFormula tex="b" />，观察切线与割线始终保持平行</span>
              <span className="font-mono font-bold text-emerald-700">
                <MathFormula tex={`\\xi = ${xi.toFixed(2)},\\; f'(\\xi) = ${mSlope.toFixed(2)}`} />
              </span>
            </div>
            <input type="range" min={1.0} max={2.75} step={0.05} value={bVal} onChange={(e) => setBVal(parseFloat(e.target.value))} className="math-slider w-full" />
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-2.5 overflow-x-auto">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[295px]">
              <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#94A3B8" />
              <path d={mvtPath} fill="none" stroke="#1E3A8A" strokeWidth={3} />
              {/* 弦 AB */}
              <line x1={mmx(aVal)} y1={mmy(mf(aVal))} x2={mmx(bVal)} y2={mmy(mf(bVal))} stroke="#D97706" strokeWidth={2.2} strokeDasharray="5 3" />
              {/* 平行切线 */}
              <line
                x1={mmx(xi - 0.7)}
                y1={mmy(mf(xi) - 0.7 * mSlope)}
                x2={mmx(xi + 0.7)}
                y2={mmy(mf(xi) + 0.7 * mSlope)}
                stroke="#059669"
                strokeWidth={2.6}
              />
              <circle cx={mmx(aVal)} cy={mmy(mf(aVal))} r={5} fill="#D97706" />
              <circle cx={mmx(bVal)} cy={mmy(mf(bVal))} r={5} fill="#D97706" />
              <circle cx={mmx(xi)} cy={mmy(mf(xi))} r={6} fill="#059669" stroke="#FFF" strokeWidth={1.8} />
              <text x={mmx(xi)} y={mmy(mf(xi)) - 12} textAnchor="middle" className="text-[11px] fill-emerald-700 font-bold">
                中值点 ξ = {xi.toFixed(2)}
              </text>
            </svg>
          </div>
        </>
      )}
    </div>
  )
}

// ==================== 第 4 章：不定积分（原函数族 C 与切线斜率场） ====================
const Ch4AntiderivativeLab: React.FC = () => {
  const [cVal, setCVal] = useState<number>(0.4)
  const [probeX, setProbeX] = useState<number>(0.8)

  const W = 620
  const H = 285
  const padL = 48
  const padR = 24
  const padT = 22
  const padB = 34
  const mx = (x: number) => padL + ((x + 2.2) / 4.4) * (W - padL - padR)
  const my = (y: number) => H - padB - ((y + 2.5) / 5.5) * (H - padT - padB)

  const F = (x: number, C: number) => (x * x * x) / 3 - x + C
  const f = (x: number) => x * x - 1
  const slope = f(probeX)

  const buildCurve = (C: number) => {
    const pts: string[] = []
    for (let i = 0; i <= 100; i++) {
      const x = -2.1 + (i / 100) * 4.2
      const y = F(x, C)
      if (y >= -2.7 && y <= 3.2) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${mx(x).toFixed(1)} ${my(y).toFixed(1)}`)
      }
    }
    return pts.join(' ')
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1E3A8A]">
          第 4 章交互实验 · 积分常数 C 的几何意义
        </span>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
          原函数族 <MathFormula tex="\int (x^2 - 1)\,\mathrm{d}x = \frac{1}{3}x^3 - x + C" /> 的垂直平移与等斜率现象
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>拖动积分常数 <MathFormula tex="C" />（垂直平移）</span>
            <span className="font-mono font-bold text-[#1E3A8A]">C = {cVal.toFixed(2)}</span>
          </div>
          <input type="range" min={-1.5} max={1.5} step={0.1} value={cVal} onChange={(e) => setCVal(parseFloat(e.target.value))} className="math-slider w-full" />
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>切线检测点 <MathFormula tex="x_0" />（所有曲线斜率恒等于 <MathFormula tex={`f(x_0) = ${slope.toFixed(2)}`} />）</span>
            <span className="font-mono font-bold text-emerald-700">x₀ = {probeX.toFixed(2)}</span>
          </div>
          <input type="range" min={-1.6} max={1.6} step={0.1} value={probeX} onChange={(e) => setProbeX(parseFloat(e.target.value))} className="math-slider w-full" />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-2.5 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[290px]">
          <line x1={padL} y1={my(0)} x2={W - padR} y2={my(0)} stroke="#CBD5E1" />
          <line x1={mx(0)} y1={padT} x2={mx(0)} y2={H - padB} stroke="#CBD5E1" />
          <line x1={mx(probeX)} y1={padT} x2={mx(probeX)} y2={H - padB} stroke="#94A3B8" strokeDasharray="4 4" />

          {[-1.2, -0.4, 0.4, 1.2].map((c) => (
            <g key={c}>
              <path d={buildCurve(c)} fill="none" stroke="#CBD5E1" strokeWidth={1.8} />
              <line
                x1={mx(probeX - 0.35)}
                y1={my(F(probeX, c) - 0.35 * slope)}
                x2={mx(probeX + 0.35)}
                y2={my(F(probeX, c) + 0.35 * slope)}
                stroke="#10B981"
                strokeWidth={2}
              />
            </g>
          ))}

          {/* 当前高亮原函数 */}
          <path d={buildCurve(cVal)} fill="none" stroke="#1E3A8A" strokeWidth={3.2} />
          <line
            x1={mx(probeX - 0.45)}
            y1={my(F(probeX, cVal) - 0.45 * slope)}
            x2={mx(probeX + 0.45)}
            y2={my(F(probeX, cVal) + 0.45 * slope)}
            stroke="#E11D48"
            strokeWidth={2.8}
          />
          <circle cx={mx(probeX)} cy={my(F(probeX, cVal))} r={5.5} fill="#E11D48" stroke="#FFF" strokeWidth={1.6} />
        </svg>
      </div>
    </div>
  )
}

// ==================== 第 5 章：定积分（黎曼矩形和逼近曲边梯形面积） ====================
const Ch5RiemannLab: React.FC = () => {
  const [n, setN] = useState<number>(8)
  const [method, setMethod] = useState<'left' | 'mid' | 'right'>('mid')

  // f(x) = 0.25x^2 + 0.5 在 [0, 3] 上，精确积分 = [x^3/12 + 0.5x]_0^3 = 2.25 + 1.5 = 3.75
  const f = (x: number) => 0.25 * x * x + 0.5
  const exact = 3.75

  const { rects, approx } = useMemo(() => {
    const dx = 3 / n
    let sum = 0
    const list: { x: number; w: number; h: number }[] = []
    for (let i = 0; i < n; i++) {
      const sampleX = method === 'left' ? i * dx : method === 'right' ? (i + 1) * dx : (i + 0.5) * dx
      const h = f(sampleX)
      sum += h * dx
      list.push({ x: i * dx, w: dx, h })
    }
    return { rects: list, approx: sum }
  }, [n, method])

  const W = 620
  const H = 285
  const padL = 48
  const padR = 24
  const padT = 22
  const padB = 34
  const mx = (x: number) => padL + (x / 3.2) * (W - padL - padR)
  const my = (y: number) => H - padB - (y / 3.1) * (H - padT - padB)

  const curvePath = useMemo(() => {
    const pts: string[] = []
    for (let i = 0; i <= 100; i++) {
      const x = (i / 100) * 3
      pts.push(`${i === 0 ? 'M' : 'L'} ${mx(x).toFixed(1)} ${my(f(x)).toFixed(1)}`)
    }
    return pts.join(' ')
  }, [])

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1E3A8A]">
            第 5 章交互实验 · 黎曼和极限 = 精确面积
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            计算 <MathFormula tex="\int_0^3 \left(\frac{1}{4}x^2 + \frac{1}{2}\right)\mathrm{d}x = \frac{15}{4} = 3.75" />
          </h3>
        </div>
        <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs">
          {([['left', '左矩形'], ['mid', '中点矩形'], ['right', '右矩形']] as const).map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => setMethod(k)}
              className={`px-2.5 py-1 rounded-lg font-semibold ${
                method === k ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-slate-600'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
        <div className="md:col-span-2 space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>增加矩形分割份数 <MathFormula tex="n" />（化曲为直、以直代曲）</span>
            <span className="font-mono font-bold text-[#1E3A8A]">n = {n} 份</span>
          </div>
          <input type="range" min={2} max={50} step={1} value={n} onChange={(e) => setN(parseInt(e.target.value, 10))} className="math-slider w-full" />
        </div>
        <div className="bg-white rounded-xl border border-slate-200 px-3 py-2 text-xs space-y-1">
          <div className="flex justify-between">
            <span className="text-slate-600">黎曼近似和：</span>
            <span className="font-mono font-bold text-[#1E3A8A]">{approx.toFixed(4)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-emerald-700">精确面积：</span>
            <span className="font-mono font-bold text-emerald-700">{exact.toFixed(4)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-rose-600">绝对误差：</span>
            <span className="font-mono">{Math.abs(approx - exact).toFixed(4)}</span>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-2.5 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[290px]">
          <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#94A3B8" />
          <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#94A3B8" />
          {rects.map((r, i) => (
            <rect
              key={i}
              x={mx(r.x)}
              y={my(r.h)}
              width={Math.max(1, mx(r.x + r.w) - mx(r.x))}
              height={Math.max(1, my(0) - my(r.h))}
              fill="rgba(37, 99, 235, 0.2)"
              stroke="#2563EB"
              strokeWidth={n > 30 ? 0.6 : 1.1}
            />
          ))}
          <path d={curvePath} fill="none" stroke="#1E3A8A" strokeWidth={3} />
        </svg>
      </div>
    </div>
  )
}

// ==================== 第 6 章：反常积分（p-积分敛散临界实验室） ====================
const Ch6ImproperLab: React.FC = () => {
  const [p, setP] = useState<number>(1.5)
  const converges = p > 1
  const areaVal = converges ? 1 / (p - 1) : Infinity

  const W = 620
  const H = 280
  const padL = 48
  const padR = 24
  const padT = 22
  const padB = 34
  const mx = (x: number) => padL + ((x - 1) / 9) * (W - padL - padR)
  const my = (y: number) => H - padB - (y / 1.15) * (H - padT - padB)

  const { curvePath, fillPath } = useMemo(() => {
    const pts: string[] = []
    for (let i = 0; i <= 120; i++) {
      const x = 1 + (i / 120) * 9
      const y = Math.pow(x, -p)
      pts.push(`${i === 0 ? 'M' : 'L'} ${mx(x).toFixed(1)} ${my(y).toFixed(1)}`)
    }
    const line = pts.join(' ')
    const fill = `${line} L ${mx(10).toFixed(1)} ${my(0).toFixed(1)} L ${mx(1).toFixed(1)} ${my(0).toFixed(1)} Z`
    return { curvePath: line, fillPath: fill }
  }, [p])

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1E3A8A]">
          第 6 章交互实验 · 无穷限 p-积分敛散临界线
        </span>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
          观察 <MathFormula tex="\int_1^{+\infty} \frac{1}{x^p}\,\mathrm{d}x" />：为什么 <MathFormula tex="p = 1" /> 是收敛与发散的生死分界？
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
        <div className="md:col-span-2 space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>调节衰减指数 <MathFormula tex="p" />（跨过 <MathFormula tex="p = 1" /> 看尾巴收紧速度）</span>
            <span className="font-mono font-bold text-[#1E3A8A]">p = {p.toFixed(2)}</span>
          </div>
          <input type="range" min={0.4} max={2.6} step={0.05} value={p} onChange={(e) => setP(parseFloat(e.target.value))} className="math-slider w-full" />
        </div>
        <div className={`rounded-xl border px-3 py-2 text-xs flex flex-col justify-center ${converges ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
          <div className="font-bold text-sm">
            {converges ? '收敛（面积有限）' : '发散（面积趋于 +∞）'}
          </div>
          <div className="mt-0.5">
            {converges ? (
              <MathFormula tex={`\\frac{1}{p - 1} = ${areaVal.toFixed(3)}`} />
            ) : (
              <MathFormula tex="p \le 1 \implies +\infty" />
            )}
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-2.5 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[285px]">
          <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#94A3B8" />
          <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#94A3B8" />
          {/* 临界参考线 1/x */}
          <path
            d={Array.from({ length: 80 }, (_, i) => {
              const x = 1 + (i / 79) * 9
              return `${i === 0 ? 'M' : 'L'} ${mx(x).toFixed(1)} ${my(1 / x).toFixed(1)}`
            }).join(' ')}
            fill="none"
            stroke="#94A3B8"
            strokeDasharray="5 4"
            strokeWidth={1.6}
          />
          <path d={fillPath} fill={converges ? 'rgba(5, 150, 105, 0.2)' : 'rgba(225, 29, 72, 0.16)'} />
          <path d={curvePath} fill="none" stroke={converges ? '#059669' : '#E11D48'} strokeWidth={3} />
          <text x={W - padR - 6} y={my(0.1) - 10} textAnchor="end" className="text-[11px] fill-slate-500">
            灰虚线：临界发散线 y = 1/x (p = 1)
          </text>
        </svg>
      </div>
    </div>
  )
}

// ==================== 第 7 章：微分方程（特征根与阻尼解曲线实验室） ====================
const Ch7DiffEqLab: React.FC = () => {
  const [zeta, setZeta] = useState<number>(0.35) // y'' + 2*zeta*y' + y = 0, y(0)=1, y'(0)=0

  const regime =
    Math.abs(zeta - 1) < 0.04
      ? '重实根（临界阻尼）'
      : zeta < 1
        ? '共轭复根（欠阻尼衰减振荡）'
        : '两不等实根（过阻尼单调衰减）'

  const yFn = (t: number) => {
    if (Math.abs(zeta - 1) < 0.04) {
      return (1 + t) * Math.exp(-t)
    }
    if (zeta < 1) {
      const w = Math.sqrt(1 - zeta * zeta)
      return Math.exp(-zeta * t) * (Math.cos(w * t) + (zeta / w) * Math.sin(w * t))
    }
    const s = Math.sqrt(zeta * zeta - 1)
    const r1 = -zeta + s
    const r2 = -zeta - s
    return (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1)
  }

  const W = 620
  const H = 285
  const padL = 48
  const padR = 24
  const padT = 22
  const padB = 34
  const mx = (t: number) => padL + (t / 12) * (W - padL - padR)
  const my = (y: number) => H - padB - ((y + 0.8) / 2.0) * (H - padT - padB)

  const path = useMemo(() => {
    const pts: string[] = []
    for (let i = 0; i <= 180; i++) {
      const t = (i / 180) * 12
      pts.push(`${i === 0 ? 'M' : 'L'} ${mx(t).toFixed(1)} ${my(yFn(t)).toFixed(1)}`)
    }
    return pts.join(' ')
  }, [zeta])

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1E3A8A]">
          第 7 章交互实验 · 二阶常系数线性微分方程特征根与解形态
        </span>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
          调节阻尼系数 <MathFormula tex="\zeta" />（方程 <MathFormula tex="y'' + 2\zeta y' + y = 0" />），直击三大通解结构
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
        <div className="md:col-span-2 space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>拖动阻尼系数 <MathFormula tex="\zeta" />（判别式 <MathFormula tex="\Delta = 4(\zeta^2 - 1)" />）</span>
            <span className="font-mono font-bold text-[#1E3A8A]">ζ = {zeta.toFixed(2)}</span>
          </div>
          <input type="range" min={0.05} max={2.0} step={0.05} value={zeta} onChange={(e) => setZeta(parseFloat(e.target.value))} className="math-slider w-full" />
        </div>
        <div className="bg-white rounded-xl border border-slate-200 px-3 py-2 text-xs flex flex-col justify-center">
          <div className="font-bold text-[#1E3A8A]">{regime}</div>
          <div className="text-slate-500 mt-0.5">
            {zeta < 0.96
              ? '含 e^(αx)(C₁cos βx + C₂sin βx)'
              : Math.abs(zeta - 1) <= 0.04
                ? '含 (C₁ + C₂x)e^(rx)'
                : '含 C₁e^(r₁x) + C₂e^(r₂x)'}
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-2.5 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[290px]">
          <line x1={padL} y1={my(0)} x2={W - padR} y2={my(0)} stroke="#CBD5E1" strokeDasharray="4 4" />
          <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#94A3B8" />
          <path d={path} fill="none" stroke="#1E3A8A" strokeWidth={3} />
          <circle cx={mx(0)} cy={my(1)} r={5} fill="#E11D48" stroke="#FFF" strokeWidth={1.5} />
        </svg>
      </div>
    </div>
  )
}

export const CalculusVisualLabs: React.FC<{ chapterId: number }> = ({ chapterId }) => {
  switch (chapterId) {
    case 1:
      return <Chapter1VisualLabs />
    case 2:
      return <Ch2DerivativeLab />
    case 3:
      return <Ch3MvtTaylorLab />
    case 4:
      return <Ch4AntiderivativeLab />
    case 5:
      return <Ch5RiemannLab />
    case 6:
      return <Ch6ImproperLab />
    case 7:
      return <Ch7DiffEqLab />
    default:
      return <Chapter1VisualLabs />
  }
}
