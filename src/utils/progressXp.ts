import { ALL_CALCULUS_PROBLEMS, CALCULUS_CHAPTERS } from '../data/calculus'
import { ALL_ENGLISH_QUESTIONS, GRAMMAR_POINTS } from '../data/english'
import { MILITARY_DATA } from '../data/humanities/militaryData'
import { XIGAI_DATA } from '../data/humanities/xigaiData'
import { ALL_LINALG_PROBLEMS, LINALG_CHAPTERS } from '../data/linalg'
import { ALL_PYTHON_PROBLEMS, PYTHON_CHAPTERS } from '../data/python'
import type { MathChapterBundle } from '../types/learning'

export const XP_WEIGHTS = {
  problem: 12,
  knowledge: 10,
  flashcard: 10,
  questCorrect: 15,
  vocabMastered: 8,
} as const

export interface MathProgressSnapshot {
  masteredKnowledge: string[]
  knownFlashcards: string[]
  questScores: Record<string, number>
  solvedProblems: string[]
  bookmarkedProblems?: string[]
}

export interface ProgressStoreSnapshot {
  python: MathProgressSnapshot
  calculus: MathProgressSnapshot
  linalg: MathProgressSnapshot
  englishSolved: string[]
  englishKnownCards: string[]
  xigaiSolved: string[]
  xigaiKnownCards: string[]
  militarySolved: string[]
  militaryKnownCards: string[]
  vocabBook: { word: string; mastered: boolean }[]
}

export interface SubjectXpBreakdown {
  xp: number
  completedUnits: number
  totalUnits: number
}

export interface ProgressXpSummary {
  totalXp: number
  bySubject: {
    python: SubjectXpBreakdown
    calculus: SubjectXpBreakdown
    linalg: SubjectXpBreakdown
    english: SubjectXpBreakdown
    xigai: SubjectXpBreakdown
    military: SubjectXpBreakdown
  }
}

interface MathIdRegistry {
  problemIds: Set<string>
  knowledgeIds: Set<string>
  flashcardIds: Set<string>
  questMaxMap: Map<string, number>
  totalQuestQuestions: number
  totalUnits: number
}

function buildMathRegistry(
  chapters: MathChapterBundle[],
  allProblems: { id: string }[],
): MathIdRegistry {
  const problemIds = new Set(allProblems.map((p) => p.id))
  const knowledgeIds = new Set<string>()
  const flashcardIds = new Set<string>()
  const questMaxMap = new Map<string, number>()
  let totalQuestQuestions = 0

  for (const ch of chapters) {
    for (const k of ch.knowledge) knowledgeIds.add(k.id)
    for (const f of ch.flashcards) flashcardIds.add(f.id)
    for (const q of ch.quests) {
      questMaxMap.set(q.id, q.questions.length)
      totalQuestQuestions += q.questions.length
    }
  }

  return {
    problemIds,
    knowledgeIds,
    flashcardIds,
    questMaxMap,
    totalQuestQuestions,
    totalUnits: problemIds.size + knowledgeIds.size + flashcardIds.size + totalQuestQuestions,
  }
}

const PYTHON_REG = buildMathRegistry(PYTHON_CHAPTERS, ALL_PYTHON_PROBLEMS)
const CALCULUS_REG = buildMathRegistry(CALCULUS_CHAPTERS, ALL_CALCULUS_PROBLEMS)
const LINALG_REG = buildMathRegistry(LINALG_CHAPTERS, ALL_LINALG_PROBLEMS)

const ENGLISH_PROBLEM_IDS = new Set(ALL_ENGLISH_QUESTIONS.map((q) => q.id))
const ENGLISH_GRAMMAR_IDS = new Set(GRAMMAR_POINTS.map((g) => g.id))

const XIGAI_QUIZ_IDS = new Set(XIGAI_DATA.quizzes.map((q) => q.id))
const XIGAI_FLASHCARD_IDS = new Set(XIGAI_DATA.flashcards.map((f) => f.id))

const MILITARY_QUIZ_IDS = new Set(MILITARY_DATA.quizzes.map((q) => q.id))
const MILITARY_FLASHCARD_IDS = new Set(MILITARY_DATA.flashcards.map((f) => f.id))

