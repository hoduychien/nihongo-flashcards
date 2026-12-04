import type { GrammarExtraTable, GrammarPoint } from '../../../types/vocab'
import { GRAMMAR_01_09 } from './grammar-01-09'
import { GRAMMAR_10_17 } from './grammar-10-17'
import { GRAMMAR_18_25 } from './grammar-18-25'

export interface LessonGrammarMeta {
  title: string
  subtitle: string
  grammar: GrammarPoint[]
  grammarExtras?: GrammarExtraTable[]
}

export const MINNA_N5_GRAMMAR: Record<number, LessonGrammarMeta> = {
  ...GRAMMAR_01_09,
  ...GRAMMAR_10_17,
  ...GRAMMAR_18_25,
}
