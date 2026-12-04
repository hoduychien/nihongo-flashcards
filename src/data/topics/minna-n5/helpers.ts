import type { VocabItem } from '../../../types/vocab'

export type RawVocabTuple = [
  kanji: string,
  hiragana: string,
  meaning: string,
  sticker: string,
  exampleJa: string,
  exampleReading: string,
  exampleVi: string,
  grammarPoint: string,
]

export function buildLessonVocab(lessonNum: number, rows: RawVocabTuple[]): VocabItem[] {
  return rows.map((row, idx) => ({
    id: `minna-n5-l${lessonNum}-v${idx + 1}`,
    kanji: row[0],
    hiragana: row[1],
    meaning: row[2],
    sticker: row[3],
    example: {
      japanese: row[4],
      reading: row[5],
      vietnamese: row[6],
      grammarPoint: row[7],
    },
  }))
}
