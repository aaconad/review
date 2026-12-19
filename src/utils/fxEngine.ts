/**
 * 珞珈智绘 · 全局交互特效、合成音效与「珞珈学神」XP 成长引擎
 * - 零依赖 Web Audio 合成音效（可一键静音）
 * - 实时连击（Combo）、经验值（XP）与 6 级武大特色段位
 * - 全局自定义事件总线，驱动 FeedbackOverlay 渲染樱花粒子、飘字与 Toast
 */

export interface RankTier {
  level: number
  title: string
  icon: string
  minXp: number
  nextXp: number
  badgeCls: string
}

export const LUOJIA_RANKS: RankTier[] = [
  { level: 1, title: '珞珈萌新', icon: '🌱', minXp: 0, nextXp: 80, badgeCls: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40' },
  { level: 2, title: '樱顶学徒', icon: '🌸', minXp: 80, nextXp: 220, badgeCls: 'bg-pink-500/20 text-pink-200 border-pink-400/40' },
  { level: 3, title: '枫园达人', icon: '🍁', minXp: 220, nextXp: 450, badgeCls: 'bg-amber-500/20 text-amber-200 border-amber-400/40' },
  { level: 4, title: '桂园卷王', icon: '⚡', minXp: 450, nextXp: 800, badgeCls: 'bg-sky-500/20 text-sky-200 border-sky-400/40' },
  { level: 5, title: '梅园宗师', icon: '🏆', minXp: 800, nextXp: 1300, badgeCls: 'bg-violet-500/20 text-violet-200 border-violet-400/40' },
  { level: 6, title: '珞珈学神', icon: '👑', minXp: 1300, nextXp: 2000, badgeCls: 'bg-yellow-400/25 text-yellow-200 border-yellow-300/50' },
]

export interface GamificationProfile {
  xp: number
  combo: number
  maxCombo: number
  soundEnabled: boolean
  theme: 'light' | 'dark'
}

export interface FxEventDetail {
  kind: 'burst' | 'celebrate' | 'sakura' | 'toast'
  x?: number
  y?: number
  label?: string
  tone?: 'emerald' | 'amber' | 'rose' | 'indigo'
}

const PROFILE_KEY = 'whu-luojia-fx-profile-v1'
export const FX_EVENT_NAME = 'luojiaviz:fx'
export const PROFILE_EVENT_NAME = 'luojiaviz:profile'

const DEFAULT_PROFILE: GamificationProfile = {
  xp: 0,
  combo: 0,
  maxCombo: 0,
  soundEnabled: true,
  theme: 'light',
}

export function loadFxProfile(): GamificationProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    if (!raw) return DEFAULT_PROFILE
    const parsed = JSON.parse(raw) as Partial<GamificationProfile>
    return {
      xp: typeof parsed.xp === 'number' ? Math.max(0, parsed.xp) : 0,
      combo: typeof parsed.combo === 'number' ? Math.max(0, parsed.combo) : 0,
      maxCombo: typeof parsed.maxCombo === 'number' ? Math.max(0, parsed.maxCombo) : 0,
      soundEnabled: parsed.soundEnabled !== false,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
    }
  } catch {
    return DEFAULT_PROFILE
  }
}

export function saveFxProfile(next: GamificationProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(next))
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PROFILE_EVENT_NAME, { detail: next }))
  }
}

export function getRankForXp(xp: number): RankTier {
  let current = LUOJIA_RANKS[0]
  for (const r of LUOJIA_RANKS) {
    if (xp >= r.minXp) current = r
  }
  return current
}

export function applyThemeToDocument(theme: 'light' | 'dark'): void {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

export function toggleThemeMode(): 'light' | 'dark' {
  const cur = loadFxProfile()
  const nextTheme: 'light' | 'dark' = cur.theme === 'dark' ? 'light' : 'dark'
  const next = { ...cur, theme: nextTheme }
  saveFxProfile(next)
  applyThemeToDocument(nextTheme)
  emitFx({
    kind: 'toast',
    label: nextTheme === 'dark' ? '🌙 已切换「东湖夜色」暗夜护眼模式' : '☀️ 已切换「珞珈宣纸」日间纸感模式',
    tone: 'indigo',
  })
  return nextTheme
}

export function toggleSoundEnabled(): boolean {
  const cur = loadFxProfile()
  const nextEnabled = !cur.soundEnabled
  saveFxProfile({ ...cur, soundEnabled: nextEnabled })
  if (nextEnabled) playToneSequence([523.25, 659.25], 0.08, 'sine')
  emitFx({
    kind: 'toast',
    label: nextEnabled ? '🔊 交互音效已开启' : '🔇 交互音效已静音',
    tone: 'indigo',
  })
  return nextEnabled
}

export function emitFx(detail: FxEventDetail): void {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(FX_EVENT_NAME, { detail }))
}

let sharedAudioCtx: AudioContext | null = null

function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  try {
    if (!sharedAudioCtx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!Ctx) return null
      sharedAudioCtx = new Ctx()
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {})
    }
    return sharedAudioCtx
  } catch {
    return null
  }
}

