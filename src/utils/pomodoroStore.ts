import { useCallback, useEffect, useRef, useState } from 'react'

export type PomodoroMode = 'focus' | 'break'

export interface PomodoroState {
  mode: PomodoroMode
  /** 当前阶段总时长（秒）：25分钟=1500，5分钟=300 */
  durationSec: number
  /** 暂停或未开始时保存的剩余秒数 */
  remainingSec: number
  /** 正在运行时记录目标结束时间戳（ms），跨页面/后台切屏不漂移 */
  endAt: number | null
  isRunning: boolean
  completedCount: number
  /** 最近一次完成提醒信息（用于顶部横幅展示） */
  lastFinishedNotice: string | null
}

export interface GlobalPomodoroAPI {
  mode: PomodoroMode
  secondsLeft: number
  durationSec: number
  isRunning: boolean
  completedCount: number
  notificationPermission: NotificationPermission | 'unsupported'
  lastFinishedNotice: string | null
  startOrPause: () => void
  reset: () => void
  switchMode: (mode: PomodoroMode) => void
  requestNotificationPermission: () => Promise<void>
  dismissNotice: () => void
}

const POMO_STORAGE_KEY = 'whu-global-pomo-v2'
export const FOCUS_SEC = 25 * 60
export const BREAK_SEC = 5 * 60

function getDefaultState(): PomodoroState {
  return {
    mode: 'focus',
    durationSec: FOCUS_SEC,
    remainingSec: FOCUS_SEC,
    endAt: null,
    isRunning: false,
    completedCount: 0,
    lastFinishedNotice: null,
  }
}

function loadPomodoroState(): PomodoroState {
  try {
    const raw = localStorage.getItem(POMO_STORAGE_KEY)
    if (!raw) {
      const oldCountRaw = localStorage.getItem('review-hub-pomo-count-v1')
      const oldCount = oldCountRaw ? Number(JSON.parse(oldCountRaw)) || 0 : 0
      return { ...getDefaultState(), completedCount: oldCount }
    }
    const parsed = JSON.parse(raw) as Partial<PomodoroState>
    const mode: PomodoroMode = parsed.mode === 'break' ? 'break' : 'focus'
    const durationSec = mode === 'break' ? BREAK_SEC : FOCUS_SEC
    const isRunning = Boolean(parsed.isRunning && parsed.endAt)
    const endAt = isRunning && typeof parsed.endAt === 'number' ? parsed.endAt : null
    const remainingSec = isRunning && endAt
      ? Math.max(0, Math.ceil((endAt - Date.now()) / 1000))
      : typeof parsed.remainingSec === 'number'
        ? Math.min(durationSec, Math.max(0, parsed.remainingSec))
        : durationSec
    return {
      mode,
      durationSec,
      remainingSec,
      endAt,
      isRunning,
      completedCount: typeof parsed.completedCount === 'number' ? parsed.completedCount : 0,
      lastFinishedNotice: null,
    }
  } catch {
    return getDefaultState()
  }
}

function playChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const notes = [523.25, 659.25, 783.99]
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.16)
      gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + idx * 0.16 + 0.04)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.45)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(ctx.currentTime + idx * 0.16)
      osc.stop(ctx.currentTime + idx * 0.16 + 0.48)
    })
  } catch {
    // ignore audio autoplay restriction
  }
}

function sendBrowserNotification(title: string, body: string) {
  if (typeof window === 'undefined' || !('Notification' in window)) return
  if (Notification.permission === 'granted') {
    try {
      new Notification(title, {
        body,
        icon: './whu-logo.svg',
        tag: 'whu-pomodoro-timer',
      })
    } catch {
      // ignore
    }
  }
}

