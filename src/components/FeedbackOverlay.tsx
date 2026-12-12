import React, { useEffect, useRef, useState } from 'react'
import { FX_EVENT_NAME, type FxEventDetail } from '../utils/fxEngine'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  rot: number
  vrot: number
  alpha: number
  decay: number
  color: string
  shape: 'petal' | 'spark' | 'confetti'
}

interface FloatingLabel {
  id: number
  x: number
  y: number
  text: string
  tone: 'emerald' | 'amber' | 'rose' | 'indigo'
}

interface ToastItem {
  id: number
  text: string
  tone: 'emerald' | 'amber' | 'rose' | 'indigo'
}

const BURST_COLORS = ['#F472B6', '#FB7185', '#FBBF24', '#34D399', '#60A5FA', '#A78BFA']
const SAKURA_COLORS = ['#FBCFE8', '#F9A8D4', '#FDA4AF', '#FECDD3', '#FFE4E6']

/**
 * 全局零干扰特效画布层（pointer-events-none）：
 * 负责渲染樱花彩纸粒子、XP/连击飘字与优雅毛玻璃 Toast
 */
export const FeedbackOverlay: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const particlesRef = useRef<Particle[]>([])
  const rafRef = useRef<number | null>(null)
  const idRef = useRef(1)
  const [floats, setFloats] = useState<FloatingLabel[]>([])
  const [toasts, setToasts] = useState<ToastItem[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const syncSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    syncSize()
    window.addEventListener('resize', syncSize)

    const startLoop = () => {
      if (rafRef.current !== null) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const tick = () => {
        const list = particlesRef.current
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i]
          p.x += p.vx
          p.y += p.vy
          p.vy += p.shape === 'petal' ? 0.03 : 0.16
          p.vx *= p.shape === 'petal' ? 0.995 : 0.985
          p.rot += p.vrot
          p.alpha -= p.decay
          if (p.alpha <= 0 || p.y > canvas.height + 40) {
            list.splice(i, 1)
            continue
          }

          ctx.save()
          ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha))
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rot)
          ctx.fillStyle = p.color

          if (p.shape === 'petal') {
            ctx.beginPath()
            ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2)
            ctx.fill()
          } else if (p.shape === 'confetti') {
            ctx.fillRect(-p.size * 0.6, -p.size * 0.35, p.size * 1.2, p.size * 0.7)
          } else {
            ctx.beginPath()
            ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2)
            ctx.fill()
          }
          ctx.restore()
        }

        if (list.length > 0) {
          rafRef.current = window.requestAnimationFrame(tick)
        } else {
          rafRef.current = null
        }
      }
      rafRef.current = window.requestAnimationFrame(tick)
    }

    const pushToast = (text: string, tone: ToastItem['tone'] = 'indigo') => {
      const id = idRef.current++
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }])
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, 3000)
    }

    const pushFloat = (x: number, y: number, text: string, tone: FloatingLabel['tone'] = 'emerald') => {
      const id = idRef.current++
      setFloats((prev) => [...prev.slice(-5), { id, x, y, text, tone }])
      window.setTimeout(() => {
        setFloats((prev) => prev.filter((f) => f.id !== id))
      }, 1200)
    }

    const spawnBurst = (cx: number, cy: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45
        const speed = 2.4 + Math.random() * 4.2
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.2,
          size: 4 + Math.random() * 4.5,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.22,
          alpha: 1,
          decay: 0.017 + Math.random() * 0.012,
          color: BURST_COLORS[i % BURST_COLORS.length],
          shape: i % 3 === 0 ? 'petal' : i % 3 === 1 ? 'confetti' : 'spark',
        })
      }
      startLoop()
    }

    const spawnSakuraRain = (count: number) => {
      const w = window.innerWidth
      for (let i = 0; i < count; i++) {
        particlesRef.current.push({
          x: Math.random() * w,
          y: -10 - Math.random() * 140,
          vx: -0.6 + Math.random() * 1.8,
          vy: 1.1 + Math.random() * 1.6,
          size: 5 + Math.random() * 4.5,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.08,
          alpha: 0.92,
          decay: 0.0038 + Math.random() * 0.0025,
          color: SAKURA_COLORS[i % SAKURA_COLORS.length],
          shape: 'petal',
        })
      }
      startLoop()
    }

    const onFx = (ev: Event) => {
      const detail = (ev as CustomEvent<FxEventDetail>).detail
      if (!detail) return
      const tone = detail.tone || 'emerald'

      if (detail.kind === 'burst') {
        const x = typeof detail.x === 'number' ? detail.x : window.innerWidth * 0.5
        const y = typeof detail.y === 'number' ? detail.y : window.innerHeight * 0.36
        spawnBurst(x, y, 22)
        if (detail.label) pushFloat(x, y - 10, detail.label, tone)
      } else if (detail.kind === 'celebrate') {
        spawnBurst(window.innerWidth * 0.24, window.innerHeight * 0.42, 34)
        spawnBurst(window.innerWidth * 0.76, window.innerHeight * 0.42, 34)
        if (detail.label) pushToast(detail.label, tone)
      } else if (detail.kind === 'sakura') {
        spawnSakuraRain(64)
        if (detail.label) pushToast(detail.label, tone)
      } else if (detail.kind === 'toast' && detail.label) {
        pushToast(detail.label, tone)
      }
    }

    window.addEventListener(FX_EVENT_NAME, onFx)
    return () => {
      window.removeEventListener('resize', syncSize)
      window.removeEventListener(FX_EVENT_NAME, onFx)
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const toneFloatCls: Record<FloatingLabel['tone'], string> = {
    emerald: 'bg-emerald-600 text-white shadow-emerald-600/30',
    amber: 'bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-amber-500/35',
    rose: 'bg-rose-600 text-white shadow-rose-600/30',
    indigo: 'bg-[#1E3A8A] text-white shadow-blue-900/30',
  }

  const toneToastCls: Record<ToastItem['tone'], string> = {
    emerald: 'border-emerald-300/80 bg-emerald-950/90 text-emerald-100',
    amber: 'border-amber-300/80 bg-slate-900/92 text-amber-200',
    rose: 'border-rose-300/80 bg-rose-950/90 text-rose-100',
    indigo: 'border-blue-300/70 bg-slate-900/92 text-blue-100',
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-[70] pointer-events-none"
        aria-hidden="true"
      />

      {/* XP / 连击飘字 */}
      <div className="fixed inset-0 z-[71] pointer-events-none overflow-hidden">
        {floats.map((f) => (
          <div
            key={f.id}
            style={{ left: f.x, top: f.y }}
            className={`fixed animate-float-xp px-3 py-1 rounded-full text-xs font-extrabold shadow-lg whitespace-nowrap ${toneFloatCls[f.tone]}`}
          >
            {f.text}
          </div>
        ))}
      </div>

      {/* 顶部右侧 Toast 提示 */}
      <div className="fixed top-16 right-4 z-[72] pointer-events-none flex flex-col items-end gap-2 max-w-[90vw]">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`animate-page-enter px-4 py-2.5 rounded-2xl border shadow-2xl backdrop-blur-md text-xs sm:text-sm font-bold ${toneToastCls[t.tone]}`}
          >
            {t.text}
          </div>
        ))}
      </div>
    </>
  )
}
