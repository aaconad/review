import type { MathChapterBundle } from '../../types/learning'
import {
  LINALG_CH1_CONTENT,
  LINALG_CH2_CONTENT,
  LINALG_CH3_CONTENT,
} from './ch1to3Content'
import { LINALG_CH4_CONTENT, LINALG_CH5_CONTENT } from './ch4to5Content'
import { ALL_LINALG_PROBLEMS } from './linalgProblems'

const RAW_CHAPTERS = [
  LINALG_CH1_CONTENT,
  LINALG_CH2_CONTENT,
  LINALG_CH3_CONTENT,
  LINALG_CH4_CONTENT,
  LINALG_CH5_CONTENT,
]

export const LINALG_CHAPTERS: MathChapterBundle[] = RAW_CHAPTERS.map((ch) => ({
  ...ch,
  problems: ALL_LINALG_PROBLEMS.filter((p) => p.chapterId === ch.id),
}))

export { ALL_LINALG_PROBLEMS }
