// Lightweight Hepburn Kana (Hiragana + Katakana) -> Romaji utility
// Also handles stripping/extracting inline "(romaji)" annotations (e.g. in JN5V_HCM26_08)

const DIGRAPHS: Record<string, string> = {
  // Hiragana digraphs
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  じゃ: 'ja', じゅ: 'ju', じょ: 'jo',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo',
  てぃ: 'ti', でぃ: 'di',
  // Katakana digraphs
  キャ: 'kya', キュ: 'kyu', キョ: 'kyo',
  シャ: 'sha', シュ: 'shu', ショ: 'sho',
  チャ: 'cha', チュ: 'chu', チョ: 'cho',
  ニャ: 'nya', ニュ: 'nyu', ニョ: 'nyo',
  ヒャ: 'hya', ヒュ: 'hyu', ヒョ: 'hyo',
  ミャ: 'mya', ミュ: 'myu', ミョ: 'myo',
  リャ: 'rya', リュ: 'ryu', リョ: 'ryo',
  ギャ: 'gya', ギュ: 'gyu', ギョ: 'gyo',
  ジャ: 'ja', ジュ: 'ju', ジョ: 'jo',
  ビャ: 'bya', ビュ: 'byu', ビョ: 'byo',
  ピャ: 'pya', ピュ: 'pyu', ピョ: 'pyo',
  ファ: 'fa', フィ: 'fi', フェ: 'fe', フォ: 'fo',
  ティ: 'ti', ディ: 'di', トゥ: 'tu', ドゥ: 'du',
  ウィ: 'wi', ウェ: 'we', ウォ: 'wo',
  ヴァ: 'va', ヴィ: 'vi', ヴェ: 've', ヴォ: 'vo',
  チェ: 'che', シェ: 'she', ジェ: 'je',
  ツァ: 'tsa', ツィ: 'tsi', ツェ: 'tse', ツォ: 'tso',
}

const MONOGRAPHS: Record<string, string> = {
  // Hiragana
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', を: 'o', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
  ゃ: 'ya', ゅ: 'yu', ょ: 'yo', ゎ: 'wa',
  // Katakana
  ア: 'a', イ: 'i', ウ: 'u', エ: 'e', オ: 'o',
  カ: 'ka', キ: 'ki', ク: 'ku', ケ: 'ke', コ: 'ko',
  サ: 'sa', シ: 'shi', ス: 'su', セ: 'se', ソ: 'so',
  タ: 'ta', チ: 'chi', ツ: 'tsu', テ: 'te', ト: 'to',
  ナ: 'na', ニ: 'ni', ヌ: 'nu', ネ: 'ne', ノ: 'no',
  ハ: 'ha', ヒ: 'hi', フ: 'fu', ヘ: 'he', ホ: 'ho',
  マ: 'ma', ミ: 'mi', ム: 'mu', メ: 'me', モ: 'mo',
  ヤ: 'ya', ユ: 'yu', ヨ: 'yo',
  ラ: 'ra', リ: 'ri', ル: 'ru', レ: 're', ロ: 'ro',
  ワ: 'wa', ヲ: 'o', ン: 'n',
  ガ: 'ga', ギ: 'gi', グ: 'gu', ゲ: 'ge', ゴ: 'go',
  ザ: 'za', ジ: 'ji', ズ: 'zu', ゼ: 'ze', ゾ: 'zo',
  ダ: 'da', ヂ: 'ji', ヅ: 'zu', デ: 'de', ド: 'do',
  バ: 'ba', ビ: 'bi', ブ: 'bu', ベ: 'be', ボ: 'bo',
  パ: 'pa', ピ: 'pi', プ: 'pu', ペ: 'pe', ポ: 'po',
  ァ: 'a', ィ: 'i', ゥ: 'u', ェ: 'e', ォ: 'o',
  ャ: 'ya', ュ: 'yu', ョ: 'yo', ヮ: 'wa', ヴ: 'vu',
  // Common Japanese punctuation
  '。': '.',
  '、': ', ',
  '？': '?',
  '！': '!',
  '「': '"',
  '」': '"',
  '・': ' · ',
  '～': '~',
  '（': '(',
  '）': ')',
}

const INLINE_ROMAJI_RE = /\s*\(([A-Za-z0-9~.\s/'-]+)\)\s*$/

/**
 * Strips trailing Latin-only "(romaji)" annotation from a reading string,
 * e.g. "ぎんこう (ginkou)" -> "ぎんこう".
 * Preserves Japanese parentheticals like "よん(し)".
 */
export function stripInlineRomaji(text: string): string {
  if (!text) return ''
  return text.replace(INLINE_ROMAJI_RE, '').trim()
}

/**
 * Extracts trailing Latin-only "(romaji)" annotation if present,
 * e.g. "ぎんこう (ginkou)" -> "ginkou".
 */
export function extractInlineRomaji(text: string): string | null {
  if (!text) return null
  const match = text.match(INLINE_ROMAJI_RE)
  return match ? match[1].trim() : null
}

/**
 * Converts Hiragana/Katakana text to Hepburn Romaji.
 */
export function kanaToRomaji(input: string): string {
  if (!input) return ''
  let out = ''
  let i = 0

  while (i < input.length) {
    const ch = input[i]

    // Sokuon (small tsu): doubles the next consonant
    if (ch === 'っ' || ch === 'ッ') {
      const nextPair = input.slice(i + 1, i + 3)
      const nextSingle = input[i + 1]
      const nextRomaji = DIGRAPHS[nextPair] ?? (nextSingle ? MONOGRAPHS[nextSingle] : undefined)
      if (nextRomaji && /^[a-z]/i.test(nextRomaji)) {
        out += nextRomaji.startsWith('ch') ? 't' : nextRomaji[0]
      }
      i += 1
      continue
    }

    // Long vowel mark (chouonpu)
    if (ch === 'ー') {
      const lastChar = out[out.length - 1]
      if (lastChar && /[aeiou]/i.test(lastChar)) {
        out += lastChar
      }
      i += 1
      continue
    }

    // Digraph check
    const pair = input.slice(i, i + 2)
    if (DIGRAPHS[pair]) {
      out += DIGRAPHS[pair]
      i += 2
      continue
    }

    // Syllabic n before vowel or y
    if (ch === 'ん' || ch === 'ン') {
      const nextPair = input.slice(i + 1, i + 3)
      const nextSingle = input[i + 1]
      const nextRomaji = DIGRAPHS[nextPair] ?? (nextSingle ? MONOGRAPHS[nextSingle] : undefined)
      if (nextRomaji && /^[aiueoy]/.test(nextRomaji)) {
        out += "n'"
      } else {
        out += 'n'
      }
      i += 1
      continue
    }

    if (MONOGRAPHS[ch] !== undefined) {
      out += MONOGRAPHS[ch]
      i += 1
      continue
    }

    out += ch
    i += 1
  }

  return out.replace(/\s{2,}/g, ' ').trim()
}

/**
 * Returns clean Hiragana (without inline romaji) and the Romaji reading for a VocabItem.
 */
export function getVocabReadings(kanji: string, hiragana: string): {
  cleanHiragana: string
  romaji: string
} {
  const inline = extractInlineRomaji(hiragana)
  const cleanHiragana = stripInlineRomaji(hiragana)
  const romaji = inline ?? kanaToRomaji(cleanHiragana || kanji)
  return { cleanHiragana, romaji }
}
