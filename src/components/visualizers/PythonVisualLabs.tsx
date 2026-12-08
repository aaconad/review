import React, { useEffect, useMemo, useState } from 'react'
import { Pause, Play, RotateCcw, Shuffle, StepForward } from 'lucide-react'
import { MathFormula, MathText } from '../MathText'

// ==================== 第 1 章：Python 切片与深浅拷贝内存实验室 ====================
const PyCh1SliceCopyLab: React.FC = () => {
  const [mode, setMode] = useState<'slice' | 'copy'>('slice')
  const chars = 'PYTHON_DS'.split('')
  const [start, setStart] = useState<number>(0)
  const [stop, setStop] = useState<number>(6)
  const [step, setStep] = useState<number>(1)

  const [copyMode, setCopyMode] = useState<'assign' | 'shallow' | 'deep'>('shallow')
  const [mutated, setMutated] = useState(false)

  const selectedIndices = useMemo(() => {
    const res: number[] = []
    const len = chars.length
    const s = start < 0 ? Math.max(0, len + start) : Math.min(len, start)
    const e = stop < 0 ? Math.max(-1, len + stop) : Math.min(len, stop)
    if (step > 0) {
      for (let i = s; i < e; i += step) {
        if (i >= 0 && i < len) res.push(i)
      }
    } else if (step < 0) {
      const sNeg = start < 0 ? len + start : Math.min(len - 1, start)
      const eNeg = stop < 0 ? len + stop : stop
      for (let i = sNeg; i > eNeg; i += step) {
        if (i >= 0 && i < len) res.push(i)
      }
    }
    return res
  }, [start, stop, step])

  const sliceResult = selectedIndices.map((i) => chars[i]).join('')

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
            第 1 章交互实验 · 切片索引与对象引用模型
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            {mode === 'slice' ? '拖动 start / stop / step，秒懂正负下标与倒序切片' : '赋值、浅拷贝与深拷贝：修改内层列表会发生什么？'}
          </h3>
        </div>
        <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
          <button
            onClick={() => setMode('slice')}
            className={`px-3 py-1.5 rounded-lg transition ${mode === 'slice' ? 'bg-white text-amber-800 shadow-sm' : 'text-slate-600'}`}
          >
            切片步进器
          </button>
          <button
            onClick={() => setMode('copy')}
            className={`px-3 py-1.5 rounded-lg transition ${mode === 'copy' ? 'bg-white text-amber-800 shadow-sm' : 'text-slate-600'}`}
          >
            深浅拷贝内存图
          </button>
        </div>
      </div>

      {mode === 'slice' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span>start</span>
                <strong className="text-amber-800">{start}</strong>
              </div>
              <input type="range" min={-9} max={9} step={1} value={start} onChange={(e) => setStart(parseInt(e.target.value, 10))} className="math-slider w-full" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span>stop（左闭右开）</span>
                <strong className="text-amber-800">{stop}</strong>
              </div>
              <input type="range" min={-10} max={9} step={1} value={stop} onChange={(e) => setStop(parseInt(e.target.value, 10))} className="math-slider w-full" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span>step（负值反向）</span>
                <strong className="text-rose-600">{step}</strong>
              </div>
              <div className="flex gap-1.5 pt-1">
                {[-2, -1, 1, 2, 3].map((st) => (
                  <button
                    key={st}
                    onClick={() => {
                      setStep(st)
                      if (st < 0 && start <= stop) {
                        setStart(8)
                        setStop(-10)
                      } else if (st > 0 && start >= stop) {
                        setStart(0)
                        setStop(6)
                      }
                    }}
                    className={`flex-1 py-1 rounded-lg text-xs font-mono font-bold border ${
                      step === st ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 字符格子数组 */}
          <div className="overflow-x-auto pb-1">
            <div className="inline-flex gap-1.5 min-w-full justify-center">
              {chars.map((ch, idx) => {
                const order = selectedIndices.indexOf(idx)
                const picked = order !== -1
                return (
                  <div key={idx} className="flex flex-col items-center gap-1 min-w-[34px] sm:min-w-[46px]">
                    <span className="text-[10px] font-mono text-slate-400">{idx}</span>
                    <div
                      className={`w-9 h-10 sm:w-11 sm:h-11 rounded-xl border-2 flex items-center justify-center font-mono font-extrabold text-sm sm:text-base transition-all ${
                        picked
                          ? 'bg-amber-500 text-white border-amber-600 scale-105 shadow-md'
                          : 'bg-slate-50 text-slate-500 border-slate-200'
                      }`}
                    >
                      {ch}
                    </div>
                    <span className="text-[10px] font-mono text-rose-400">{idx - chars.length}</span>
                    {picked && (
                      <span className="text-[10px] font-bold px-1.5 rounded bg-emerald-100 text-emerald-800">
                        #{order + 1}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <div className="bg-[#0F172A] text-slate-100 rounded-2xl px-4 py-3 font-mono text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2">
            <span>
              <span className="text-amber-300">s</span>[{start}:{stop}:{step}]
            </span>
            <span className="text-emerald-400 font-bold">=&gt; &quot;{sliceResult}&quot;</span>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {([
                ['assign', '直接赋值 b = a'],
                ['shallow', '浅拷贝 b = a.copy()'],
                ['deep', '深拷贝 copy.deepcopy(a)'],
              ] as const).map(([k, lbl]) => (
                <button
                  key={k}
                  onClick={() => {
                    setCopyMode(k)
                    setMutated(false)
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                    copyMode === k ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <button
              onClick={() => setMutated((m) => !m)}
              className="px-3.5 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition"
            >
              {mutated ? '还原 b[1]' : '执行 b[1].append(99)'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 font-mono text-xs space-y-2">
              <div className="font-bold text-slate-700">原始变量 a：</div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-sm">
                a = [1,{' '}
                <span className={mutated && copyMode !== 'deep' ? 'text-rose-600 font-bold' : 'text-emerald-700 font-bold'}>
                  {mutated && copyMode !== 'deep' ? '[2, 3, 99]' : '[2, 3]'}
                </span>
                ]
              </div>
              <div className="text-[11px] text-slate-500">
                id(a) {copyMode === 'assign' ? '==' : '!='} id(b) · id(a[1]) {copyMode === 'deep' ? '!=' : '=='} id(b[1])
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 font-mono text-xs space-y-2">
              <div className="font-bold text-slate-700">副本变量 b：</div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-sm">
                b = [1,{' '}
                <span className={mutated ? 'text-rose-600 font-bold' : 'text-emerald-700 font-bold'}>
                  {mutated ? '[2, 3, 99]' : '[2, 3]'}
                </span>
                ]
              </div>
              <div className="text-[11px] font-semibold text-amber-800">
                {copyMode === 'assign'
                  ? '外层与内层全共用同一块内存，牵一发动全身！'
                  : copyMode === 'shallow'
                    ? '外层独立，但内层子列表 [2, 3] 仍共享同一地址！'
                    : '彻底递归克隆，内层也完全独立互不影响！'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ==================== 第 2 章：递归调用树与记忆化剪枝实验室 ====================
const PyCh2RecursionLab: React.FC = () => {
  const [n, setN] = useState(5)
  const [useMemoize, setUseMemoize] = useState(false)

  interface TreeNode {
    id: string
    val: number
    x: number
    y: number
    cached: boolean
    children: TreeNode[]
  }

  const { root, totalCalls, edges, nodes } = useMemo(() => {
    const seen = new Set<number>()
    let count = 0
    const build = (k: number, depth: number, xMin: number, xMax: number, idPrefix: string): TreeNode => {
      count++
      const x = (xMin + xMax) / 2
      const y = 30 + depth * 46
      const isCached = useMemoize && seen.has(k)
      const node: TreeNode = { id: idPrefix, val: k, x, y, cached: isCached, children: [] }
      if (!isCached && k > 1) {
        seen.add(k)
        const mid = (xMin + xMax) / 2
        node.children.push(build(k - 1, depth + 1, xMin, mid, `${idPrefix}L`))
        node.children.push(build(k - 2, depth + 1, mid, xMax, `${idPrefix}R`))
      } else {
        seen.add(k)
      }
      return node
    }
    const r = build(n, 0, 20, 600, 'r')
    const ns: TreeNode[] = []
    const es: { x1: number; y1: number; x2: number; y2: number; cached: boolean }[] = []
    const collect = (nd: TreeNode) => {
      ns.push(nd)
      for (const ch of nd.children) {
        es.push({ x1: nd.x, y1: nd.y, x2: ch.x, y2: ch.y, cached: ch.cached })
        collect(ch)
      }
    }
    collect(r)
    return { root: r, totalCalls: count, edges: es, nodes: ns }
  }, [n, useMemoize])

  void root

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
            第 2 章交互实验 · 递归树膨胀 vs @lru_cache 记忆化剪枝
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            <MathText text="为什么朴素 `fib(n)` 是 $O(2^n)$，加上记忆化秒变 $O(n)$？" />
          </h3>
        </div>
        <button
          onClick={() => setUseMemoize((v) => !v)}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
            useMemoize ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
          }`}
        >
          {useMemoize ? '✓ 已开启 @lru_cache 记忆化' : '✕ 朴素递归（点击开启记忆化）'}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-600">选择 n：</span>
          {[3, 4, 5, 6].map((k) => (
            <button
              key={k}
              onClick={() => setN(k)}
              className={`px-3 py-1 rounded-xl text-xs font-mono font-bold border ${
                n === k ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              fib({k})
            </button>
          ))}
        </div>
        <div className="text-xs font-semibold text-slate-700">
          本次总函数调用次数：<strong className={useMemoize ? 'text-emerald-700 text-base' : 'text-rose-600 text-base'}>{totalCalls}</strong> 次
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-2 overflow-x-auto">
        <svg viewBox="0 0 620 270" className="w-full h-auto max-h-[280px]">
          {edges.map((e, i) => (
            <line
              key={i}
              x1={e.x1}
              y1={e.y1}
              x2={e.x2}
              y2={e.y2}
              stroke={e.cached ? '#10B981' : '#CBD5E1'}
              strokeWidth={1.6}
              strokeDasharray={e.cached ? '4 3' : undefined}
            />
          ))}
          {nodes.map((nd) => (
            <g key={nd.id}>
              <circle
                cx={nd.x}
                cy={nd.y}
                r={14}
                fill={nd.cached ? '#10B981' : nd.val <= 1 ? '#F59E0B' : '#1E3A8A'}
                stroke="#FFFFFF"
                strokeWidth={2}
              />
              <text x={nd.x} y={nd.y + 4} textAnchor="middle" className="text-[11px] fill-white font-mono font-bold">
                {nd.val}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <p className="text-xs text-slate-600 bg-amber-50/70 border border-amber-200/70 rounded-xl px-3.5 py-2">
        <MathText text="蓝色为展开计算节点，琥珀色为递归出口 `n ≤ 1`，**翠绿色为直接命中缓存的剪枝节点**。切换到 `fib(6)` 对比调用次数从 25 次骤降到 11 次！" />
      </p>
    </div>
  )
}

// ==================== 第 3 章：栈、队列与括号匹配动态操作台 ====================
const PyCh3StackQueueLab: React.FC = () => {
  const [exprKey, setExprKey] = useState<'valid' | 'invalid'>('valid')
  const expr = exprKey === 'valid' ? '({[()]})' : '([)]'
  const [step, setStep] = useState(0)

  const trace = useMemo(() => {
    const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' }
    const frames: { idx: number; char: string; stack: string[]; msg: string; ok: boolean }[] = [
      { idx: -1, char: '', stack: [], msg: '准备就绪：点击“下一步”逐字符扫描表达式', ok: true },
    ]
    const st: string[] = []
    for (let i = 0; i < expr.length; i++) {
      const ch = expr[i]
      if ('([{'.includes(ch)) {
        st.push(ch)
        frames.push({ idx: i, char: ch, stack: [...st], msg: `左括号 '${ch}' 入栈 (push)`, ok: true })
      } else {
        const top = st[st.length - 1]
        if (top && top === pairs[ch]) {
          st.pop()
          frames.push({ idx: i, char: ch, stack: [...st], msg: `右括号 '${ch}' 与栈顶 '${top}' 匹配成功，弹栈 (pop)！`, ok: true })
        } else {
          frames.push({ idx: i, char: ch, stack: [...st], msg: `失配报错！遇到 '${ch}'，但栈顶是 '${top || '空'}'！`, ok: false })
          break
        }
      }
    }
    if (frames[frames.length - 1].ok) {
      frames.push({
        idx: expr.length,
        char: '',
        stack: [...st],
        msg: st.length === 0 ? '扫描完毕且栈为空 → 括号完全合法！' : '扫描完毕但栈非空 → 多余左括号！',
        ok: st.length === 0,
      })
    }
    return frames
  }, [expr])

  const cur = trace[Math.min(step, trace.length - 1)]

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
            第 3 章交互实验 · 栈（LIFO 后进先出）括号匹配追踪器
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            <MathText text="逐字符模拟 `stack.append()` 与 `stack.pop()` 消元过程" />
          </h3>
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => {
              setExprKey('valid')
              setStep(0)
            }}
            className={`px-3 py-1 rounded-xl text-xs font-mono font-bold border ${exprKey === 'valid' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-200'}`}
          >
            合法: ({'{[()]}'})
          </button>
          <button
            onClick={() => {
              setExprKey('invalid')
              setStep(0)
            }}
            className={`px-3 py-1 rounded-xl text-xs font-mono font-bold border ${exprKey === 'invalid' ? 'bg-rose-600 text-white border-rose-600' : 'bg-white text-slate-700 border-slate-200'}`}
          >
            非法: ([)]
          </button>
        </div>
      </div>

      {/* 表达式扫描条 */}
      <div className="flex flex-wrap items-center justify-center gap-2 py-2">
        {expr.split('').map((ch, idx) => (
          <div
            key={idx}
            className={`w-10 h-10 rounded-xl border-2 font-mono font-black text-base flex items-center justify-center transition ${
              idx === cur.idx
                ? cur.ok
                  ? 'bg-amber-500 text-white border-amber-600 scale-110 shadow'
                  : 'bg-rose-600 text-white border-rose-700 scale-110 shadow'
                : idx < cur.idx
                  ? 'bg-slate-100 text-slate-400 border-slate-200'
                  : 'bg-white text-slate-800 border-slate-300'
            }`}
          >
            {ch}
          </div>
        ))}
      </div>

      {/* 栈容器 */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 min-h-[48px] flex-wrap">
          <span className="text-xs font-bold text-slate-500 mr-1">栈底 [</span>
          {cur.stack.length === 0 ? (
            <span className="text-xs text-slate-400 italic">空栈</span>
          ) : (
            cur.stack.map((item, idx) => (
              <span
                key={idx}
                className={`px-3 py-1.5 rounded-xl font-mono font-black text-sm border ${
                  idx === cur.stack.length - 1
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                {item}
              </span>
            ))
          )}
          <span className="text-xs font-bold text-[#1E3A8A] ml-1">] ← 栈顶 Top</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setStep(0)}
            className="p-2 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
            title="重置"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            disabled={step >= trace.length - 1}
            onClick={() => setStep((s) => Math.min(trace.length - 1, s + 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold disabled:opacity-40"
          >
            <StepForward className="w-4 h-4" />
            下一步 ({step}/{trace.length - 1})
          </button>
        </div>
      </div>

      <div className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold border ${cur.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
        {cur.msg}
      </div>
    </div>
  )
}

// ==================== 第 4 章：二叉树 4 种遍历动态步进实验室 ====================
const BST_NODES = [
  { id: 0, val: 8, x: 300, y: 38, left: 1, right: 2 },
  { id: 1, val: 4, x: 165, y: 112, left: 3, right: 4 },
  { id: 2, val: 12, x: 435, y: 112, left: 5, right: 6 },
  { id: 3, val: 2, x: 95, y: 192, left: -1, right: -1 },
  { id: 4, val: 6, x: 235, y: 192, left: -1, right: -1 },
  { id: 5, val: 10, x: 365, y: 192, left: -1, right: -1 },
  { id: 6, val: 14, x: 505, y: 192, left: -1, right: -1 },
]

const TRAVERSAL_ORDERS: Record<'pre' | 'in' | 'post' | 'level', { name: string; seq: number[] }> = {
  pre: { name: '前序遍历 (根-左-右)', seq: [0, 1, 3, 4, 2, 5, 6] },
  in: { name: '中序遍历 (左-根-右 · BST 必升序!)', seq: [3, 1, 4, 0, 5, 2, 6] },
  post: { name: '后序遍历 (左-右-根)', seq: [3, 4, 1, 5, 6, 2, 0] },
  level: { name: '层序遍历 (队列 BFS)', seq: [0, 1, 2, 3, 4, 5, 6] },
}

const PyCh4TreeLab: React.FC = () => {
  const [orderKey, setOrderKey] = useState<'pre' | 'in' | 'post' | 'level'>('in')
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)

  const seq = TRAVERSAL_ORDERS[orderKey].seq

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setStep((s) => {
        if (s >= seq.length) {
          setPlaying(false)
          return s
        }
        return s + 1
      })
    }, 650)
    return () => window.clearInterval(timer)
  }, [playing, seq.length])

  const visited = seq.slice(0, step)
  const currentId = step > 0 ? seq[step - 1] : -1

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
            第 4 章交互实验 · 二叉搜索树（BST）四大遍历步进演示
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            {TRAVERSAL_ORDERS[orderKey].name}
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {([['pre', '前序'], ['in', '中序'], ['post', '后序'], ['level', '层序']] as const).map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => {
                setOrderKey(k)
                setStep(0)
                setPlaying(false)
              }}
              className={`px-3 py-1 rounded-xl text-xs font-bold border ${
                orderKey === k ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-2 overflow-x-auto">
        <svg viewBox="0 0 600 230" className="w-full h-auto max-h-[245px]">
          {BST_NODES.map((nd) => (
            <g key={`e-${nd.id}`}>
              {nd.left !== -1 && (
                <line x1={nd.x} y1={nd.y} x2={BST_NODES[nd.left].x} y2={BST_NODES[nd.left].y} stroke="#CBD5E1" strokeWidth={2.2} />
              )}
              {nd.right !== -1 && (
                <line x1={nd.x} y1={nd.y} x2={BST_NODES[nd.right].x} y2={BST_NODES[nd.right].y} stroke="#CBD5E1" strokeWidth={2.2} />
              )}
            </g>
          ))}
          {BST_NODES.map((nd) => {
            const isCur = nd.id === currentId
            const isVis = visited.includes(nd.id)
            return (
              <g key={nd.id}>
                <circle
                  cx={nd.x}
                  cy={nd.y}
                  r={isCur ? 23 : 20}
                  fill={isCur ? '#E11D48' : isVis ? '#059669' : '#1E3A8A'}
                  stroke="#FFFFFF"
                  strokeWidth={2.5}
                />
                <text x={nd.x} y={nd.y + 5} textAnchor="middle" className="text-sm fill-white font-mono font-extrabold">
                  {nd.val}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-3.5">
        <div className="text-xs sm:text-sm font-mono">
          <span className="text-slate-500 font-sans font-semibold mr-2">输出序列：</span>
          <span className="font-bold text-emerald-700">
            [{visited.map((id) => BST_NODES[id].val).join(', ')}]
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => { setStep(0); setPlaying(false) }} className="p-2 rounded-xl border border-slate-200 bg-white">
            <RotateCcw className="w-4 h-4 text-slate-600" />
          </button>
          <button
            onClick={() => {
              if (step >= seq.length) setStep(0)
              setPlaying((p) => !p)
            }}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? '暂停' : '自动演示'}
          </button>
          <button
            disabled={step >= seq.length}
            onClick={() => setStep((s) => Math.min(seq.length, s + 1))}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#1E3A8A] text-white text-xs font-bold disabled:opacity-40"
          >
            <StepForward className="w-3.5 h-3.5" /> 单步
          </button>
        </div>
      </div>
    </div>
  )
}

// ==================== 第 5 章：图遍历 BFS vs DFS 对比实验室 ====================
const G_NODES = [
  { id: 'A', x: 110, y: 120 },
  { id: 'B', x: 240, y: 50 },
  { id: 'C', x: 240, y: 190 },
  { id: 'D', x: 380, y: 50 },
  { id: 'E', x: 380, y: 190 },
  { id: 'F', x: 510, y: 120 },
]
const G_EDGES: [string, string][] = [
  ['A', 'B'],
  ['A', 'C'],
  ['B', 'D'],
  ['B', 'E'],
  ['C', 'E'],
  ['D', 'F'],
  ['E', 'F'],
]
const G_ADJ: Record<string, string[]> = {
  A: ['B', 'C'],
  B: ['A', 'D', 'E'],
  C: ['A', 'E'],
  D: ['B', 'F'],
  E: ['B', 'C', 'F'],
  F: ['D', 'E'],
}

const PyCh5GraphLab: React.FC = () => {
  const [algo, setAlgo] = useState<'bfs' | 'dfs'>('bfs')
  const [step, setStep] = useState(0)

  const frames = useMemo(() => {
    const out: { cur: string; visited: string[]; frontier: string[] }[] = [
      { cur: '', visited: [], frontier: ['A'] },
    ]
    if (algo === 'bfs') {
      const q = ['A']
      const vis = new Set(['A'])
      const order: string[] = []
      while (q.length > 0) {
        const u = q.shift()!
        order.push(u)
        for (const v of G_ADJ[u]) {
          if (!vis.has(v)) {
            vis.add(v)
            q.push(v)
          }
        }
        out.push({ cur: u, visited: [...order], frontier: [...q] })
      }
    } else {
      const st = ['A']
      const vis = new Set<string>()
      const order: string[] = []
      while (st.length > 0) {
        const u = st.pop()!
        if (vis.has(u)) continue
        vis.add(u)
        order.push(u)
        for (const v of [...G_ADJ[u]].reverse()) {
          if (!vis.has(v)) st.push(v)
        }
        out.push({ cur: u, visited: [...order], frontier: [...st] })
      }
    }
    return out
  }, [algo])

  const curFrame = frames[Math.min(step, frames.length - 1)]

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
            第 5 章交互实验 · 图搜索 BFS（队列层层波纹）vs DFS（栈一条路走到黑）
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            从起点 A 出发对比两种图遍历的访问序与辅助容器状态
          </h3>
        </div>
        <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-bold">
          <button
            onClick={() => { setAlgo('bfs'); setStep(0) }}
            className={`px-3 py-1.5 rounded-lg ${algo === 'bfs' ? 'bg-white text-amber-800 shadow-sm' : 'text-slate-600'}`}
          >
            BFS (Queue)
          </button>
          <button
            onClick={() => { setAlgo('dfs'); setStep(0) }}
            className={`px-3 py-1.5 rounded-lg ${algo === 'dfs' ? 'bg-white text-amber-800 shadow-sm' : 'text-slate-600'}`}
          >
            DFS (Stack)
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-2 overflow-x-auto">
        <svg viewBox="0 0 600 240" className="w-full h-auto max-h-[240px]">
          {G_EDGES.map(([u, v], i) => {
            const nu = G_NODES.find((x) => x.id === u)!
            const nv = G_NODES.find((x) => x.id === v)!
            const lit = curFrame.visited.includes(u) && curFrame.visited.includes(v)
            return (
              <line
                key={i}
                x1={nu.x}
                y1={nu.y}
                x2={nv.x}
                y2={nv.y}
                stroke={lit ? '#10B981' : '#CBD5E1'}
                strokeWidth={lit ? 3 : 2}
              />
            )
          })}
          {G_NODES.map((nd) => {
            const isCur = nd.id === curFrame.cur
            const isVis = curFrame.visited.includes(nd.id)
            return (
              <g key={nd.id}>
                <circle
                  cx={nd.x}
                  cy={nd.y}
                  r={isCur ? 23 : 20}
                  fill={isCur ? '#E11D48' : isVis ? '#059669' : '#1E3A8A'}
                  stroke="#FFFFFF"
                  strokeWidth={2.5}
                />
                <text x={nd.x} y={nd.y + 5} textAnchor="middle" className="text-sm fill-white font-mono font-extrabold">
                  {nd.id}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-xs">
        <div className="space-y-1 font-mono">
          <div>
            <span className="font-sans text-slate-500 font-semibold">访问序：</span>
            <strong className="text-emerald-700">[{curFrame.visited.join(' → ')}]</strong>
          </div>
          <div>
            <span className="font-sans text-slate-500 font-semibold">
              当前{algo === 'bfs' ? '队列 Queue' : '栈 Stack'}：
            </span>
            <strong className="text-[#1E3A8A]">[{curFrame.frontier.join(', ')}]</strong>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setStep(0)} className="p-2 rounded-xl border border-slate-200 bg-white">
            <RotateCcw className="w-4 h-4 text-slate-600" />
          </button>
          <button
            disabled={step >= frames.length - 1}
            onClick={() => setStep((s) => Math.min(frames.length - 1, s + 1))}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-amber-600 text-white font-bold disabled:opacity-40"
          >
            <StepForward className="w-4 h-4" /> 下一步 ({step}/{frames.length - 1})
          </button>
        </div>
      </div>
    </div>
  )
}

// ==================== 第 6 章：五大经典排序算法实时动画沙盒 ====================
interface SortFrame {
  arr: number[]
  active: number[]
  sorted: number[]
  note: string
}

function generateSortFrames(init: number[], algo: 'bubble' | 'select' | 'insert' | 'quick'): SortFrame[] {
  const a = [...init]
  const n = a.length
  const frames: SortFrame[] = [{ arr: [...a], active: [], sorted: [], note: '初始乱序数组，点击播放或单步查看排序过程' }]

  if (algo === 'bubble') {
    const done: number[] = []
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - 1 - i; j++) {
        frames.push({ arr: [...a], active: [j, j + 1], sorted: [...done], note: `比较 a[${j}]=${a[j]} 与 a[${j + 1}]=${a[j + 1]}` })
        if (a[j] > a[j + 1]) {
          ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
          frames.push({ arr: [...a], active: [j, j + 1], sorted: [...done], note: `交换 ${a[j + 1]} 与 ${a[j]}，大元素向右冒泡` })
        }
      }
      done.push(n - 1 - i)
    }
    done.push(0)
    frames.push({ arr: [...a], active: [], sorted: done, note: '冒泡排序完成！时间复杂度 O(n²)，稳定排序。' })
  } else if (algo === 'select') {
    const done: number[] = []
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i
      for (let j = i + 1; j < n; j++) {
        frames.push({ arr: [...a], active: [minIdx, j], sorted: [...done], note: `扫描最小值：当前最小 ${a[minIdx]} vs ${a[j]}` })
        if (a[j] < a[minIdx]) minIdx = j
      }
      if (minIdx !== i) {
        ;[a[i], a[minIdx]] = [a[minIdx], a[i]]
        frames.push({ arr: [...a], active: [i, minIdx], sorted: [...done], note: `将本轮最小值 ${a[i]} 换到位置 ${i}` })
      }
      done.push(i)
    }
    done.push(n - 1)
    frames.push({ arr: [...a], active: [], sorted: done, note: '选择排序完成！时间复杂度恒 O(n²)，不稳定。' })
  } else if (algo === 'insert') {
    for (let i = 1; i < n; i++) {
      const key = a[i]
      let j = i - 1
      frames.push({ arr: [...a], active: [i], sorted: Array.from({ length: i }, (_, k) => k), note: `摸起新牌 ${key}，准备插入左侧有序区` })
      while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j]
        frames.push({ arr: [...a], active: [j, j + 1], sorted: Array.from({ length: i }, (_, k) => k), note: `${a[j]} > ${key}，向右挪一位` })
        j--
      }
      a[j + 1] = key
      frames.push({ arr: [...a], active: [j + 1], sorted: Array.from({ length: i + 1 }, (_, k) => k), note: `将 ${key} 插入下标 ${j + 1}` })
    }
    frames.push({ arr: [...a], active: [], sorted: Array.from({ length: n }, (_, k) => k), note: '插入排序完成！基本有序时可达到 O(n)，稳定！' })
  } else {
    const done = new Set<number>()
    const qs = (l: number, r: number) => {
      if (l >= r) {
        if (l === r) done.add(l)
        return
      }
      const pivot = a[r]
      let i = l
      for (let j = l; j < r; j++) {
        frames.push({ arr: [...a], active: [j, r], sorted: [...done], note: `以基准 pivot=${pivot} 划分：比较 ${a[j]}` })
        if (a[j] <= pivot) {
          ;[a[i], a[j]] = [a[j], a[i]]
          i++
        }
      }
      ;[a[i], a[r]] = [a[r], a[i]]
      done.add(i)
      frames.push({ arr: [...a], active: [i], sorted: [...done], note: `基准 ${pivot} 永久归位到下标 ${i}！` })
      qs(l, i - 1)
      qs(i + 1, r)
    }
    qs(0, n - 1)
    frames.push({ arr: [...a], active: [], sorted: Array.from({ length: n }, (_, k) => k), note: '快速排序完成！平均 O(n log n)，不稳定但实战最快。' })
  }
  return frames
}

const PyCh6SortLab: React.FC = () => {
  const [algo, setAlgo] = useState<'bubble' | 'select' | 'insert' | 'quick'>('quick')
  const [baseArr, setBaseArr] = useState<number[]>([38, 19, 52, 12, 44, 27, 60, 15])
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)

  const frames = useMemo(() => generateSortFrames(baseArr, algo), [baseArr, algo])

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setStep((s) => {
        if (s >= frames.length - 1) {
          setPlaying(false)
          return s
        }
        return s + 1
      })
    }, 360)
    return () => window.clearInterval(timer)
  }, [playing, frames.length])

  const cur = frames[Math.min(step, frames.length - 1)]
  const maxVal = Math.max(...baseArr, 60)

  const randomize = () => {
    setPlaying(false)
    setStep(0)
    setBaseArr(Array.from({ length: 8 }, () => 10 + Math.floor(Math.random() * 55)))
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
            第 6 章交互实验 · 经典排序算法可视化柱状图
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            对比 <MathFormula tex="O(n^2)" /> 与分治快排 <MathFormula tex="O(n\log n)" /> 的比较交换步数
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {([['bubble', '冒泡'], ['select', '选择'], ['insert', '插入'], ['quick', '快排']] as const).map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => { setAlgo(k); setStep(0); setPlaying(false) }}
              className={`px-3 py-1 rounded-xl text-xs font-bold border ${
                algo === k ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {/* 动态柱状图 */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 h-56 flex items-end justify-center gap-2 sm:gap-3">
        {cur.arr.map((v, idx) => {
          const isAct = cur.active.includes(idx)
          const isDone = cur.sorted.includes(idx)
          return (
            <div key={idx} className="flex-1 max-w-[52px] flex flex-col items-center gap-1 h-full justify-end">
              <span className="text-[11px] font-mono font-bold text-slate-700">{v}</span>
              <div
                className={`w-full rounded-t-xl transition-all duration-200 ${
                  isAct ? 'bg-rose-500' : isDone ? 'bg-emerald-500' : 'bg-[#1E3A8A]'
                }`}
                style={{ height: `${Math.max(14, (v / maxVal) * 145)}px` }}
              />
              <span className="text-[10px] font-mono text-slate-400">[{idx}]</span>
            </div>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-3">
        <div className="text-xs font-medium text-slate-700">
          <MathText text={cur.note} />（步数 {step}/{frames.length - 1}）
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={randomize} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold">
            <Shuffle className="w-3.5 h-3.5" /> 洗牌
          </button>
          <button
            onClick={() => {
              if (step >= frames.length - 1) setStep(0)
              setPlaying((p) => !p)
            }}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-bold"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? '暂停' : '播放'}
          </button>
          <button
            disabled={step >= frames.length - 1}
            onClick={() => setStep((s) => Math.min(frames.length - 1, s + 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#1E3A8A] text-white text-xs font-bold disabled:opacity-40"
          >
            <StepForward className="w-3.5 h-3.5" /> 单步
          </button>
        </div>
      </div>
    </div>
  )
}

export const PythonVisualLabs: React.FC<{ chapterId: number }> = ({ chapterId }) => {
  switch (chapterId) {
    case 1:
      return <PyCh1SliceCopyLab />
    case 2:
      return <PyCh2RecursionLab />
    case 3:
      return <PyCh3StackQueueLab />
    case 4:
      return <PyCh4TreeLab />
    case 5:
      return <PyCh5GraphLab />
    case 6:
      return <PyCh6SortLab />
    default:
      return <PyCh1SliceCopyLab />
  }
}
