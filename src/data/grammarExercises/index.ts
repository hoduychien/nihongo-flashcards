import type { GrammarExercise } from '../../utils/sentenceBuilder'
import { HIRA_KATA_GRAMMAR_EXERCISES } from './hiraKata'
import { JN5V_GRAMMAR_EXERCISES } from './jn5v'
import { MARUGOTO_GRAMMAR_EXERCISES } from './marugoto'
import { MINNA_GRAMMAR_EXERCISES } from './minna'
import { TONG_HOP_GRAMMAR_EXERCISES } from './tongHop'

export const CURATED_GRAMMAR_EXERCISES: GrammarExercise[] = [
  ...MINNA_GRAMMAR_EXERCISES,
  ...MARUGOTO_GRAMMAR_EXERCISES,
  ...JN5V_GRAMMAR_EXERCISES,
  ...TONG_HOP_GRAMMAR_EXERCISES,
  ...HIRA_KATA_GRAMMAR_EXERCISES,
]
