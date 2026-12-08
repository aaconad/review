import React, { useMemo } from 'react'
import katex from 'katex'

interface MathFormulaProps {
  tex: string
  display?: boolean
  className?: string
}

/**
 * 单独渲染一段标准 LaTeX 数学公式（基于 KaTeX）
 */
export const MathFormula: React.FC<MathFormulaProps> = ({
  tex,
  display = false,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        trust: true,
      })
    } catch {
      return tex
    }
  }, [tex, display])

  if (display) {
    return (
      <div
        className={`math-display overflow-x-auto overflow-y-hidden py-1 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    )
  }

  return (
    <span
      className={`math-inline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

interface MathTextProps {
  text: string
  className?: string
}

type Segment =
  | { type: 'text'; content: string }
  | { type: 'inline'; content: string }
  | { type: 'display'; content: string }
  | { type: 'codeblock'; lang: string; content: string }
  | { type: 'inlinecode'; content: string }

function parseMathSegments(input: string): Segment[] {
  const segments: Segment[] = []
  let i = 0
  let buffer = ''

  const flushText = () => {
    if (buffer.length > 0) {
      segments.push({ type: 'text', content: buffer })
      buffer = ''
    }
  }

  while (i < input.length) {
    // 多行代码块 ```lang\n...\n```
    if (input[i] === '`' && input[i + 1] === '`' && input[i + 2] === '`') {
      const end = input.indexOf('```', i + 3)
      if (end !== -1) {
        flushText()
        const rawBlock = input.slice(i + 3, end)
        const firstNewline = rawBlock.indexOf('\n')
        let lang = 'python'
        let code = rawBlock
        if (firstNewline !== -1) {
          const maybeLang = rawBlock.slice(0, firstNewline).trim()
          if (maybeLang && !maybeLang.includes(' ')) {
            lang = maybeLang
            code = rawBlock.slice(firstNewline + 1)
          } else {
            code = rawBlock.replace(/^\n/, '')
          }
        }
        segments.push({
          type: 'codeblock',
          lang,
          content: code.replace(/\n$/, ''),
        })
        i = end + 3
        continue
      }
    }

    // 行内代码 `...`
    if (input[i] === '`') {
      const end = input.indexOf('`', i + 1)
      if (end !== -1 && !input.slice(i + 1, end).includes('\n')) {
        flushText()
        segments.push({
          type: 'inlinecode',
          content: input.slice(i + 1, end),
        })
        i = end + 1
        continue
      }
    }

    // 块级公式 $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2)
      if (end !== -1) {
        flushText()
        segments.push({
          type: 'display',
          content: input.slice(i + 2, end).trim(),
        })
        i = end + 2
        continue
      }
    }

    // 行内公式 $...$
    if (input[i] === '$') {
      let end = i + 1
      while (end < input.length) {
        if (input[end] === '$' && input[end - 1] !== '\\') {
          break
        }
        end++
      }
      if (end < input.length && input[end] === '$') {
        flushText()
        segments.push({
          type: 'inline',
          content: input.slice(i + 1, end).trim(),
        })
        i = end + 1
        continue
      }
    }

    buffer += input[i]
    i++
  }

  flushText()
  return segments
}

function renderBoldText(text: string): React.ReactNode {
  if (!text.includes('**')) return text
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={i} className="font-bold">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return <React.Fragment key={i}>{part}</React.Fragment>
  })
}

/**
 * 混排文本、数学公式与代码：
 * 自动解析 $$...$$、$...$、```python...```、`code` 及 **加粗**
 */
export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const segments = useMemo(() => parseMathSegments(text), [text])

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'display') {
          return <MathFormula key={idx} tex={seg.content} display />
        }
        if (seg.type === 'inline') {
          return <MathFormula key={idx} tex={seg.content} />
        }
        if (seg.type === 'inlinecode') {
          return (
            <code
              key={idx}
              className="mx-0.5 px-1.5 py-0.5 rounded-md bg-slate-900/8 text-amber-800 border border-slate-300/60 font-mono text-[0.88em] break-all"
            >
              {seg.content}
            </code>
          )
        }
        if (seg.type === 'codeblock') {
          return (
            <div
              key={idx}
              className="my-2.5 rounded-2xl overflow-hidden border border-slate-800 bg-[#0F172A] text-slate-100 shadow-sm text-left"
            >
              <div className="px-3.5 py-1.5 bg-slate-800/90 border-b border-slate-700/80 flex items-center justify-between text-[11px] font-mono text-slate-300">
                <span className="uppercase tracking-wider text-amber-300 font-bold">
                  {seg.lang}
                </span>
                <span className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </span>
              </div>
              <pre className="p-3.5 text-xs sm:text-[13px] leading-relaxed font-mono overflow-x-auto whitespace-pre">
                <code>{seg.content}</code>
              </pre>
            </div>
          )
        }
        return <React.Fragment key={idx}>{renderBoldText(seg.content)}</React.Fragment>
      })}
    </span>
  )
}
