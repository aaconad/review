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
        className={`math-display overflow-x-auto py-1 ${className}`}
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

interface Segment {
  type: 'text' | 'inline' | 'display'
  content: string
}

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
 * 混排文本与数学公式：自动解析字符串中的 $...$ 和 $$...$$ 并通过 KaTeX 标准渲染，同时支持 **加粗**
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
        return <React.Fragment key={idx}>{renderBoldText(seg.content)}</React.Fragment>
      })}
    </span>
  )
}
