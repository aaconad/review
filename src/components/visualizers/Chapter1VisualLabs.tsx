import React, { useMemo, useState } from 'react'
import { MathFormula, MathText } from '../MathText'

type LabKey = 'epsilon' | 'squeeze' | 'equiv' | 'discontinuity'

interface LabTab {
  key: LabKey
  title: string
  subtitle: string
  section: string
}

const LAB_TABS: LabTab[] = [
  {
    key: 'epsilon',
    title: 'ε-N / ε-δ 极限通道',
    subtitle: '把抽象极限定义变成看得见的走廊',
    section: '1.2 & 1.3',
  },
  {
    key: 'squeeze',
    title: '夹逼准则 & 重要极限',
    subtitle: '左右护法夹出第一、第二重要极限',
    section: '1.5',
  },
  {
    key: 'equiv',
    title: '等价无穷小显微镜',
    subtitle: '不断放大 x = 0，见证曲线完全贴合',
    section: '1.6',
  },
  {
    key: 'discontinuity',
    title: '间断点与零点实验室',
    subtitle: '四类间断点标本 + 零点定理实时拖动',
    section: '1.7 & 1.8',
  },
]

// ==================== 1. ε-N & ε-δ 可视化 ====================
const EpsilonLab: React.FC = () => {
  const [mode, setMode] = useState<'seq' | 'func'>('seq')
  const [eps, setEps] = useState<number>(0.22)
  const [seqType, setSeqType] = useState<'harmonic' | 'osc'>('osc')

  // 数列模式计算
  const N = useMemo(() => {
    if (seqType === 'harmonic') return Math.ceil(1 / eps)
    return Math.ceil(1.6 / eps)
  }, [eps, seqType])

  const seqPoints = useMemo(() => {
    const pts: { n: number; y: number; inside: boolean }[] = []
    for (let n = 1; n <= 36; n++) {
      const y =
        seqType === 'harmonic'
          ? 1 + 1 / n
          : 1 + (Math.pow(-1, n) * 1.6) / n
      pts.push({ n, y, inside: Math.abs(y - 1) < eps })
    }
    return pts
  }, [eps, seqType])

  // 函数 ε-δ 模式：f(x) = 0.45 x^2 + 0.4 在 x0 = 1 处，L = 0.85
  // 局部斜率约 0.9，取最大有效 delta
  const x0 = 1.2
  const f = (x: number) => 0.4 * x * x + 0.35
  const L = f(x0) // 0.926
  const delta = useMemo(() => {
    // 解 |0.4 x^2 + 0.35 - L| < eps，右端更快超界：0.4(x0+d)^2 + 0.35 = L + eps
    const rightX = Math.sqrt((L + eps - 0.35) / 0.4)
    const leftVal = Math.max(0, (L - eps - 0.35) / 0.4)
    const leftX = Math.sqrt(leftVal)
    return Math.min(rightX - x0, x0 - leftX)
  }, [eps, L])

  // SVG 坐标映射
  const W = 640
  const H = 310
  const padL = 52
  const padR = 24
  const padT = 24
  const padB = 38

  const mapSeqX = (n: number) => padL + ((n - 1) / 35) * (W - padL - padR)
  const mapSeqY = (y: number) => {
    const minY = -0.7
    const maxY = 2.7
    return H - padB - ((y - minY) / (maxY - minY)) * (H - padT - padB)
  }

  const mapFuncX = (x: number) => padL + (x / 2.4) * (W - padL - padR)
  const mapFuncY = (y: number) => {
    const minY = 0
    const maxY = 2.5
    return H - padB - ((y - minY) / (maxY - minY)) * (H - padT - padB)
  }

  const funcPath = useMemo(() => {
    const parts: string[] = []
    for (let i = 0; i <= 120; i++) {
      const x = (i / 120) * 2.35
      const y = f(x)
      const px = mapFuncX(x)
      const py = mapFuncY(y)
      parts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`)
    }
    return parts.join(' ')
  }, [])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-100 p-1">
          <button
            onClick={() => setMode('seq')}
            className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition ${
              mode === 'seq'
                ? 'bg-white text-[#1E3A8A] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            数列极限（<MathFormula tex="\varepsilon - N" />）
          </button>
          <button
            onClick={() => setMode('func')}
            className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition ${
              mode === 'func'
                ? 'bg-white text-[#1E3A8A] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            函数极限（<MathFormula tex="\varepsilon - \delta" />）
          </button>
        </div>

        {mode === 'seq' && (
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => setSeqType('osc')}
              className={`px-3 py-1.5 rounded-lg border transition ${
                seqType === 'osc'
                  ? 'border-[#1E3A8A] bg-[#1E3A8A]/5 text-[#1E3A8A] font-medium'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              交错收敛：<MathFormula tex="x_n = 1 + \frac{1.6(-1)^n}{n}" />
            </button>
            <button
              onClick={() => setSeqType('harmonic')}
              className={`px-3 py-1.5 rounded-lg border transition ${
                seqType === 'harmonic'
                  ? 'border-[#1E3A8A] bg-[#1E3A8A]/5 text-[#1E3A8A] font-medium'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              单调收敛：<MathFormula tex="x_n = 1 + \frac{1}{n}" />
            </button>
          </div>
        )}
      </div>

      {/* 交互滑块与实时读数 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 border border-slate-200/80 rounded-xl p-4">
        <div className="md:col-span-2 flex flex-col justify-center gap-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-700">
              调节允许误差带宽 <MathFormula tex="\varepsilon" />（拖动试着把走廊压窄！）
            </span>
            <span className="font-mono font-semibold text-[#1E3A8A] bg-blue-50 px-2.5 py-0.5 rounded-md">
              <MathFormula tex={`\\varepsilon = ${eps.toFixed(2)}`} />
            </span>
          </div>
          <input
            type="range"
            min={0.08}
            max={0.75}
            step={0.01}
            value={eps}
            onChange={(e) => setEps(parseFloat(e.target.value))}
            className="math-slider w-full"
          />
        </div>
        <div className="bg-white rounded-lg border border-slate-200 px-3.5 py-2.5 flex flex-col justify-center">
          {mode === 'seq' ? (
            <>
              <div className="text-xs text-slate-500">自动解得临界下标</div>
              <div className="text-lg font-bold text-emerald-700 mt-0.5">
                <MathFormula tex={`N = ${N}`} />
              </div>
              <div className="text-xs text-slate-600">
                凡 <MathFormula tex={`n > ${N}`} /> 的点全落在走廊内
              </div>
            </>
          ) : (
            <>
              <div className="text-xs text-slate-500">自动解得去心邻域半径</div>
              <div className="text-lg font-bold text-emerald-700 mt-0.5">
                <MathFormula tex={`\\delta \\approx ${delta.toFixed(3)}`} />
              </div>
              <div className="text-xs text-slate-600">
                <MathFormula tex="0 < |x - x_0| < \delta \Rightarrow |f(x)-L| < \varepsilon" />
              </div>
            </>
          )}
        </div>
      </div>

      {/* SVG 坐标系 */}
      <div className="bg-white border border-slate-200 rounded-2xl p-3 overflow-x-auto">
        {mode === 'seq' ? (
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[320px]">
            {/* 网格与坐标轴 */}
            {[0, 0.5, 1, 1.5, 2].map((v) => (
              <g key={v}>
                <line
                  x1={padL}
                  y1={mapSeqY(v)}
                  x2={W - padR}
                  y2={mapSeqY(v)}
                  stroke={v === 1 ? '#1E3A8A' : '#E2E8F0'}
                  strokeWidth={v === 1 ? 1.5 : 1}
                  strokeDasharray={v === 1 ? '6 4' : undefined}
                />
                <text
                  x={padL - 10}
                  y={mapSeqY(v) + 4}
                  textAnchor="end"
                  className="text-[11px] fill-slate-500 font-mono"
                >
                  {v.toFixed(1)}
                </text>
              </g>
            ))}

            {/* ε 走廊带 */}
            <rect
              x={padL}
              y={mapSeqY(1 + eps)}
              width={W - padL - padR}
              height={Math.max(2, mapSeqY(1 - eps) - mapSeqY(1 + eps))}
              fill="rgba(37, 99, 235, 0.12)"
              stroke="rgba(37, 99, 235, 0.4)"
              strokeDasharray="4 3"
            />
            <text
              x={W - padR - 4}
              y={mapSeqY(1 + eps) - 5}
              textAnchor="end"
              className="text-[11px] fill-[#1E3A8A] font-medium"
            >
              A + ε = {(1 + eps).toFixed(2)}
            </text>
            <text
              x={W - padR - 4}
              y={mapSeqY(1 - eps) + 13}
              textAnchor="end"
              className="text-[11px] fill-[#1E3A8A] font-medium"
            >
              A - ε = {(1 - eps).toFixed(2)}
            </text>

            {/* N 分界竖线 */}
            {N <= 36 && (
              <g>
                <line
                  x1={mapSeqX(N)}
                  y1={padT}
                  x2={mapSeqX(N)}
                  y2={H - padB}
                  stroke="#059669"
                  strokeWidth={2}
                  strokeDasharray="5 4"
                />
                <rect
                  x={mapSeqX(N) - 22}
                  y={padT - 2}
                  width={44}
                  height={20}
                  rx={6}
                  fill="#059669"
                />
                <text
                  x={mapSeqX(N)}
                  y={padT + 12}
                  textAnchor="middle"
                  className="text-[11px] fill-white font-semibold"
                >
                  N = {N}
                </text>
              </g>
            )}

            {/* 坐标底轴 */}
            <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#94A3B8" />
            <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#94A3B8" />
            {[1, 5, 10, 15, 20, 25, 30, 35].map((tick) => (
              <text
                key={tick}
                x={mapSeqX(tick)}
                y={H - padB + 18}
                textAnchor="middle"
                className="text-[11px] fill-slate-500 font-mono"
              >
                {tick}
              </text>
            ))}
            <text x={W - padR} y={H - 6} textAnchor="end" className="text-[11px] fill-slate-500">
              项数 n
            </text>

            {/* 数列散点 */}
            {seqPoints.map((pt) => {
              const cx = mapSeqX(pt.n)
              const cy = mapSeqY(pt.y)
              const afterN = pt.n > N
              return (
                <g key={pt.n}>
                  <line
                    x1={cx}
                    y1={mapSeqY(1)}
                    x2={cx}
                    y2={cy}
                    stroke={afterN ? 'rgba(5,150,105,0.28)' : 'rgba(225,29,72,0.2)'}
                    strokeWidth={1}
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={afterN ? 4.2 : 4.5}
                    fill={afterN ? '#059669' : '#E11D48'}
                    stroke="#FFFFFF"
                    strokeWidth={1.3}
                  />
                </g>
              )
            })}
          </svg>
        ) : (
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[320px]">
            {/* 横轴纵轴网格 */}
            {[0, 0.5, 1, 1.5, 2].map((v) => (
              <g key={v}>
                <line
                  x1={padL}
                  y1={mapFuncY(v)}
                  x2={W - padR}
                  y2={mapFuncY(v)}
                  stroke="#E2E8F0"
                />
                <text
                  x={padL - 8}
                  y={mapFuncY(v) + 4}
                  textAnchor="end"
                  className="text-[11px] fill-slate-500 font-mono"
                >
                  {v.toFixed(1)}
                </text>
              </g>
            ))}

            {/* 水平 ε 走廊 */}
            <rect
              x={padL}
              y={mapFuncY(L + eps)}
              width={W - padL - padR}
              height={Math.max(2, mapFuncY(L - eps) - mapFuncY(L + eps))}
              fill="rgba(37, 99, 235, 0.11)"
              stroke="rgba(37, 99, 235, 0.35)"
              strokeDasharray="4 3"
            />

            {/* 垂直 δ 区间 */}
            <rect
              x={mapFuncX(x0 - delta)}
              y={padT}
              width={Math.max(2, mapFuncX(x0 + delta) - mapFuncX(x0 - delta))}
              height={H - padT - padB}
              fill="rgba(5, 150, 105, 0.13)"
              stroke="rgba(5, 150, 105, 0.45)"
              strokeDasharray="4 3"
            />

            {/* 交集安全盒 */}
            <rect
              x={mapFuncX(x0 - delta)}
              y={mapFuncY(L + eps)}
              width={Math.max(2, mapFuncX(x0 + delta) - mapFuncX(x0 - delta))}
              height={Math.max(2, mapFuncY(L - eps) - mapFuncY(L + eps))}
              fill="rgba(5, 150, 105, 0.18)"
              stroke="#059669"
              strokeWidth={1.8}
            />

            {/* 曲线 y = 0.4x^2 + 0.35 */}
            <path d={funcPath} fill="none" stroke="#1E3A8A" strokeWidth={2.6} />

            {/* 中心十字虚线与去心空心点 */}
            <line
              x1={mapFuncX(x0)}
              y1={mapFuncY(L)}
              x2={mapFuncX(x0)}
              y2={H - padB}
              stroke="#64748B"
              strokeDasharray="3 3"
            />
            <line
              x1={padL}
              y1={mapFuncY(L)}
              x2={mapFuncX(x0)}
              y2={mapFuncY(L)}
              stroke="#64748B"
              strokeDasharray="3 3"
            />
            <circle
              cx={mapFuncX(x0)}
              cy={mapFuncY(L)}
              r={5.5}
              fill="#FFFFFF"
              stroke="#E11D48"
              strokeWidth={2.4}
            />

            {/* 坐标轴与标注 */}
            <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#94A3B8" />
            <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#94A3B8" />
            <text
              x={mapFuncX(x0)}
              y={H - padB + 17}
              textAnchor="middle"
              className="text-[11px] fill-rose-600 font-semibold"
            >
              x₀ = {x0}
            </text>
            <text
              x={mapFuncX(x0 + delta) + 4}
              y={padT + 14}
              className="text-[11px] fill-emerald-700 font-semibold"
            >
              δ ≈ {delta.toFixed(2)}
            </text>
            <text
              x={W - padR - 6}
              y={mapFuncY(L + eps) - 5}
              textAnchor="end"
              className="text-[11px] fill-[#1E3A8A] font-medium"
            >
              L ± ε = {L.toFixed(2)} ± {eps.toFixed(2)}
            </text>
          </svg>
        )}
      </div>

      <p className="text-sm text-slate-600 leading-relaxed bg-amber-50/70 border border-amber-200/70 rounded-xl px-4 py-3">
        <strong className="text-amber-900">直观理解：</strong>
        {mode === 'seq' ? (
          <MathText text="极限定义是一场“先挑衅、后应战”的博弈：对手任给一个再小的正数 $\varepsilon$（蓝色走廊宽度），你总能亮出一个阈值 $N$（绿色虚线），保证 $N$ 右侧所有红点都变成绿点并永不出界。" />
        ) : (
          <MathText text="注意到 $(x_0, L)$ 画成空心红圈！因为极限只在**去心邻域** $0 < |x - x_0| < \delta$ 内考察曲线是否完全锁死在绿色安全盒里，与 $f(x_0)$ 自身有没有定义毫无关系。" />
        )}
      </p>
    </div>
  )
}

// ==================== 2. 夹逼准则 & 两个重要极限可视化 ====================
const SqueezeLab: React.FC = () => {
  const [subMode, setSubMode] = useState<'sinx' | 'euler'>('sinx')
  const [xVal, setXVal] = useState<number>(0.65)
  const [nVal, setNVal] = useState<number>(12)

  const W = 640
  const H = 300
  const padL = 52
  const padR = 24
  const padT = 22
  const padB = 36

  // 第一重要极限：cos x <= sin x / x <= 1
  const mapX = (x: number) => padL + ((x + 1.45) / 2.9) * (W - padL - padR)
  const mapY = (y: number) => H - padB - ((y - 0.1) / 1.05) * (H - padT - padB)

  const { cosPath, sincPath } = useMemo(() => {
    const cPts: string[] = []
    const sPts: string[] = []
    for (let i = 0; i <= 140; i++) {
      const x = -1.42 + (i / 140) * 2.84
      const c = Math.cos(x)
      const s = Math.abs(x) < 1e-4 ? 1 : Math.sin(x) / x
      cPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(c).toFixed(1)}`)
      sPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(s).toFixed(1)}`)
    }
    return { cosPath: cPts.join(' '), sincPath: sPts.join(' ') }
  }, [])

  const curCos = Math.cos(xVal)
  const curSinc = Math.abs(xVal) < 1e-4 ? 1 : Math.sin(xVal) / xVal

  // 第二重要极限：(1 + 1/n)^n 趋近 e
  const eulerBars = useMemo(() => {
    const list: { n: number; val: number }[] = []
    for (let k = 1; k <= 30; k++) {
      list.push({ n: k, val: Math.pow(1 + 1 / k, k) })
    }
    return list
  }, [])
  const curEuler = Math.pow(1 + 1 / nVal, nVal)
  const mapEX = (k: number) => padL + ((k - 1) / 29) * (W - padL - padR)
  const mapEY = (v: number) => H - padB - ((v - 1.8) / 1.1) * (H - padT - padB)

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-xl bg-slate-100 p-1">
        <button
          onClick={() => setSubMode('sinx')}
          className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition ${
            subMode === 'sinx'
              ? 'bg-white text-[#1E3A8A] shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          第一重要极限：<MathFormula tex="\cos x \le \frac{\sin x}{x} \le 1" />
        </button>
        <button
          onClick={() => setSubMode('euler')}
          className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition ${
            subMode === 'euler'
              ? 'bg-white text-[#1E3A8A] shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          第二重要极限：<MathFormula tex="\left(1+\frac{1}{n}\right)^n \to e" />
        </button>
      </div>

      {subMode === 'sinx' ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 border border-slate-200/80 rounded-xl p-4">
            <div className="md:col-span-2 flex flex-col justify-center gap-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">
                  拖动 <MathFormula tex="x" /> 向 <MathFormula tex="0" /> 逼近，观察上下两道夹板把曲线死死压向 <MathFormula tex="1" />
                </span>
                <span className="font-mono font-semibold text-[#1E3A8A] bg-blue-50 px-2.5 py-0.5 rounded-md">
                  x = {xVal.toFixed(3)}
                </span>
              </div>
              <input
                type="range"
                min={-1.35}
                max={1.35}
                step={0.01}
                value={xVal}
                onChange={(e) => setXVal(parseFloat(e.target.value))}
                className="math-slider w-full"
              />
            </div>
            <div className="bg-white rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-amber-700 font-medium">下界 <MathFormula tex="\cos x" />：</span>
                <span className="font-mono font-semibold">{curCos.toFixed(5)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#1E3A8A] font-semibold">夹心 <MathFormula tex="\frac{\sin x}{x}" />：</span>
                <span className="font-mono font-bold text-[#1E3A8A]">{curSinc.toFixed(5)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-emerald-700 font-medium">上界 <MathFormula tex="y = 1" />：</span>
                <span className="font-mono font-semibold">1.00000</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-3 overflow-x-auto">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[310px]">
              {[0.2, 0.4, 0.6, 0.8, 1.0].map((v) => (
                <g key={v}>
                  <line x1={padL} y1={mapY(v)} x2={W - padR} y2={mapY(v)} stroke="#E2E8F0" />
                  <text x={padL - 8} y={mapY(v) + 4} textAnchor="end" className="text-[11px] fill-slate-500 font-mono">
                    {v.toFixed(1)}
                  </text>
                </g>
              ))}
              {/* y 轴 */}
              <line x1={mapX(0)} y1={padT} x2={mapX(0)} y2={H - padB} stroke="#94A3B8" strokeDasharray="3 3" />
              {/* 上夹板 y = 1 */}
              <line x1={padL} y1={mapY(1)} x2={W - padR} y2={mapY(1)} stroke="#059669" strokeWidth={2.2} strokeDasharray="6 4" />
              {/* 下夹板 y = cos x */}
              <path d={cosPath} fill="none" stroke="#D97706" strokeWidth={2.2} strokeDasharray="5 3" />
              {/* 主曲线 sin x / x */}
              <path d={sincPath} fill="none" stroke="#1E3A8A" strokeWidth={3} />
              {/* x=0 空心点 */}
              <circle cx={mapX(0)} cy={mapY(1)} r={5} fill="#FFFFFF" stroke="#1E3A8A" strokeWidth={2.2} />

              {/* 当前 x 探针竖线与三点 */}
              <line x1={mapX(xVal)} y1={mapY(1)} x2={mapX(xVal)} y2={mapY(curCos)} stroke="#E11D48" strokeWidth={2} />
              <circle cx={mapX(xVal)} cy={mapY(1)} r={4.5} fill="#059669" />
              <circle cx={mapX(xVal)} cy={mapY(curSinc)} r={5.5} fill="#1E3A8A" stroke="#FFF" strokeWidth={1.5} />
              <circle cx={mapX(xVal)} cy={mapY(curCos)} r={4.5} fill="#D97706" />

              <text x={W - padR - 6} y={mapY(1) - 6} textAnchor="end" className="text-[11px] fill-emerald-700 font-semibold">
                上界 y = 1
              </text>
              <text x={W - padR - 6} y={mapY(0.16)} textAnchor="end" className="text-[11px] fill-amber-700 font-semibold">
                下界 y = cos x
              </text>
              <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#94A3B8" />
            </svg>
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 border border-slate-200/80 rounded-xl p-4">
            <div className="md:col-span-2 flex flex-col justify-center gap-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">
                  增大复利计息次数 <MathFormula tex="n" />（单调递增且严格有上界 <MathFormula tex="3" />）
                </span>
                <span className="font-mono font-semibold text-[#1E3A8A] bg-blue-50 px-2.5 py-0.5 rounded-md">
                  n = {nVal}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                step={1}
                value={nVal}
                onChange={(e) => setNVal(parseInt(e.target.value, 10))}
                className="math-slider w-full"
              />
            </div>
            <div className="bg-white rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-600">当前项值：</span>
                <span className="font-mono font-bold text-[#1E3A8A]">{curEuler.toFixed(6)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-700">自然常数 e：</span>
                <span className="font-mono font-semibold text-emerald-700">2.718282</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">距极限差值：</span>
                <span className="font-mono text-rose-600">{(Math.E - curEuler).toFixed(6)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-3 overflow-x-auto">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[310px]">
              {[2.0, 2.2, 2.4, 2.6, 2.8].map((v) => (
                <g key={v}>
                  <line x1={padL} y1={mapEY(v)} x2={W - padR} y2={mapEY(v)} stroke="#E2E8F0" />
                  <text x={padL - 8} y={mapEY(v) + 4} textAnchor="end" className="text-[11px] fill-slate-500 font-mono">
                    {v.toFixed(1)}
                  </text>
                </g>
              ))}
              {/* e 渐近线 */}
              <line x1={padL} y1={mapEY(Math.E)} x2={W - padR} y2={mapEY(Math.E)} stroke="#059669" strokeWidth={2} strokeDasharray="6 4" />
              <text x={W - padR - 4} y={mapEY(Math.E) - 6} textAnchor="end" className="text-[11px] fill-emerald-700 font-semibold">
                极限线 y = e ≈ 2.71828
              </text>

              {/* 折线 + 散点 */}
              <path
                d={eulerBars
                  .map((b, idx) => `${idx === 0 ? 'M' : 'L'} ${mapEX(b.n).toFixed(1)} ${mapEY(b.val).toFixed(1)}`)
                  .join(' ')}
                fill="none"
                stroke="#93C5FD"
                strokeWidth={2}
              />
              {eulerBars.map((b) => {
                const active = b.n === nVal
                return (
                  <circle
                    key={b.n}
                    cx={mapEX(b.n)}
                    cy={mapEY(b.val)}
                    r={active ? 6.5 : 3.5}
                    fill={active ? '#E11D48' : '#1E3A8A'}
                    stroke="#FFFFFF"
                    strokeWidth={active ? 2 : 1}
                  />
                )
              })}
              <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#94A3B8" />
            </svg>
          </div>
        </>
      )}
    </div>
  )
}

// ==================== 3. 等价无穷小显微镜 ====================
interface EquivPair {
  id: string
  labelTex: string
  fTex: string
  gTex: string
  f: (x: number) => number
  g: (x: number) => number
}

const EQUIV_PAIRS: EquivPair[] = [
  {
    id: 'sin',
    labelTex: '\\sin x \\sim x',
    fTex: '\\sin x',
    gTex: 'x',
    f: (x) => Math.sin(x),
    g: (x) => x,
  },
  {
    id: 'cos',
    labelTex: '1 - \\cos x \\sim \\frac{1}{2}x^2',
    fTex: '1 - \\cos x',
    gTex: '\\frac{1}{2}x^2',
    f: (x) => 1 - Math.cos(x),
    g: (x) => 0.5 * x * x,
  },
  {
    id: 'ln',
    labelTex: '\\ln(1+x) \\sim x',
    fTex: '\\ln(1+x)',
    gTex: 'x',
    f: (x) => Math.log(1 + x),
    g: (x) => x,
  },
  {
    id: 'exp',
    labelTex: 'e^x - 1 \\sim x',
    fTex: 'e^x - 1',
    gTex: 'x',
    f: (x) => Math.exp(x) - 1,
    g: (x) => x,
  },
  {
    id: 'tansin',
    labelTex: '\\tan x - \\sin x \\sim \\frac{1}{2}x^3',
    fTex: '\\tan x - \\sin x',
    gTex: '\\frac{1}{2}x^3',
    f: (x) => Math.tan(x) - Math.sin(x),
    g: (x) => 0.5 * x * x * x,
  },
]

const EquivLab: React.FC = () => {
  const [pairId, setPairId] = useState<string>('cos')
  const [zoom, setZoom] = useState<number>(1) // 1x ~ 25x

  const pair = EQUIV_PAIRS.find((p) => p.id === pairId) || EQUIV_PAIRS[0]
  const rangeX = 0.85 / zoom

  const W = 640
  const H = 300
  const padL = 56
  const padR = 24
  const padT = 22
  const padB = 34

  const { fPath, gPath, ratioAtEdge, maxY } = useMemo(() => {
    let localMax = 1e-6
    const samples = 120
    const xs: number[] = []
    for (let i = 0; i <= samples; i++) {
      const x = -rangeX + (i / samples) * (2 * rangeX)
      xs.push(x)
      localMax = Math.max(localMax, Math.abs(pair.f(x)), Math.abs(pair.g(x)))
    }
    const yLim = localMax * 1.15
    const mx = (x: number) => padL + ((x + rangeX) / (2 * rangeX)) * (W - padL - padR)
    const my = (y: number) => H - padB - ((y + yLim) / (2 * yLim)) * (H - padT - padB)

    const fp = xs
      .map((x, idx) => `${idx === 0 ? 'M' : 'L'} ${mx(x).toFixed(1)} ${my(pair.f(x)).toFixed(1)}`)
      .join(' ')
    const gp = xs
      .map((x, idx) => `${idx === 0 ? 'M' : 'L'} ${mx(x).toFixed(1)} ${my(pair.g(x)).toFixed(1)}`)
      .join(' ')

    const testX = rangeX * 0.6
    const ratio = pair.f(testX) / pair.g(testX)
    return { fPath: fp, gPath: gp, ratioAtEdge: ratio, maxY: yLim }
  }, [pair, rangeX])

  const zeroY = H - padB - 0.5 * (H - padT - padB)
  const zeroX = padL + 0.5 * (W - padL - padR)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {EQUIV_PAIRS.map((item) => (
          <button
            key={item.id}
            onClick={() => setPairId(item.id)}
            className={`px-3 py-1.5 rounded-xl text-sm border transition ${
              pairId === item.id
                ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <MathFormula tex={item.labelTex} />
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 border border-slate-200/80 rounded-xl p-4">
        <div className="md:col-span-2 flex flex-col justify-center gap-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-700">
              显微镜放大倍数（向原点 <MathFormula tex="x = 0" /> 无限聚焦）
            </span>
            <span className="font-mono font-semibold text-[#1E3A8A] bg-blue-50 px-2.5 py-0.5 rounded-md">
              {zoom.toFixed(1)}× （视野 ±{rangeX.toFixed(3)}）
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={25}
            step={0.5}
            value={zoom}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            className="math-slider w-full"
          />
        </div>
        <div className="bg-white rounded-lg border border-slate-200 px-3.5 py-2.5 flex flex-col justify-center">
          <div className="text-xs text-slate-500">当前视野比值 <MathFormula tex="\frac{f(x)}{g(x)}" /></div>
          <div className="text-lg font-bold text-emerald-700 font-mono mt-0.5">
            {ratioAtEdge.toFixed(6)}
          </div>
          <div className="text-xs text-slate-500">越放大越逼近 1.000000</div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-3 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[305px]">
          {/* 十字坐标轴 */}
          <line x1={padL} y1={zeroY} x2={W - padR} y2={zeroY} stroke="#CBD5E1" strokeWidth={1.3} />
          <line x1={zeroX} y1={padT} x2={zeroX} y2={H - padB} stroke="#CBD5E1" strokeWidth={1.3} />

          {/* 原函数与等价多项式 */}
          <path d={fPath} fill="none" stroke="#1E3A8A" strokeWidth={3} />
          <path d={gPath} fill="none" stroke="#E11D48" strokeWidth={2.4} strokeDasharray="6 4" />

          {/* 图例 */}
          <g transform={`translate(${padL + 12}, ${padT + 10})`}>
            <rect width="200" height="48" rx="10" fill="rgba(255,255,255,0.92)" stroke="#E2E8F0" />
            <line x1="12" y1="16" x2="34" y2="16" stroke="#1E3A8A" strokeWidth="3" />
            <text x="42" y="20" className="text-[11px] fill-slate-700 font-medium">实线：原函数 f(x)</text>
            <line x1="12" y1="35" x2="34" y2="35" stroke="#E11D48" strokeWidth="2.4" strokeDasharray="5 3" />
            <text x="42" y="39" className="text-[11px] fill-slate-700 font-medium">虚线：等价无穷小 g(x)</text>
          </g>

          <text x={padL - 8} y={padT + 8} textAnchor="end" className="text-[10px] fill-slate-400 font-mono">
            +{maxY.toPrecision(2)}
          </text>
          <text x={padL - 8} y={H - padB} textAnchor="end" className="text-[10px] fill-slate-400 font-mono">
            -{maxY.toPrecision(2)}
          </text>
        </svg>
      </div>
    </div>
  )
}

// ==================== 4. 间断点与零点定理实验室 ====================
type DiscType = 'removable' | 'jump' | 'infinite' | 'oscillating' | 'ivt'

const DiscontinuityLab: React.FC = () => {
  const [dtype, setDtype] = useState<DiscType>('removable')
  const [ivtShift, setIvtShift] = useState<number>(0) // 零点定理整体上下平移参数

  const W = 640
  const H = 290
  const padL = 52
  const padR = 24
  const padT = 22
  const padB = 34

  const mx = (x: number, xMin = -3, xMax = 3) =>
    padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR)
  const my = (y: number, yMin = -2.2, yMax = 2.2) =>
    H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB)

  // 生成各曲线路径
  const buildPath = (fn: (x: number) => number, a: number, b: number, steps = 160, xMin = -3, xMax = 3, yMin = -2.2, yMax = 2.2) => {
    const pts: string[] = []
    for (let i = 0; i <= steps; i++) {
      const x = a + (i / steps) * (b - a)
      const y = fn(x)
      if (!Number.isFinite(y) || y < yMin - 1 || y > yMax + 1) continue
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${mx(x, xMin, xMax).toFixed(1)} ${my(y, yMin, yMax).toFixed(1)}`)
    }
    return pts.join(' ')
  }

  // 零点定理交互函数：f(x) = 0.28x^3 - 0.85x + ivtShift 在 [-2, 2] 上
  const ivtFn = (x: number) => 0.28 * x * x * x - 0.85 * x + ivtShift
  const ivtFa = ivtFn(-2)
  const ivtFb = ivtFn(2)
  const ivtRoots = useMemo(() => {
    const roots: number[] = []
    const step = 0.01
    let prevX = -2
    let prevY = ivtFn(prevX)
    for (let x = -2 + step; x <= 2.001; x += step) {
      const y = ivtFn(x)
      if (prevY * y <= 0) {
        roots.push((prevX + x) / 2)
      }
      prevX = x
      prevY = y
    }
    return roots
  }, [ivtShift])

  const tabs: { id: DiscType; label: string; badge: string }[] = [
    { id: 'removable', label: '可去间断点', badge: '第一类' },
    { id: 'jump', label: '跳跃间断点', badge: '第一类' },
    { id: 'infinite', label: '无穷间断点', badge: '第二类' },
    { id: 'oscillating', label: '振荡间断点', badge: '第二类' },
    { id: 'ivt', label: '零点定理演示', badge: '1.8节' },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setDtype(t.id)}
            className={`px-3 py-1.5 rounded-xl text-sm border transition flex items-center gap-1.5 ${
              dtype === t.id
                ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span>{t.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded ${
                dtype === t.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
              }`}
            >
              {t.badge}
            </span>
          </button>
        ))}
      </div>

      {dtype === 'ivt' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 border border-slate-200/80 rounded-xl p-4">
          <div className="md:col-span-2 flex flex-col justify-center gap-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700">
                上下平移曲线 <MathFormula tex="f(x) = 0.28x^3 - 0.85x + c" />，观察端点异号与零点个数
              </span>
              <span className="font-mono font-semibold text-[#1E3A8A] bg-blue-50 px-2.5 py-0.5 rounded-md">
                c = {ivtShift.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min={-1.2}
              max={1.2}
              step={0.04}
              value={ivtShift}
              onChange={(e) => setIvtShift(parseFloat(e.target.value))}
              className="math-slider w-full"
            />
          </div>
          <div className="bg-white rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs space-y-1">
            <div>
              <MathFormula tex={`f(-2) = ${ivtFa.toFixed(2)},\\; f(2) = ${ivtFb.toFixed(2)}`} />
            </div>
            <div className={ivtFa * ivtFb < 0 ? 'text-emerald-700 font-semibold' : 'text-amber-700 font-semibold'}>
              {ivtFa * ivtFb < 0
                ? `满足 f(-2)·f(2) < 0 → 必有零点（当前 ${ivtRoots.length} 个）`
                : '端点同号：零点定理不再强制保证存在零点'}
            </div>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-2xl p-3 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[300px]">
          {/* 坐标轴 */}
          <line x1={padL} y1={my(0)} x2={W - padR} y2={my(0)} stroke="#94A3B8" strokeWidth={1.3} />
          <line x1={mx(0)} y1={padT} x2={mx(0)} y2={H - padB} stroke="#94A3B8" strokeWidth={1.3} />

          {dtype === 'removable' && (
            <>
              <path d={buildPath((x) => (Math.abs(x) < 0.02 ? NaN : Math.sin(2 * x) / (2 * x)), -3, -0.04)} fill="none" stroke="#1E3A8A" strokeWidth={2.8} />
              <path d={buildPath((x) => Math.sin(2 * x) / (2 * x), 0.04, 3)} fill="none" stroke="#1E3A8A" strokeWidth={2.8} />
              <circle cx={mx(0)} cy={my(1)} r={5.5} fill="#FFFFFF" stroke="#E11D48" strokeWidth={2.4} />
              <circle cx={mx(0)} cy={my(0.3)} r={4.5} fill="#E11D48" />
              <text x={mx(0) + 12} y={my(1) - 6} className="text-[11px] fill-[#1E3A8A] font-semibold">
                左右极限均为 1（针孔可补）
              </text>
            </>
          )}

          {dtype === 'jump' && (
            <>
              <path d={buildPath((x) => (Math.exp(1 / x) - 1) / (Math.exp(1 / x) + 1), -3, -0.03)} fill="none" stroke="#1E3A8A" strokeWidth={2.8} />
              <path d={buildPath((x) => (Math.exp(1 / x) - 1) / (Math.exp(1 / x) + 1), 0.03, 3)} fill="none" stroke="#1E3A8A" strokeWidth={2.8} />
              <circle cx={mx(0)} cy={my(-1)} r={5.5} fill="#FFFFFF" stroke="#E11D48" strokeWidth={2.4} />
              <circle cx={mx(0)} cy={my(1)} r={5.5} fill="#FFFFFF" stroke="#E11D48" strokeWidth={2.4} />
              <line x1={mx(0)} y1={my(1)} x2={mx(0)} y2={my(-1)} stroke="#E11D48" strokeWidth={1.8} strokeDasharray="4 3" />
              <text x={mx(0) + 12} y={my(1) + 4} className="text-[11px] fill-rose-600 font-semibold">右极限 = +1</text>
              <text x={mx(0) - 82} y={my(-1) + 4} className="text-[11px] fill-rose-600 font-semibold">左极限 = -1</text>
            </>
          )}

          {dtype === 'infinite' && (
            <>
              <line x1={mx(0)} y1={padT} x2={mx(0)} y2={H - padB} stroke="#E11D48" strokeWidth={1.6} strokeDasharray="5 4" />
              <path d={buildPath((x) => 0.45 / x, -3, -0.21)} fill="none" stroke="#1E3A8A" strokeWidth={2.8} />
              <path d={buildPath((x) => 0.45 / x, 0.21, 3)} fill="none" stroke="#1E3A8A" strokeWidth={2.8} />
              <text x={mx(0) + 12} y={padT + 18} className="text-[11px] fill-rose-600 font-semibold">
                x → 0⁺ 时直冲 +∞（铅直渐近线）
              </text>
            </>
          )}

          {dtype === 'oscillating' && (
            <>
              <path d={buildPath((x) => Math.sin(3 / x), -3, -0.06, 450)} fill="none" stroke="#1E3A8A" strokeWidth={2} />
              <path d={buildPath((x) => Math.sin(3 / x), 0.06, 3, 450)} fill="none" stroke="#1E3A8A" strokeWidth={2} />
              <rect x={mx(-0.08)} y={my(1)} width={mx(0.08) - mx(-0.08)} height={my(-1) - my(1)} fill="rgba(225,29,72,0.18)" />
              <text x={mx(0.18)} y={padT + 18} className="text-[11px] fill-rose-600 font-semibold">
                越靠近 0 震荡越密，永不收敛于任何定值
              </text>
            </>
          )}

          {dtype === 'ivt' && (
            <>
              {/* 闭区间 [-2, 2] 背景 */}
              <rect
                x={mx(-2, -2.6, 2.6)}
                y={padT}
                width={mx(2, -2.6, 2.6) - mx(-2, -2.6, 2.6)}
                height={H - padT - padB}
                fill="rgba(37, 99, 235, 0.06)"
              />
              <path d={buildPath(ivtFn, -2, 2, 180, -2.6, 2.6, -2.6, 2.6)} fill="none" stroke="#1E3A8A" strokeWidth={3} />
              {/* 端点 */}
              <circle cx={mx(-2, -2.6, 2.6)} cy={my(ivtFa, -2.6, 2.6)} r={5.5} fill="#D97706" stroke="#FFF" strokeWidth={1.5} />
              <circle cx={mx(2, -2.6, 2.6)} cy={my(ivtFb, -2.6, 2.6)} r={5.5} fill="#D97706" stroke="#FFF" strokeWidth={1.5} />
              {/* 零点标记 */}
              {ivtRoots.map((r, i) => (
                <g key={i}>
                  <circle cx={mx(r, -2.6, 2.6)} cy={my(0, -2.6, 2.6)} r={6} fill="#059669" stroke="#FFF" strokeWidth={1.8} />
                  <text x={mx(r, -2.6, 2.6)} y={my(0, -2.6, 2.6) - 11} textAnchor="middle" className="text-[11px] fill-emerald-700 font-bold">
                    ξ{ivtRoots.length > 1 ? i + 1 : ''}
                  </text>
                </g>
              ))}
            </>
          )}
        </svg>
      </div>

      <div className="text-sm text-slate-700 bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3">
        {dtype === 'removable' && (
          <MathText text="标本：$f(x) = \frac{\sin 2x}{2x}\;(x \ne 0)$。左右极限存在且相等（均为 $1$），仅在 $x=0$ 处缺失或错位，只需重新定义 $f(0)=1$ 即可修复连续。" />
        )}
        {dtype === 'jump' && (
          <MathText text="标本：$f(x) = \frac{e^{\frac{1}{x}} - 1}{e^{\frac{1}{x}} + 1}$。左极限 $-1$ 与右极限 $+1$ 都存在但不相等，图像在 $x=0$ 处出现 $2$ 个单位的断层台阶。" />
        )}
        {dtype === 'infinite' && (
          <MathText text="标本：$f(x) = \frac{1}{x}$。当 $x \to 0$ 时函数值奔向无穷大，属于第二类无穷间断点（同时产生铅直渐近线 $x=0$）。" />
        )}
        {dtype === 'oscillating' && (
          <MathText text="标本：$f(x) = \sin\frac{1}{x}$。在 $0$ 的任意小邻域内无限次往返于 $[-1, 1]$，既不趋于定值也不趋于无穷，属第二类振荡间断点。" />
        )}
        {dtype === 'ivt' && (
          <MathText text="零点定理：闭区间 $[a,b]$ 上连续曲线若两端点一正一负（$f(a)\cdot f(b) < 0$），不抬笔连过去必然至少切过一次 $x$ 轴（绿点 $\xi$）。注意当 $c$ 接近 $0$ 时甚至可以穿过 $3$ 次！" />
        )}
      </div>
    </div>
  )
}

export const Chapter1VisualLabs: React.FC = () => {
  const [activeLab, setActiveLab] = useState<LabKey>('epsilon')

  return (
    <div className="space-y-5">
      {/* 实验室选择器 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {LAB_TABS.map((tab) => {
          const active = activeLab === tab.key
          return (
            <button
              key={tab.key}
              onClick={() => setActiveLab(tab.key)}
              className={`text-left rounded-2xl p-4 border transition-all ${
                active
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-md shadow-blue-900/15'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-blue-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                    active ? 'bg-white/20 text-white' : 'bg-blue-50 text-[#1E3A8A]'
                  }`}
                >
                  教材 {tab.section}
                </span>
              </div>
              <div className="font-bold text-sm">{tab.title}</div>
              <div className={`text-xs mt-1 ${active ? 'text-blue-100' : 'text-slate-500'}`}>
                {tab.subtitle}
              </div>
            </button>
          )
        })}
      </div>

      {/* 主画板卡片 */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 md:p-6">
        {activeLab === 'epsilon' && <EpsilonLab />}
        {activeLab === 'squeeze' && <SqueezeLab />}
        {activeLab === 'equiv' && <EquivLab />}
        {activeLab === 'discontinuity' && <DiscontinuityLab />}
      </div>
    </div>
  )
}
