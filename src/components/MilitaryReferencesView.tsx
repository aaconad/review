import React, { useEffect, useMemo, useState } from 'react'
import {
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  FileText,
  Image as ImageIcon,
  Star,
} from 'lucide-react'
import type {
  MilitaryReferenceBlock,
  MilitaryReferenceDoc,
} from '../data/humanities/militaryReferences'
import { loadViewState, saveViewState } from '../utils/viewMemory'
import { triggerFlipFx } from '../utils/fxEngine'

const ASSET_BASE = import.meta.env.BASE_URL
const assetUrl = (path: string) => `${ASSET_BASE}${path.replace(/^\/+/, '')}`

type RefViewState = {
  docId: string
  maskAnswers: boolean
}

interface MilitaryReferencesViewProps {
  docs: MilitaryReferenceDoc[]
  isRed: boolean
}

/**
 * 军理「优先参考资料」：两份课程下发文档的全文阅读器。
 * 正向收录原文（含图片表格转写、材料题与参考答案），并支持 Word 原件下载和背题模式。
 */
export const MilitaryReferencesView: React.FC<MilitaryReferencesViewProps> = ({ docs, isRed }) => {
  const firstDocId = docs[0]?.id ?? ''
  const initial = useMemo(
    () =>
      loadViewState<RefViewState>('military-ref-view', {
        docId: firstDocId,
        maskAnswers: false,
      }),
    [firstDocId],
  )
  const [docId, setDocId] = useState(() =>
    docs.some((d) => d.id === initial.docId) ? initial.docId : firstDocId,
  )
  const [maskAnswers, setMaskAnswers] = useState(initial.maskAnswers)
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})

  useEffect(() => {
    saveViewState<RefViewState>('military-ref-view', { docId, maskAnswers })
  }, [docId, maskAnswers])

  const activeDoc = docs.find((d) => d.id === docId) ?? docs[0]

  if (!activeDoc) return null

  const accentSoft = isRed
    ? 'bg-red-50 border-red-200 text-red-700'
    : 'bg-emerald-50 border-emerald-200 text-emerald-700'
  const accentButton = isRed
    ? 'bg-red-700 hover:bg-red-800 text-white'
    : 'bg-emerald-700 hover:bg-emerald-800 text-white'
  const accentActive = isRed
    ? 'border-red-500 bg-red-50/70 ring-2 ring-red-500/20'
    : 'border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-500/20'
  const accentSoftBg = isRed ? 'bg-red-50/50' : 'bg-emerald-50/50'
  const accentQuestionBorder = isRed ? 'border-red-300' : 'border-emerald-300'
  const accentBullet = isRed ? 'bg-red-500' : 'bg-emerald-500'

  const selectDoc = (id: string) => {
    triggerFlipFx()
    setDocId(id)
    setRevealed({})
  }

  const jumpToSection = (id: string) => {
    const target = document.getElementById(id)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const renderBlock = (block: MilitaryReferenceBlock, key: string) => {
    switch (block.kind) {
      case 'paragraph':
        return (
          <p key={key} className="text-xs sm:text-sm leading-7 text-slate-700">
            {block.text}
          </p>
        )
      case 'item':
        return (
          <div key={key} className="flex gap-2.5 text-xs sm:text-sm leading-7 text-slate-700">
            <span className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${accentBullet}`} />
            <span>{block.text}</span>
          </div>
        )
      case 'question':
        return (
          <div
            key={key}
            className={`rounded-xl border-l-4 ${accentQuestionBorder} bg-slate-50/80 px-3.5 py-2.5 text-xs sm:text-sm font-semibold leading-6 text-slate-800`}
          >
            {block.text}
          </div>
        )
      case 'material':
        return (
          <div key={key} className="rounded-2xl border border-slate-200 bg-[#FAF8F4] p-4 space-y-2">
            <div className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${accentSoft}`}>
              {block.label}
            </div>
            <p className="text-xs sm:text-sm leading-7 text-slate-700 whitespace-pre-line">{block.text}</p>
          </div>
        )
      case 'answers': {
        const hidden = maskAnswers && !revealed[key]
        if (hidden) {
          return (
            <div key={key} className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-4">
              <button
                type="button"
                onClick={() => {
                  triggerFlipFx()
                  setRevealed((prev) => ({ ...prev, [key]: true }))
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${accentButton}`}
              >
                <Eye className="h-3.5 w-3.5" />
                点击显示参考答案（{block.items.length} 题）
              </button>
              <p className="mt-2 text-[11px] text-slate-500">
                已开启背题模式：先独立作答，再核对要点。
              </p>
            </div>
          )
        }
        return (
          <div key={key} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${accentSoft}`}>
                参考答案
              </span>
              {maskAnswers && (
                <button
                  type="button"
                  onClick={() => setRevealed((prev) => ({ ...prev, [key]: false }))}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-700"
                >
                  <EyeOff className="h-3.5 w-3.5" /> 隐藏
                </button>
              )}
            </div>
            <div className="space-y-2">
              {block.items.map((item, index) => (
                <p key={index} className="text-xs sm:text-sm leading-7 text-slate-700 whitespace-pre-line">
                  {item}
                </p>
              ))}
            </div>
          </div>
        )
      }
      case 'table':
        return (
          <div key={key} className="space-y-2">
            {block.caption && (
              <div className="text-[11px] leading-relaxed text-slate-500">{block.caption}</div>
            )}
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[600px] border-collapse text-[11px] sm:text-xs">
                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    {block.headers.map((header) => (
                      <th key={header} className="whitespace-nowrap px-2.5 py-2 text-left font-bold">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rowIndex) => (
                    <tr
                      key={rowIndex}
                      className="border-t border-slate-100 text-slate-700 even:bg-slate-50/50"
                    >
                      {row.map((cell, cellIndex) => (
                        <td
                          key={cellIndex}
                          className={`px-2.5 py-1.5 ${
                            cellIndex === 0 || cellIndex === 2 ? 'font-mono text-slate-500' : ''
                          } ${cellIndex === 4 ? 'text-center font-bold text-slate-900' : ''}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
                {block.total && (
                  <tfoot>
                    <tr className="border-t-2 border-slate-300 bg-slate-50 font-bold text-slate-900">
                      <td colSpan={block.headers.length - 1} className="px-2.5 py-2 text-right">
                        {block.total[0]}
                      </td>
                      <td className="px-2.5 py-2 text-center">{block.total[1]}</td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
            <p className="text-[10px] text-slate-400 sm:hidden">左右滑动表格可查看全部列</p>
            {block.imagePath && (
              <details className="rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-xs text-slate-600">
                <summary className="inline-flex cursor-pointer items-center gap-1.5 font-semibold">
                  <ImageIcon className="h-3.5 w-3.5" />
                  查看原文件中的表格图片
                </summary>
                <img
                  src={assetUrl(block.imagePath)}
                  alt={block.imageAlt || '原文件表格图片'}
                  loading="lazy"
                  className="mt-2 w-full rounded-lg border border-slate-200"
                />
              </details>
            )}
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="space-y-4">
      {/* 资料选择与全局工具条 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold ${accentSoft}`}>
              <Star className="h-3.5 w-3.5 fill-current" />
              优先参考资料
            </span>
            <span className="text-xs text-slate-500">
              共 {docs.length} 份 · 原文完整收录 · 置于军理首位
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setMaskAnswers((value) => !value)
              setRevealed({})
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
              maskAnswers
                ? accentButton
                : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
            }`}
          >
            {maskAnswers ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            {maskAnswers ? '关闭背题模式（显示答案）' : '开启背题模式（隐藏参考答案）'}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {docs.map((doc) => {
            const active = doc.id === activeDoc.id
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => selectDoc(doc.id)}
                aria-pressed={active}
                className={`rounded-2xl border-2 p-3.5 text-left transition ${
                  active
                    ? accentActive
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${accentSoft}`}>
                    {doc.badge}
                  </span>
                  {active && <CheckCircle2 className={`h-4 w-4 ${isRed ? 'text-red-600' : 'text-emerald-600'}`} />}
                </div>
                <div className="mt-1.5 text-sm font-bold leading-snug text-slate-900">{doc.title}</div>
                <div className="mt-0.5 text-[11px] leading-relaxed text-slate-500">{doc.subtitle}</div>
              </button>
            )
          })}
        </div>

        <p className="text-[11px] leading-relaxed text-slate-500">
          两份资料已按原文顺序完整收录，材料题均附参考答案；需要校对时可下载页面下方的 Word 原件。
        </p>
      </div>

      {/* 当前文档信息 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${accentSoft}`}>
              {activeDoc.badge}
            </div>
            <h2 className="text-lg font-extrabold leading-snug text-slate-900 sm:text-xl">
              {activeDoc.title}
            </h2>
            <p className="text-xs text-slate-500">{activeDoc.subtitle}</p>
          </div>
          <a
            href={assetUrl(activeDoc.filePath)}
            download={activeDoc.fileName}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${accentButton}`}
          >
            <Download className="h-3.5 w-3.5" />
            下载 Word 原件
          </a>
        </div>
        <p className="text-xs sm:text-sm leading-relaxed text-slate-600">{activeDoc.summary}</p>
        <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
          <FileText className="h-3.5 w-3.5" />
          {activeDoc.fileName}
        </div>
      </div>

      {/* 文档内导航 */}
      <nav className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        {activeDoc.sections.map((section) => (
          <button
            key={section.id}
            type="button"
            onClick={() => jumpToSection(section.id)}
            className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
          >
            {section.heading}
          </button>
        ))}
      </nav>

      {/* 正文 */}
      {activeDoc.intro.map((paragraph, index) => (
        <p
          key={`intro-${index}`}
          className={`rounded-2xl border px-4 py-3 text-xs sm:text-sm leading-7 text-slate-700 ${accentSoftBg} ${isRed ? 'border-red-100' : 'border-emerald-100'}`}
        >
          {paragraph}
        </p>
      ))}

      {activeDoc.sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
        >
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <span className={`h-4 w-1 rounded-full ${isRed ? 'bg-red-600' : 'bg-emerald-600'}`} />
            {section.heading}
          </h3>
          <div className="space-y-2.5">
            {section.blocks.map((block, index) => renderBlock(block, `${section.id}-${index}`))}
          </div>
        </section>
      ))}

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-[11px] text-slate-500">
        <span>
          <Star className="mr-1 inline h-3.5 w-3.5 text-amber-500" />
          优先参考资料已置顶；原文与原始 Word 文件均随站点离线打包。
        </span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="rounded-lg border border-slate-200 px-2.5 py-1 font-semibold text-slate-600 hover:bg-slate-50"
        >
          回到顶部
        </button>
      </div>
    </div>
  )
}