function playToneSequence(freqs: number[], stepSec = 0.075, type: OscillatorType = 'triangle', volume = 0.09) {
  const profile = loadFxProfile()
  if (!profile.soundEnabled) return
  const ctx = getAudioCtx()
  if (!ctx) return
  try {
    const now = ctx.currentTime
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(f, now + idx * stepSec)
      gain.gain.setValueAtTime(0.001, now + idx * stepSec)
      gain.gain.exponentialRampToValueAtTime(volume, now + idx * stepSec + 0.018)
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * stepSec + 0.22)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + idx * stepSec)
      osc.stop(now + idx * stepSec + 0.24)
    })
  } catch {
    // ignore
  }
}

/** 仅记录视觉/连击/主题偏好；XP 由各科真实进度实时计算并同步 */
export function syncBoundXp(boundXp: number, celebrateRankUp = false): GamificationProfile {
  const prev = loadFxProfile()
  const safeXp = Math.max(0, Math.floor(boundXp))
  if (prev.xp === safeXp) return prev

  const prevRank = getRankForXp(prev.xp)
  const nextRank = getRankForXp(safeXp)
  const nextProfile: GamificationProfile = { ...prev, xp: safeXp }
  saveFxProfile(nextProfile)

  if (celebrateRankUp && nextRank.level > prevRank.level) {
    playToneSequence([523.25, 659.25, 783.99, 1046.5], 0.09, 'triangle', 0.12)
    emitFx({
      kind: 'celebrate',
      label: `🎉 段位晋升！${nextRank.icon} ${nextRank.title}`,
      tone: 'amber',
    })
  }
  return nextProfile
}

function recordCorrectCombo(x?: number, y?: number, xpGain = 0, customLabel?: string) {
  const prev = loadFxProfile()
  const nextCombo = prev.combo + 1
  const nextProfile: GamificationProfile = {
    ...prev,
    combo: nextCombo,
    maxCombo: Math.max(prev.maxCombo, nextCombo),
  }
  saveFxProfile(nextProfile)

  const comboTag = nextCombo >= 2 ? ` · 🔥 ${nextCombo}连击` : ''
  const baseText = xpGain > 0 ? `+${xpGain} XP` : customLabel || '答对了 ✓'
  emitFx({
    kind: 'burst',
    x,
    y,
    label: `${baseText}${comboTag}`,
    tone: nextCombo >= 3 ? 'amber' : 'emerald',
  })
}

/** 答对题目：递增清脆音效 + 樱花粒子 + 连击记录（仅在首次计入进度时展示 +XP） */
export function triggerCorrectFx(x?: number, y?: number, xpGain = 0, customLabel?: string): void {
  const cur = loadFxProfile()
  const semitoneShift = Math.min(cur.combo, 6)
  const ratio = Math.pow(2, semitoneShift / 12)
  playToneSequence([523.25 * ratio, 659.25 * ratio], 0.065, 'triangle', 0.085)
  recordCorrectCombo(x, y, xpGain, customLabel)
}

/** 答错题目：柔和低沉双音 + 重置连击 */
export function triggerWrongFx(): void {
  const cur = loadFxProfile()
  if (cur.combo > 0) {
    saveFxProfile({ ...cur, combo: 0 })
  }
  playToneSequence([280, 220], 0.09, 'sine', 0.065)
}

/** 掌握闪卡 / 刷题打卡 / 完成目标视觉音效（XP 由真实进度状态自动同步） */
export function triggerMasterFx(label = '已掌握', x?: number, y?: number): void {
  playToneSequence([587.33, 880], 0.07, 'sine', 0.075)
  emitFx({
    kind: 'burst',
    x,
    y,
    label,
    tone: 'emerald',
  })
}

/** 取消打卡 / 取消掌握反馈（XP 同步扣减） */
export function triggerUnmarkFx(label = '已取消', x?: number, y?: number): void {
  playToneSequence([420, 330], 0.06, 'sine', 0.05)
  emitFx({
    kind: 'burst',
    x,
    y,
    label,
    tone: 'rose',
  })
}

/** 翻卡 / 挖空点击轻柔音效 */
export function triggerFlipFx(): void {
  playToneSequence([460], 0.04, 'sine', 0.04)
}

/** 通关 / 满星双侧烟花庆祝 */
export function triggerCelebrateFx(label = '🏆 太棒了！满分通关'): void {
  playToneSequence([523.25, 659.25, 783.99, 1046.5], 0.085, 'triangle', 0.11)
  emitFx({ kind: 'celebrate', label, tone: 'amber' })
}

/** 彩蛋：召唤一场武大樱花雨 */
export function triggerSakuraRainFx(): void {
  playToneSequence([523.25, 659.25, 783.99, 987.77], 0.09, 'sine', 0.08)
  emitFx({ kind: 'sakura', label: '🌸 珞珈樱花雨已送达，祝期末高分必过！', tone: 'rose' })
}
