import type { DictWord } from '../types/learning'

export type VocabHighlightTier = 'cet4' | 'cet6' | 'daily'

export interface UnifiedDictEntry {
  word: string
  phonetic: string
  pos: string
  meaning: string
  tier: VocabHighlightTier
  tierLabel: 'CET-4' | 'CET-6' | '日常词汇'
  collocation?: string
  example?: string
  exampleCn?: string
  isCoreCurated?: boolean
}

type RawCompactEntry = [string, string, string, 1 | 2 | 4 | 6, string]

let cachedExtended: UnifiedDictEntry[] | null = null
let loadingPromise: Promise<UnifiedDictEntry[]> | null = null

export async function loadExtendedDictionary(): Promise<UnifiedDictEntry[]> {
  if (cachedExtended) return cachedExtended
  if (loadingPromise) return loadingPromise

  const url = `${import.meta.env.BASE_URL}data/daily_cet_dict.json`
  loadingPromise = fetch(url)
    .then((r) => (r.ok ? r.json() : []))
    .then((rows: RawCompactEntry[]) => {
      const parsed: UnifiedDictEntry[] = rows.map(([word, pos, meaning, code, phrase]) => {
        const tier: VocabHighlightTier = code === 4 ? 'cet4' : code === 6 ? 'cet6' : 'daily'
        return {
          word,
          phonetic: '',
          pos,
          meaning,
          tier,
          tierLabel: code === 4 ? 'CET-4' : code === 6 ? 'CET-6' : '日常词汇',
          collocation: phrase || undefined,
        }
      })
      cachedExtended = parsed
      return parsed
    })
    .catch(() => {
      cachedExtended = []
      return []
    })

  return loadingPromise
}

export function buildUnifiedIndex(
  curatedCet4: DictWord[],
  extended: UnifiedDictEntry[],
): { list: UnifiedDictEntry[]; map: Map<string, UnifiedDictEntry> } {
  const map = new Map<string, UnifiedDictEntry>()

  // 先放入扩充万词库
  for (const item of extended) {
    map.set(item.word.toLowerCase(), item)
  }

  // 再用精选 397 词覆盖（保留音标、固定搭配与真题例句，标记为 CET-4）
  for (const d of curatedCet4) {
    const k = d.word.toLowerCase()
    const existing = map.get(k)
    const tier: VocabHighlightTier = existing?.tier === 'cet6' ? 'cet6' : 'cet4'
    map.set(k, {
      word: d.word,
      phonetic: d.phonetic,
      pos: d.pos,
      meaning: d.meaning,
      tier,
      tierLabel: tier === 'cet6' ? 'CET-6' : 'CET-4',
      collocation: d.collocation,
      example: d.example,
      exampleCn: d.exampleCn,
      isCoreCurated: true,
    })
  }

  const list = Array.from(map.values())
  return { list, map }
}

/** 词形还原查表（自动识别复数/过去式/进行时/比较级/副词） */
export function lookupWithLemmatize(
  raw: string,
  map: Map<string, UnifiedDictEntry>,
): UnifiedDictEntry | undefined {
  const cleaned = raw.trim().toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '')
  if (!cleaned) return undefined
  if (map.has(cleaned)) return map.get(cleaned)

  const candidates: string[] = []
  if (cleaned.endsWith('ies') && cleaned.length > 4) candidates.push(cleaned.slice(0, -3) + 'y')
  if (cleaned.endsWith('ied') && cleaned.length > 4) candidates.push(cleaned.slice(0, -3) + 'y')
  if (cleaned.endsWith('ves') && cleaned.length > 4) {
    candidates.push(cleaned.slice(0, -3) + 'f', cleaned.slice(0, -3) + 'fe')
  }
  if (cleaned.endsWith('es') && cleaned.length > 3) candidates.push(cleaned.slice(0, -2))
  if (cleaned.endsWith('s') && cleaned.length > 3) candidates.push(cleaned.slice(0, -1))
  if (cleaned.endsWith('ing') && cleaned.length > 5) {
    const base = cleaned.slice(0, -3)
    candidates.push(base, base + 'e')
    if (base.length >= 3 && base[base.length - 1] === base[base.length - 2]) {
      candidates.push(base.slice(0, -1))
    }
  }
  if (cleaned.endsWith('ed') && cleaned.length > 4) {
    const base = cleaned.slice(0, -2)
    candidates.push(base, base + 'e')
    if (base.length >= 3 && base[base.length - 1] === base[base.length - 2]) {
      candidates.push(base.slice(0, -1))
    }
  }
  if (cleaned.endsWith('er') && cleaned.length > 4) candidates.push(cleaned.slice(0, -2), cleaned.slice(0, -1))
  if (cleaned.endsWith('est') && cleaned.length > 5) candidates.push(cleaned.slice(0, -3), cleaned.slice(0, -2))
  if (cleaned.endsWith('ly') && cleaned.length > 4) {
    candidates.push(cleaned.slice(0, -2))
    if (cleaned.endsWith('ily')) candidates.push(cleaned.slice(0, -3) + 'y')
  }

  for (const c of candidates) {
    if (map.has(c)) return map.get(c)
  }
  return undefined
}

/** 极生僻词实时在线兜底查询（免费开源 Free Dictionary API） */
export async function fetchOnlineDictionaryFallback(word: string): Promise<UnifiedDictEntry | null> {
  const cleaned = word.trim().toLowerCase().replace(/[^a-z-]/g, '')
  if (!cleaned || cleaned.length < 2) return null
  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleaned)}`)
    if (!res.ok) return null
    const data = await res.json()
    const first = Array.isArray(data) ? data[0] : null
    if (!first) return null
    const phonetic =
      first.phonetic ||
      (Array.isArray(first.phonetics) ? first.phonetics.find((p: { text?: string }) => p.text)?.text : '') ||
      ''
    const m0 = first.meanings?.[0]
    const pos = m0?.partOfSpeech ? `${m0.partOfSpeech.slice(0, 4)}.` : 'word'
    const def0 = m0?.definitions?.[0]?.definition || ''
    const ex0 = m0?.definitions?.[0]?.example || ''
    if (!def0) return null
    return {
      word: first.word || cleaned,
      phonetic,
      pos,
      meaning: `[在线英释] ${def0}`,
      tier: 'daily',
      tierLabel: '日常词汇',
      example: ex0 || undefined,
    }
  } catch {
    return null
  }
}
