import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface DragScrollRowProps {
  children: React.ReactNode
  className?: string
  innerClassName?: string
  showArrows?: boolean
}

/**
 * 桌面 & 移动端通用横向滚动容器：
 * 1. 支持电脑端鼠标左键按住拖拽左右滑动（智能过滤点击与拖拽，不误触按钮）
 * 2. 支持电脑端鼠标滚轮直接转化为流畅横向滚动
 * 3. 溢出时桌面端自动呈现左/右快捷翻页悬浮箭头，手机端保持原生丝滑横滑
 */
export const DragScrollRow: React.FC<DragScrollRowProps> = ({
  children,
  className = '',
  innerClassName = '',
  showArrows = true,
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startScrollLeft: 0,
  })
  const [dragging, setDragging] = useState(false)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(false)

  const syncArrows = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    syncArrows()
    const onResize = () => syncArrows()
    const onWheel = (e: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth + 2) return
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault()
        el.scrollLeft += e.deltaY
        syncArrows()
      }
    }
    const ro = new ResizeObserver(() => syncArrows())
    ro.observe(el)
    window.addEventListener('resize', onResize)
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', onResize)
      el.removeEventListener('wheel', onWheel)
    }
  }, [syncArrows])

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    const el = scrollerRef.current
    if (!el || el.scrollWidth <= el.clientWidth + 2) return
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
    }
    setDragging(true)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return
    const el = scrollerRef.current
    if (!el) return
    const dx = e.clientX - dragRef.current.startX
    if (Math.abs(dx) > 5) {
      dragRef.current.moved = true
    }
    if (dragRef.current.moved) {
      e.preventDefault()
      el.scrollLeft = dragRef.current.startScrollLeft - dx
      syncArrows()
    }
  }

  const stopDrag = () => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    setDragging(false)
    // 下一事件循环重置 moved，确保刚拖动结束不会触发内部 button onClick
    window.setTimeout(() => {
      dragRef.current.moved = false
    }, 30)
  }

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragRef.current.moved) {
      e.preventDefault()
      e.stopPropagation()
    }
  }

  const scrollByStep = (dir: -1 | 1) => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: dir * Math.max(260, el.clientWidth * 0.55), behavior: 'smooth' })
  }

  return (
    <div className={`relative group ${className}`}>
      {showArrows && canLeft && (
        <button
          type="button"
          aria-label="向左滑动"
          onClick={() => scrollByStep(-1)}
          className="hidden sm:flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/95 border border-slate-200 shadow-md text-slate-700 hover:bg-slate-900 hover:text-white transition"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      )}

      <div
        ref={scrollerRef}
        onScroll={syncArrows}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        onClickCapture={handleClickCapture}
        className={`overflow-x-auto no-scrollbar select-none ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        } ${innerClassName}`}
      >
        {children}
      </div>

      {showArrows && canRight && (
        <button
          type="button"
          aria-label="向右滑动"
          onClick={() => scrollByStep(1)}
          className="hidden sm:flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/95 border border-slate-200 shadow-md text-slate-700 hover:bg-slate-900 hover:text-white transition"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
