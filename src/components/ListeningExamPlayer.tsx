import React, { useEffect, useRef, useState } from 'react'
import {
  Eye,
  EyeOff,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  User,
  Volume2,
} from 'lucide-react'
import type { ListeningAudioScript } from '../data/english/listeningScripts'

interface ListeningExamPlayerProps {
  script: ListeningAudioScript
  examMode: boolean
  answered: boolean
  onToggleExamMode: () => void
  renderHighlightedText: (text: string) => React.ReactNode
}

function fmtSec(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export const ListeningExamPlayer: React.FC<ListeningExamPlayerProps> = ({
  script,
  examMode,
  answered,
  onToggleExamMode,
  renderHighlightedText,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(script.durationSec || 30)
  const [rate, setRate] = useState<number>(1.0)
  const [playCount, setPlayCount] = useState(0)
  const [showTranscript, setShowTranscript] = useState(false)

  const audioSrc = `${import.meta.env.BASE_URL}${script.audioFile}`

  useEffect(() => {
    const el = audioRef.current
    if (!el) return
    el.playbackRate = rate
  }, [rate])

  useEffect(() => {
    // 切换题目时重置播放状态
    setPlaying(false)
    setCurrentTime(0)
    setDuration(script.durationSec || 30)
    setShowTranscript(false)
  }, [script.id, script.durationSec])

  const togglePlay = () => {
    const el = audioRef.current
    if (!el) return
    if (playing) {
      el.pause()
      setPlaying(false)
    } else {
      el.playbackRate = rate
      el.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false))
    }
  }

  const replay = () => {
    const el = audioRef.current
    if (!el) return
    el.currentTime = 0
    el.playbackRate = rate
    el.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false))
  }

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0
  const inQuestionPhase = playing && duration > 5 && currentTime >= duration - 6.5
  const revealScript = !examMode || answered || showTranscript

  return (
    <div className="rounded-2xl border border-indigo-200/90 bg-gradient-to-br from-slate-900 via-[#172554] to-indigo-950 text-white p-4 sm:p-5 space-y-3.5 shadow-md">
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration
          if (Number.isFinite(d) && d > 0) setDuration(d)
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => {
          setPlaying(false)
          setPlayCount((c) => c + 1)
        }}
      />

      {/* 顶部考场标识栏 */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-amber-400 text-slate-950">
            <Headphones className="w-3.5 h-3.5" />
            {script.section}
          </span>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/12 text-sky-200 border border-white/15">
            {script.sourceKind === 'cet4-real' ? 'CET-4 真题原音' : 'AI 神经语音'} · {script.voiceLabel}
          </span>
          <span className="text-[11px] font-mono text-indigo-200">
            四级标准语速 ~125 WPM
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleExamMode}
          className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-xl border transition ${
            examMode
              ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
              : 'bg-white/10 text-blue-100 border-white/20'
          }`}
        >
          {examMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {examMode ? '四级全真模式（隐题干原文）' : '精听模式（显示原文）'}
        </button>
      </div>

      {/* 主播控区 */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-white/10 border border-white/15 rounded-2xl p-3">
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={togglePlay}
            className="w-11 h-11 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 flex items-center justify-center shadow-sm transition active:scale-95"
            aria-label={playing ? '暂停听力' : '播放听力'}
          >
            {playing ? <Pause className="w-5 h-5 fill-slate-950" /> : <Play className="w-5 h-5 fill-slate-950 ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={replay}
            title="从头重听"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* 进度条与时间 */}
        <div className="flex-1 space-y-1.5 min-w-0">
          <div className="flex items-center justify-between text-[11px] font-mono text-blue-100">
            <span className="truncate flex items-center gap-1.5">
              <Volume2 className={`w-3.5 h-3.5 ${playing ? 'text-amber-300 animate-pulse' : 'text-blue-200'}`} />
              {inQuestionPhase ? (
                <strong className="text-amber-300">🎙 正在朗读 Question 题干，请结合选项作答！</strong>
              ) : playing ? (
                `正在播放：${script.title}`
              ) : playCount > 0 ? (
                `已播放 ${playCount} 遍 · 点击左侧重听或直接选择答案`
              ) : (
                `点击播放四级标准录音（考场仅放 1 遍，请先浏览下方选项）`
              )}
            </span>
            <span className="shrink-0 ml-2">
              {fmtSec(currentTime)} / {fmtSec(duration)}
            </span>
          </div>

          <input
            type="range"
            min={0}
            max={duration || 30}
            step={0.1}
            value={Math.min(currentTime, duration || 30)}
            onChange={(e) => {
              const v = parseFloat(e.target.value)
              setCurrentTime(v)
              if (audioRef.current) audioRef.current.currentTime = v
            }}
            className="w-full accent-amber-400 cursor-pointer h-1.5 rounded-lg"
            style={{
              background: `linear-gradient(to right, #FBBF24 ${progress}%, rgba(255,255,255,0.22) ${progress}%)`,
            }}
          />
        </div>

        {/* 语速切换 */}
        <div className="flex items-center gap-1 shrink-0">
          {[
            { v: 0.85, label: '0.85x' },
            { v: 1.0, label: '1.0x 四级' },
            { v: 1.15, label: '1.15x' },
          ].map((sp) => (
            <button
              key={sp.v}
              type="button"
              onClick={() => setRate(sp.v)}
              className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold border transition ${
                rate === sp.v
                  ? 'bg-white text-[#1E3A8A] border-white'
                  : 'bg-white/5 text-blue-100 border-white/15 hover:bg-white/15'
              }`}
            >
              {sp.label}
            </button>
          ))}
        </div>
      </div>

      {/* 考场提示或双人台词原文展开区 */}
      {!revealScript ? (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-blue-100/90 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5">
          <span>
            📝 <strong>四级全真规则</strong>：考卷仅展示 A/B/C/D 选项，对话原文与 Question 题干均由录音播报，选出答案后自动解锁原文精析。
          </span>
          <button
            type="button"
            onClick={() => setShowTranscript(true)}
            className="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-amber-200 transition"
          >
            提前查看原文
          </button>
        </div>
      ) : (
        <div className="bg-white text-slate-800 rounded-2xl p-3.5 sm:p-4 space-y-2.5 border border-slate-200">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 border-b border-slate-100 pb-2">
            <span>🎧 完整听力剧本（点击任意蓝色/紫色四六级高亮词可速查）</span>
            {examMode && !answered && (
              <button
                type="button"
                onClick={() => setShowTranscript(false)}
                className="text-rose-600 hover:underline"
              >
                收起原文
              </button>
            )}
          </div>
          <div className="space-y-2">
            {script.turns.map((turn, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed">
                <span
                  className={`shrink-0 inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-lg mt-0.5 ${
                    turn.gender === 'male'
                      ? 'bg-blue-100 text-blue-900 border border-blue-200'
                      : 'bg-rose-100 text-rose-900 border border-rose-200'
                  }`}
                >
                  <User className="w-3 h-3" />
                  {turn.gender === 'male' ? '♂' : '♀'} {turn.speaker.split('(')[0].trim()}
                </span>
                <p className="text-slate-700 flex-1">{renderHighlightedText(turn.text)}</p>
              </div>
            ))}
          </div>
          <div className="bg-amber-50/90 border border-amber-200/80 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-amber-950">
            🎙 {renderHighlightedText(script.questionAudioText)}
          </div>
        </div>
      )}
    </div>
  )
}
