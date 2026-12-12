import React, { useEffect, useRef, useState } from 'react'
import { Bell, BellOff, Pause, Play, RotateCcw, X } from 'lucide-react'
import type { GlobalPomodoroAPI } from '../utils/pomodoroStore'

interface FloatingPomodoroBallProps {
  pomodoro: GlobalPomodoroAPI
}

const POS_STORAGE_KEY = 'whu-pomo-ball-pos-v1'
const BALL_SIZE = 62
const EDGE_MARGIN = 14
const TOP_SAFE_MARGIN = 72
const BOTTOM_SAFE_MARGIN = 88
const DOUBLE_CLICK_DELAY = 220

function formatMMSS(sec: number): string {
  const safe = Math.max(0, Math.floor(sec))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export const FloatingPomodoroBall: React.FC<FloatingPomodoroBallProps> = ({ pomodoro }) => {
  const [expanded, setExpanded] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [pos, setPos] = useState<{ x: number; y: number }>(() => {
    if (typeof window === 'undefined') return { x: 20, y: 160 }
    try {
      const raw = localStorage.getItem(POS_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as { x?: number; y?: number }
        if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
          const maxX = Math.max(EDGE_MARGIN, window.innerWidth - BALL_SIZE - EDGE_MARGIN)
          const maxY = Math.max(TOP_SAFE_MARGIN, window.innerHeight - BALL_SIZE - BOTTOM_SAFE_MARGIN)
          return {
            x: Math.min(Math.max(EDGE_MARGIN, parsed.x), maxX),
            y: Math.min(Math.max(TOP_SAFE_MARGIN, parsed.y), maxY),
          }
        }
      }
    } catch {
      // ignore
    }
    return {
      x: Math.max(EDGE_MARGIN, window.innerWidth - BALL_SIZE - EDGE_MARGIN),
      y: Math.max(TOP_SAFE_MARGIN, window.innerHeight - BALL_SIZE - BOTTOM_SAFE_MARGIN - 20),
    }
  })

  const dragRef = useRef({
    pointerId: null as number | null,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    moved: false,
  })
  const clickTimerRef = useRef<number | null>(null)
  const lastTapRef = useRef<number>(0)
  const posRef = useRef(pos)
  posRef.current = pos

  // 窗口缩放时自动贴边并防止越界
  useEffect(() => {
    const onResize = () => {
      setPos((prev) => {
        const maxX = Math.max(EDGE_MARGIN, window.innerWidth - BALL_SIZE - EDGE_MARGIN)
        const maxY = Math.max(TOP_SAFE_MARGIN, window.innerHeight - BALL_SIZE - BOTTOM_SAFE_MARGIN)
        const nextX = prev.x + BALL_SIZE / 2 >= window.innerWidth / 2 ? maxX : EDGE_MARGIN
        const nextY = Math.min(Math.max(TOP_SAFE_MARGIN, prev.y), maxY)
        return { x: nextX, y: nextY }
      })
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // 卸载清理定时器
  useEffect(() => {
    return () => {
      if (clickTimerRef.current !== null) {
        window.clearTimeout(clickTimerRef.current)
      }
    }
  }, [])

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: posRef.current.x,
      originY: posRef.current.y,
      moved: false,
    }
    setDragging(true)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = dragRef.current
    if (st.pointerId !== e.pointerId) return
    const dx = e.clientX - st.startX
    const dy = e.clientY - st.startY
    if (!st.moved && Math.hypot(dx, dy) > 6) {
      st.moved = true
      setExpanded(false)
      if (clickTimerRef.current !== null) {
        window.clearTimeout(clickTimerRef.current)
        clickTimerRef.current = null
      }
    }
    if (st.moved) {
      const maxX = Math.max(EDGE_MARGIN, window.innerWidth - BALL_SIZE - EDGE_MARGIN)
      const maxY = Math.max(TOP_SAFE_MARGIN, window.innerHeight - BALL_SIZE - EDGE_MARGIN)
      setPos({
        x: Math.min(Math.max(EDGE_MARGIN, st.originX + dx), maxX),
        y: Math.min(Math.max(TOP_SAFE_MARGIN, st.originY + dy), maxY),
      })
    }
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = dragRef.current
    if (st.pointerId !== e.pointerId) return
    dragRef.current.pointerId = null
    setDragging(false)

    if (!st.moved) {
      const now = Date.now()
      if (now - lastTapRef.current <= DOUBLE_CLICK_DELAY) {
        // 双击：取消单击展开，直接暂停/继续
        if (clickTimerRef.current !== null) {
          window.clearTimeout(clickTimerRef.current)
          clickTimerRef.current = null
        }
        lastTapRef.current = 0
        pomodoro.startOrPause()
      } else {
        lastTapRef.current = now
        clickTimerRef.current = window.setTimeout(() => {
          setExpanded((v) => !v)
          clickTimerRef.current = null
        }, DOUBLE_CLICK_DELAY)
      }
      return
    }

    // 拖拽松手后自动吸边并持久化位置
    const cur = posRef.current
    const snapRight = cur.x + BALL_SIZE / 2 >= window.innerWidth / 2
    const snappedX = snapRight
      ? Math.max(EDGE_MARGIN, window.innerWidth - BALL_SIZE - EDGE_MARGIN)
      : EDGE_MARGIN
    const maxY = Math.max(TOP_SAFE_MARGIN, window.innerHeight - BALL_SIZE - BOTTOM_SAFE_MARGIN)
    const snappedY = Math.min(Math.max(TOP_SAFE_MARGIN, cur.y), maxY)
    const snapped = { x: snappedX, y: snappedY }
    setPos(snapped)
    try {
      localStorage.setItem(POS_STORAGE_KEY, JSON.stringify(snapped))
    } catch {
      // ignore
    }
  }

  // SVG 环形进度（已走进度）
  const radius = 27
  const circumference = 2 * Math.PI * radius
  const ratio =
    pomodoro.durationSec > 0
      ? Math.min(1, Math.max(0, 1 - pomodoro.secondsLeft / pomodoro.durationSec))
      : 0
  const strokeDashoffset = circumference * (1 - ratio)

  const isBreak = pomodoro.mode === 'break'
  const hasFinishedNotice = Boolean(pomodoro.lastFinishedNotice)
  const showQuickAction = hasFinishedNotice && !expanded

  const isRightSide = typeof window !== 'undefined' ? pos.x + BALL_SIZE / 2 >= window.innerWidth / 2 : true
  const isLowerHalf = typeof window !== 'undefined' ? pos.y + BALL_SIZE / 2 >= window.innerHeight / 2 : true

  return (
    <div
      data-testid="floating-pomodoro"
      className="fixed z-50 select-none"
      style={{
        left: pos.x,
        top: pos.y,
        transition: dragging
          ? 'none'
          : 'left 220ms cubic-bezier(0.22, 1, 0.36, 1), top 220ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* 专注/休息结束时在悬浮球旁弹出的快捷进入下一阶段胶囊 */}
      {showQuickAction && (
        <div
          data-testid="floating-pomodoro-quick-prompt"
          className={`absolute top-1/2 -translate-y-1/2 flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-white/96 py-1.5 pl-3 pr-1.5 shadow-xl backdrop-blur-md ${
            isBreak ? 'border-emerald-300' : 'border-rose-300'
          } ${isRightSide ? 'right-[72px]' : 'left-[72px]'}`}
        >
          <button
            type="button"
            onClick={() => pomodoro.startOrPause()}
            className={`btn-spring inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-white shadow-sm transition ${
              isBreak ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#1E3A8A] hover:bg-[#172554]'
            }`}
          >
            <Play className="w-3 h-3 fill-current" />
            {isBreak ? '立即进入 5m 休息' : '开始下一轮 25m'}
          </button>
          <button
            type="button"
            onClick={pomodoro.dismissNotice}
            className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="关闭番茄钟快捷提醒"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 单击展开的迷你控制面板 */}
      {expanded && (
        <div
          data-testid="floating-pomodoro-panel"
          className={`absolute w-64 rounded-3xl border border-slate-200/90 bg-white/96 p-4 shadow-2xl backdrop-blur-md space-y-3 ${
            isRightSide ? 'right-0' : 'left-0'
          } ${isLowerHalf ? 'bottom-[72px]' : 'top-[72px]'}`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
              <span
                className={`inline-block w-2 h-2 rounded-full ${
                  isBreak ? 'bg-emerald-500' : 'bg-rose-500'
                } ${pomodoro.isRunning ? 'animate-pulse' : ''}`}
              />
              <span>{isBreak ? '5 分钟休息' : '25 分钟专注'}</span>
              <span className="text-[10px] font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-1.5 py-0.5 rounded-full">
                🍅 {pomodoro.completedCount}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="收起悬浮番茄钟面板"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="text-center font-mono text-2xl font-extrabold tracking-wider text-slate-900">
            {formatMMSS(pomodoro.secondsLeft)}
          </div>

          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => pomodoro.switchMode('focus')}
              className={`rounded-lg py-1.5 text-xs font-bold transition ${
                !isBreak ? 'bg-[#1E3A8A] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              25m 专注
            </button>
            <button
              type="button"
              onClick={() => pomodoro.switchMode('break')}
              className={`rounded-lg py-1.5 text-xs font-bold transition ${
                isBreak ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              5m 休息
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={pomodoro.startOrPause}
              className={`btn-spring flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold text-white transition ${
                pomodoro.isRunning
                  ? 'bg-amber-500 hover:bg-amber-600'
                  : isBreak
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-[#1E3A8A] hover:bg-[#172554]'
              }`}
            >
              {pomodoro.isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {pomodoro.isRunning ? '暂停' : isBreak ? '开始休息' : '开始专注'}
            </button>
            <button
              type="button"
              onClick={pomodoro.reset}
              title="重置当前阶段"
              className="btn-spring p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100 text-[10px] text-slate-500">
            <span>双击球体可快速暂停/继续</span>
            {pomodoro.notificationPermission !== 'unsupported' && (
              <button
                type="button"
                onClick={pomodoro.requestNotificationPermission}
                className={`inline-flex items-center gap-1 font-semibold px-2 py-0.5 rounded-lg border ${
                  pomodoro.notificationPermission === 'granted'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                }`}
              >
                {pomodoro.notificationPermission === 'granted' ? (
                  <>
                    <Bell className="w-3 h-3" /> 已开
                  </>
                ) : (
                  <>
                    <BellOff className="w-3 h-3" /> 通知
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}

      {/* 悬浮球本体 */}
      <button
        type="button"
        data-testid="floating-pomodoro-ball"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        title="单击展开面板 · 双击直接暂停/继续 · 拖动吸边"
        className={`relative flex h-[62px] w-[62px] touch-none items-center justify-center rounded-full bg-white/95 shadow-lg ring-1 ring-slate-200/90 backdrop-blur-md transition-transform active:scale-95 ${
          hasFinishedNotice
            ? 'animate-bounce ring-2 ring-emerald-400 shadow-emerald-500/30'
            : pomodoro.isRunning
              ? isBreak
                ? 'pomo-halo-break shadow-emerald-500/25 ring-emerald-300/80'
                : 'pomo-halo-focus shadow-rose-500/25 ring-rose-300/80'
              : 'shadow-slate-900/15'
        }`}
      >
        <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 62 62">
          <circle cx="31" cy="31" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="4" />
          <circle
            cx="31"
            cy="31"
            r={radius}
            fill="none"
            stroke={isBreak ? '#059669' : '#E11D48'}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-[stroke-dashoffset] duration-300"
          />
        </svg>

        <div className="relative flex flex-col items-center leading-none">
          <span className="font-mono text-[12px] font-extrabold tracking-tight text-slate-900">
            {formatMMSS(pomodoro.secondsLeft)}
          </span>
          <span
            className={`mt-0.5 text-[9px] font-bold ${
              hasFinishedNotice
                ? 'text-emerald-600'
                : isBreak
                  ? 'text-emerald-600'
                  : pomodoro.isRunning
                    ? 'text-rose-600'
                    : 'text-slate-400'
            }`}
          >
            {hasFinishedNotice
              ? isBreak
                ? '去休息'
                : '去专注'
              : pomodoro.isRunning
                ? isBreak
                  ? '休息中'
                  : '专注中'
                : '已暂停'}
          </span>
        </div>
      </button>
    </div>
  )
}
