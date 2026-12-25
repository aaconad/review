export type DifficultyTier = '基础夯实' | '进阶强化' | '压轴拔高'

export interface MathKnowledgeItem {
  id: string
  section: string
  sectionTitle: string
  title: string
  tag: '核心定义' | '核心定理' | '重要公式' | '高频考点' | '选学拔高'
  summary: string
  formula?: string
  intuition: string
  pitfall?: string
}

export interface MathTechniqueItem {
  id: string
  badge: string
  title: string
  scenario: string
  steps: string[]
  keyFormula: string
  exampleTitle: string
  exampleSteps: string[]
  warning: string
}

export interface MathFlashcardItem {
  id: string
  category: string
  frontTitle: string
  frontBody: string
  backTitle: string
  backBody: string
  mnemonic?: string
}

export interface MathQuestQuestion {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
  keyPoint: string
}

export interface MathQuestLevel {
  id: string
  levelNumber: number
  title: string
  subtitle: string
  difficulty: '入门' | '进阶' | '困难' | 'Boss'
  description: string
  badgeColor: string
  questions: MathQuestQuestion[]
}

export interface MathPracticeProblem {
  id: string
  chapterId: number
  number: number
  title: string
  source: string
  difficulty: DifficultyTier
  topics: string[]
  statement: string
  hint: string
  finalAnswer: string
  solutionSteps: string[]
  takeaway: string
}

export interface MathChapterBundle {
  id: number
  code: string
  title: string
  subtitle: string
  keyFormula: string
  sections: { code: string; title: string }[]
  knowledge: MathKnowledgeItem[]
  techniques: MathTechniqueItem[]
  flashcards: MathFlashcardItem[]
  quests: MathQuestLevel[]
  problems: MathPracticeProblem[]
}

// ==================== 大学英语专属类型 ====================
export interface DictWord {
  word: string
  phonetic: string
  pos: string
  meaning: string
  level: '四级核心' | '慢班高频' | '写作升级' | '阅读同替'
  collocation: string
  example: string
  exampleCn: string
}

export type ClauseRole =
  | 'subject'
  | 'verb'
  | 'object'
  | 'attributive'
  | 'adverbial'
  | 'nonfinite'
  | 'connector'
  | 'plain'

export interface SentenceChunk {
  text: string
  role: ClauseRole
  label?: string
}

export interface ComplexSentenceItem {
  id: string
  source: string
  grammarTags: string[]
  sentence: string
  chunks: SentenceChunk[]
  translation: string
  analysis: string
  keyWords: string[]
  imitationTip: string
}

export interface GrammarPointItem {
  id: string
  category: string
  title: string
  formula: string
  explanation: string
  rightExample: string
  wrongExample?: string
  cet4Tip: string
}

export type EnglishChapterId =
  | 'vocab'
  | 'cloze'
  | 'reading'
  | 'grammar'
  | 'translation'
  | 'listening_writing'
  | 'listening_cet4'

export interface EnglishQuestion {
  id: string
  chapterId: EnglishChapterId
  number: number
  type: '单选' | '选词填空' | '阅读理解' | '翻译' | '改错与句型' | '写作演练'
  difficulty: DifficultyTier
  source: string
  passage?: string
  prompt: string
  options?: string[]
  correctIndex?: number
  referenceAnswer: string
  explanation: string
  keyWords: string[]
}

export interface EnglishChapterMeta {
  id: EnglishChapterId
  code: string
  title: string
  subtitle: string
  examWeight: string
  strategyTips: string[]
}
