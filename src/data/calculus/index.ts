import type { MathChapterBundle, MathPracticeProblem } from '../../types/learning'
import { CH1_FLASHCARDS } from '../ch1Flashcards'
import { CH1_KNOWLEDGE, CH1_SECTIONS } from '../ch1Knowledge'
import { CH1_PROBLEMS } from '../ch1Problems'
import { CH1_QUESTS } from '../ch1Quests'
import { CH1_TECHNIQUES } from '../ch1Techniques'
import { CH2_CONTENT, CH3_CONTENT, CH4_CONTENT } from './ch2to4Content'
import { CH5_CONTENT, CH6_CONTENT, CH7_CONTENT } from './ch5to7Content'
import { CH1_EXTRA_PROBLEMS } from './problems/ch1Extra'
import { CH2_PROBLEMS } from './problems/ch2Problems'
import { CH3_PROBLEMS } from './problems/ch3Problems'
import { CH4_PROBLEMS } from './problems/ch4Problems'
import { CH5_PROBLEMS } from './problems/ch5Problems'
import { CH6_PROBLEMS } from './problems/ch6Problems'
import { CH7_PROBLEMS } from './problems/ch7Problems'

const CH1_ALL_PROBLEMS: MathPracticeProblem[] = [
  ...CH1_PROBLEMS.map((p) => ({ ...p, chapterId: 1 })),
  ...CH1_EXTRA_PROBLEMS,
]

function cleanSections(list: { code: string; title: string }[]) {
  return list.filter((s) => s.code !== '全部')
}

export const CALCULUS_CHAPTERS: MathChapterBundle[] = [
  {
    id: 1,
    code: '第 1 章',
    title: '极限与连续',
    subtitle: '把“无限逼近”变成看得见的几何直觉（1.1 – 1.9 节）',
    keyFormula: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1,\\quad \\lim_{n \\to \\infty}\\left(1 + \\frac{1}{n}\\right)^n = e',
    sections: cleanSections(CH1_SECTIONS),
    knowledge: CH1_KNOWLEDGE,
    techniques: CH1_TECHNIQUES,
    flashcards: CH1_FLASHCARDS,
    quests: CH1_QUESTS,
    problems: CH1_ALL_PROBLEMS,
  },
  {
    ...CH2_CONTENT,
    sections: cleanSections(CH2_CONTENT.sections),
    problems: CH2_PROBLEMS,
  },
  {
    ...CH3_CONTENT,
    sections: cleanSections(CH3_CONTENT.sections),
    problems: CH3_PROBLEMS,
  },
  {
    ...CH4_CONTENT,
    sections: cleanSections(CH4_CONTENT.sections),
    problems: CH4_PROBLEMS,
  },
  {
    ...CH5_CONTENT,
    sections: cleanSections(CH5_CONTENT.sections),
    problems: CH5_PROBLEMS,
  },
  {
    ...CH6_CONTENT,
    sections: cleanSections(CH6_CONTENT.sections),
    problems: CH6_PROBLEMS,
  },
  {
    ...CH7_CONTENT,
    sections: cleanSections(CH7_CONTENT.sections),
    problems: CH7_PROBLEMS,
  },
]

export const ALL_CALCULUS_PROBLEMS: MathPracticeProblem[] = CALCULUS_CHAPTERS.flatMap(
  (ch) => ch.problems,
)
