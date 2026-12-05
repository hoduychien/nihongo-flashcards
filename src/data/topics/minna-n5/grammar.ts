import type { GrammarExtraTable, GrammarPoint } from '../../../types/vocab'
import { GRAMMAR_01_09 } from './grammar-01-09'
import { GRAMMAR_10_17 } from './grammar-10-17'
import { GRAMMAR_18_25 } from './grammar-18-25'
import { MINNA_EXTRA_TABLES } from './grammar-extras'

export interface LessonGrammarMeta {
  title: string
  subtitle: string
  grammar: GrammarPoint[]
  grammarExtras?: GrammarExtraTable[]
}

const RAW_MINNA_GRAMMAR: Record<number, LessonGrammarMeta> = {
  ...GRAMMAR_01_09,
  ...GRAMMAR_10_17,
  ...GRAMMAR_18_25,
}

export const MINNA_N5_GRAMMAR: Record<number, LessonGrammarMeta> = Object.fromEntries(
  Object.entries(RAW_MINNA_GRAMMAR).map(([numKey, meta]) => {
    const num = Number(numKey)
    const addedTables = MINNA_EXTRA_TABLES[num]
    if (!addedTables || addedTables.length === 0) return [num, meta]
    return [
      num,
      {
        ...meta,
        grammarExtras: [...(meta.grammarExtras ?? []), ...addedTables],
      },
    ]
  }),
) as Record<number, LessonGrammarMeta>
