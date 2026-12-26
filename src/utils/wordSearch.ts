import type { VocabItem } from '../types/vocab'
import { getVocabReadings } from './romaji'

export interface SearchWord {
  item: VocabItem
  text: string
  path: number[]
}

function shuffle<T>(values: T[]) {
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[values[i], values[j]] = [values[j], values[i]]
  }
  return values
}

export function lineBetween(start: number, end: number, size: number) {
  const distance = Math.abs(end - start)
  const step = start % size === end % size ? size : 1
  if (step === 1 && Math.floor(start / size) !== Math.floor(end / size)) return []
  return Array.from({ length: distance / step + 1 }, (_, i) => Math.min(start, end) + step * i)
}

export function createWordSearch(vocab: VocabItem[], previous: SearchWord[] = []) {
  const recent = new Set(previous.map(word => word.text))
  const unique = new Map<string, VocabItem>()
  for (const item of shuffle([...vocab])) {
    const { cleanHiragana } = getVocabReadings(item.kanji, item.hiragana)
    const text = (cleanHiragana || item.kanji).normalize('NFKC')
      .split(/[/／、,（(]/)[0].replace(/[\s〜~…・。！？!?]/g, '')
    if (/^[ぁ-ゖァ-ヺー]{1,12}$/.test(text)) unique.set(text, item)
  }
  const candidates = [...unique.keys()]
    .sort((a, b) => Number(recent.has(a)) - Number(recent.has(b)))
    .slice(0, 9)
    .sort((a, b) => b.length - a.length)
  const size = Math.max(7, Math.ceil(Math.sqrt(candidates.join('').length * 1.5)), ...candidates.map(text => text.length))
  const cells = Array<string>(size * size).fill('')
  const words: SearchWord[] = []

  for (const text of candidates) {
    // Allow crossings, but never overwrite a letter or completely cover another word.
    const options: number[][] = []
    for (const step of [1, size]) {
      for (let start = 0; start < cells.length; start++) {
        const end = start + step * (text.length - 1)
        if (end >= cells.length) break
        const path = lineBetween(start, end, size)
        if (path.length !== text.length || !path.some(i => !cells[i])) continue
        if (path.every((i, k) => !cells[i] || cells[i] === text[k])) options.push(path)
      }
    }
    const horizontal = words.filter(w => w.path[1] === w.path[0] + 1).length
    const preferred = options.filter(path => {
      const isHorizontal = path[1] === path[0] + 1
      return horizontal * 2 === words.length || isHorizontal === (horizontal * 2 < words.length)
    })
    const choices = preferred.length ? preferred : options
    const path = choices[Math.floor(Math.random() * choices.length)]
    if (!path) continue
    path.forEach((i, k) => { cells[i] = text[k] })
    words.push({ item: unique.get(text)!, text, path })
  }

  const filler = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわん'
  const alphabet = filler + candidates.join('')
  return {
    size,
    words: shuffle(words),
    cells: cells.map(c => c || alphabet[Math.floor(Math.random() * alphabet.length)]),
  }
}