export function useGlobalPomodoro(): GlobalPomodoroAPI {
  const [state, setState] = useState<PomodoroState>(() => loadPomodoroState())
  const [nowTick, setNowTick] = useState(() => Date.now())
  const [notifPerm, setNotifPerm] = useState<NotificationPermission | 'unsupported'>(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported'
    return Notification.permission
  })
  const finishedGuardRef = useRef<number | null>(null)

  // 持久化状态
  useEffect(() => {
    try {
      localStorage.setItem(POMO_STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore
    }
  }, [state])

  // 实时计算剩余秒数
  const secondsLeft = state.isRunning && state.endAt
    ? Math.max(0, Math.ceil((state.endAt - nowTick) / 1000))
    : state.remainingSec

  // 全局滴答（即使切换页面组件也不卸载，且基于 endAt 精准校准）
  useEffect(() => {
    if (!state.isRunning || !state.endAt) return
    const id = window.setInterval(() => {
      setNowTick(Date.now())
    }, 500)
    return () => window.clearInterval(id)
  }, [state.isRunning, state.endAt])

  // 触发倒计时结束事件（自动切入下一阶段并推送浏览器通知）
  useEffect(() => {
    if (!state.isRunning || !state.endAt) return
    if (secondsLeft > 0) return
    if (finishedGuardRef.current === state.endAt) return
    finishedGuardRef.current = state.endAt

    playChime()
    if (state.mode === 'focus') {
      const msg = '25 分钟专注完成！已自动为你切入 5 分钟休息，起身活动一下吧 🍅'
      sendBrowserNotification('珞珈智绘 · 25分钟专注完成 🍅', '干得漂亮！现在进入 5 分钟休息时间，喝口水放松一下眼睛。')
      setState((prev) => ({
        mode: 'break',
        durationSec: BREAK_SEC,
        remainingSec: BREAK_SEC,
        endAt: null,
        isRunning: false,
        completedCount: prev.completedCount + 1,
        lastFinishedNotice: msg,
      }))
    } else {
      const msg = '5 分钟休息结束！已为你准备好下一轮 25 分钟专注 ⏱️'
      sendBrowserNotification('珞珈智绘 · 5分钟休息结束 ⏱️', '状态拉满，点击开始下一轮 25 分钟高效复习！')
      setState((prev) => ({
        ...prev,
        mode: 'focus',
        durationSec: FOCUS_SEC,
        remainingSec: FOCUS_SEC,
        endAt: null,
        isRunning: false,
        lastFinishedNotice: msg,
      }))
    }
  }, [secondsLeft, state.isRunning, state.endAt, state.mode])

  const requestNotificationPermission = useCallback(async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return
    try {
      const res = await Notification.requestPermission()
      setNotifPerm(res)
    } catch {
      // ignore
    }
  }, [])

  const startOrPause = useCallback(() => {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().then((res) => setNotifPerm(res)).catch(() => {})
    }
    setState((prev) => {
      if (prev.isRunning && prev.endAt) {
        const left = Math.max(0, Math.ceil((prev.endAt - Date.now()) / 1000))
        return { ...prev, isRunning: false, endAt: null, remainingSec: left }
      }
      const baseSec = prev.remainingSec > 0 ? prev.remainingSec : prev.durationSec
      return {
        ...prev,
        isRunning: true,
        remainingSec: baseSec,
        endAt: Date.now() + baseSec * 1000,
        lastFinishedNotice: null,
      }
    })
    setNowTick(Date.now())
  }, [])

  const reset = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isRunning: false,
      endAt: null,
      remainingSec: prev.durationSec,
      lastFinishedNotice: null,
    }))
  }, [])

  const switchMode = useCallback((mode: PomodoroMode) => {
    const durationSec = mode === 'break' ? BREAK_SEC : FOCUS_SEC
    setState((prev) => ({
      ...prev,
      mode,
      durationSec,
      remainingSec: durationSec,
      endAt: null,
      isRunning: false,
      lastFinishedNotice: null,
    }))
  }, [])

  const dismissNotice = useCallback(() => {
    setState((prev) => ({ ...prev, lastFinishedNotice: null }))
  }, [])

  return {
    mode: state.mode,
    secondsLeft,
    durationSec: state.durationSec,
    isRunning: state.isRunning,
    completedCount: state.completedCount,
    notificationPermission: notifPerm,
    lastFinishedNotice: state.lastFinishedNotice,
    startOrPause,
    reset,
    switchMode,
    requestNotificationPermission,
    dismissNotice,
  }
}
