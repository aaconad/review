/**
 * 全站页面位置与刷题进度实时记忆引擎
 * - 记忆上次停留的全局路由（学科 / 章节 / Tab）
 * - 记忆每个学科的最近访问章节与 Tab（切换学科再返回时不丢失位置）
 * - 记忆每个视图的滚动条位置 scrollY
 * - 记忆各科内部刷题页码、筛选条件、焦点题号、已选选项等
 */

const MEMORY_PREFIX = 'whu-view-mem-v1:'

export function loadViewState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(MEMORY_PREFIX + key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && fallback && typeof fallback === 'object' && !Array.isArray(fallback)) {
      return { ...fallback, ...parsed }
    }
    return parsed as T
  } catch {
    return fallback
  }
}

export function saveViewState<T>(key: string, value: T): void {
  try {
    localStorage.setItem(MEMORY_PREFIX + key, JSON.stringify(value))
  } catch {
    // ignore quota error
  }
}

const SCROLL_MAP_KEY = 'scroll-positions'

export function saveScrollPosition(routeKey: string, y: number): void {
  try {
    const map = loadViewState<Record<string, number>>(SCROLL_MAP_KEY, {})
    map[routeKey] = Math.max(0, Math.round(y))
    saveViewState(SCROLL_MAP_KEY, map)
  } catch {
    // ignore
  }
}

export function loadScrollPosition(routeKey: string): number {
  const map = loadViewState<Record<string, number>>(SCROLL_MAP_KEY, {})
  return typeof map[routeKey] === 'number' ? map[routeKey] : 0
}
