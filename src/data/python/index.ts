import type { MathChapterBundle, MathPracticeProblem } from '../../types/learning'
import type { SortingSummaryRow } from '../../components/MathSubjectShell'
import { PY_CH1_CONTENT, PY_CH2_CONTENT, PY_CH3_CONTENT } from './ch1to3Content'
import {
  PY_CH4_CONTENT,
  PY_CH5_CONTENT,
  PY_CH6_CONTENT,
  SORTING_ALGORITHMS_TABLE,
} from './ch4to6Content'
import { PY_CH1_PROBLEMS } from './problems/ch1Problems'
import { PY_CH2_PROBLEMS } from './problems/ch2Problems'
import { PY_CH3_PROBLEMS } from './problems/ch3Problems'
import { PY_CH4_PROBLEMS } from './problems/ch4Problems'
import { PY_CH5_PROBLEMS } from './problems/ch5Problems'
import { PY_CH6_PROBLEMS } from './problems/ch6Problems'

function cleanSections(list: { code: string; title: string }[]) {
  return list.filter((s) => s.code !== '全部')
}

export const PYTHON_CHAPTERS: MathChapterBundle[] = [
  { ...PY_CH1_CONTENT, sections: cleanSections(PY_CH1_CONTENT.sections), problems: PY_CH1_PROBLEMS },
  { ...PY_CH2_CONTENT, sections: cleanSections(PY_CH2_CONTENT.sections), problems: PY_CH2_PROBLEMS },
  { ...PY_CH3_CONTENT, sections: cleanSections(PY_CH3_CONTENT.sections), problems: PY_CH3_PROBLEMS },
  { ...PY_CH4_CONTENT, sections: cleanSections(PY_CH4_CONTENT.sections), problems: PY_CH4_PROBLEMS },
  { ...PY_CH5_CONTENT, sections: cleanSections(PY_CH5_CONTENT.sections), problems: PY_CH5_PROBLEMS },
  { ...PY_CH6_CONTENT, sections: cleanSections(PY_CH6_CONTENT.sections), problems: PY_CH6_PROBLEMS },
]

export const ALL_PYTHON_PROBLEMS: MathPracticeProblem[] = PYTHON_CHAPTERS.flatMap(
  (ch) => ch.problems,
)

export const PYTHON_SORTING_SUMMARY: SortingSummaryRow[] = SORTING_ALGORITHMS_TABLE.map((row) => ({
  name: row.name,
  avg: row.avgTime,
  worst: row.worstTime,
  best: row.bestTime,
  space: row.space,
  stable: row.stable ? '稳定' : '不稳定',
  note: row.feature,
}))