function countUniqueValid(ids: string[], validSet: Set<string>): number {
  let count = 0
  const seen = new Set<string>()
  for (const id of ids) {
    if (!seen.has(id) && validSet.has(id)) {
      seen.add(id)
      count++
    }
  }
  return count
}

function calcMathSubject(prog: MathProgressSnapshot, reg: MathIdRegistry): SubjectXpBreakdown {
  const solvedCount = countUniqueValid(prog.solvedProblems, reg.problemIds)
  const knowledgeCount = countUniqueValid(prog.masteredKnowledge, reg.knowledgeIds)
  const flashcardCount = countUniqueValid(prog.knownFlashcards, reg.flashcardIds)

  let questCorrectCount = 0
  for (const [questId, maxQ] of reg.questMaxMap.entries()) {
    const rawScore = prog.questScores[questId]
    if (typeof rawScore === 'number' && Number.isFinite(rawScore) && rawScore > 0) {
      questCorrectCount += Math.min(maxQ, Math.floor(rawScore))
    }
  }

  const xp =
    solvedCount * XP_WEIGHTS.problem +
    knowledgeCount * XP_WEIGHTS.knowledge +
    flashcardCount * XP_WEIGHTS.flashcard +
    questCorrectCount * XP_WEIGHTS.questCorrect

  return {
    xp,
    completedUnits: solvedCount + knowledgeCount + flashcardCount + questCorrectCount,
    totalUnits: reg.totalUnits,
  }
}

export function computeProgressXp(store: ProgressStoreSnapshot): ProgressXpSummary {
  const python = calcMathSubject(store.python, PYTHON_REG)
  const calculus = calcMathSubject(store.calculus, CALCULUS_REG)
  const linalg = calcMathSubject(store.linalg, LINALG_REG)

  const enSolved = countUniqueValid(store.englishSolved, ENGLISH_PROBLEM_IDS)
  const enGrammar = countUniqueValid(store.englishKnownCards, ENGLISH_GRAMMAR_IDS)
  const seenVocab = new Set<string>()
  let vocabMastered = 0
  for (const v of store.vocabBook) {
    const key = v.word.trim().toLowerCase()
    if (!key || seenVocab.has(key)) continue
    seenVocab.add(key)
    if (v.mastered) vocabMastered++
  }
  const english: SubjectXpBreakdown = {
    xp:
      enSolved * XP_WEIGHTS.problem +
      enGrammar * XP_WEIGHTS.flashcard +
      vocabMastered * XP_WEIGHTS.vocabMastered,
    completedUnits: enSolved + enGrammar + vocabMastered,
    totalUnits: ENGLISH_PROBLEM_IDS.size + ENGLISH_GRAMMAR_IDS.size + seenVocab.size,
  }

  const xgSolved = countUniqueValid(store.xigaiSolved, XIGAI_QUIZ_IDS)
  const xgCards = countUniqueValid(store.xigaiKnownCards, XIGAI_FLASHCARD_IDS)
  const xigai: SubjectXpBreakdown = {
    xp: xgSolved * XP_WEIGHTS.problem + xgCards * XP_WEIGHTS.flashcard,
    completedUnits: xgSolved + xgCards,
    totalUnits: XIGAI_QUIZ_IDS.size + XIGAI_FLASHCARD_IDS.size,
  }

  const milSolved = countUniqueValid(store.militarySolved, MILITARY_QUIZ_IDS)
  const milCards = countUniqueValid(store.militaryKnownCards, MILITARY_FLASHCARD_IDS)
  const military: SubjectXpBreakdown = {
    xp: milSolved * XP_WEIGHTS.problem + milCards * XP_WEIGHTS.flashcard,
    completedUnits: milSolved + milCards,
    totalUnits: MILITARY_QUIZ_IDS.size + MILITARY_FLASHCARD_IDS.size,
  }

  const totalXp = python.xp + calculus.xp + linalg.xp + english.xp + xigai.xp + military.xp

  return {
    totalXp,
    bySubject: {
      python,
      calculus,
      linalg,
      english,
      xigai,
      military,
    },
  }
}
