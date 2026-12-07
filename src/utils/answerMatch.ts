import { getVocabReadings, kanaToRomaji } from './romaji'

export type MatchStatus = 'exact' | 'close' | 'wrong'

export interface AnswerEvaluation {
  isCorrect: boolean
  status: MatchStatus
  matchedTarget?: string
  reason?: string
}

/**
 * Removes Vietnamese diacritics and lowercases text.
 */
export function stripDiacritics(input: string): string {
  return input
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

function normalizeViBase(input: string): string {
  return input
    .toLowerCase()
    .replace(/[?!.,~〜～—–\-_'""“”‘’…:;•·]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function stripParenthetical(input: string): string {
  return input.replace(/\([^)]*\)/g, ' ').replace(/（[^）]*）/g, ' ').replace(/\s+/g, ' ').trim()
}

// Common optional Vietnamese classifiers/filler words that learners often omit or swap
const VI_STOP_WORDS = new Set([
  'cai', 'chiec', 'qua', 'trai', 'con', 'quyen', 'cuon', 'to', 'cay', 'bong',
  'nguoi', 'viec', 'su', 'mau', 'tieng', 'nuoc', 'thu', 'ngay', 'thang', 'luc',
  'buoi', 'mon', 'bo', 'can', 'ngoi', 'doi', 'vien', 'hat', 'la', 'tam',
  'bi', 'duoc', 'lam', 'di', 'co', 'cua', 'cho', 'la', 'mot', 'cac', 'nhung',
  'dang', 'se', 'da', 'rat', 'hoi', 'kha', 'hay', 'hoac', 'va', 'trong', 'o', 'tai',
])

// Synonym groups (diacritic-stripped) for common everyday Japanese N5/A1 meanings
const VI_SYNONYM_GROUPS: string[][] = [
  ['o', 'du', 'cay du', 'cai o'],
  ['tui', 'cap', 'cap sach', 'tui xach', 'ba lo', 'balo'],
  ['o to', 'xe hoi', 'xe o to', 'xe con'],
  ['xe may', 'mo to', 'xe gan may'],
  ['xe buyt', 'xe bus', 'bus'],
  ['xe dap', 'dap xe'],
  ['tau dien', 'tau hoa', 'xe lua'],
  ['may bay', 'phi co'],
  ['dien thoai', 'dt', 'di dong', 'dien thoai di dong'],
  ['may tinh', 'laptop', 'pc', 'vi tinh', 'may vi tinh'],
  ['nha', 'ngoi nha', 'can nha', 'gia dinh'],
  ['phong', 'can phong', 'gian phong'],
  ['ban', 'ban be', 'nguoi ban'],
  ['giao vien', 'thay giao', 'co giao', 'thay', 'co', 'giang vien'],
  ['hoc sinh', 'sinh vien', 'hoc vien'],
  ['bo', 'ba', 'cha', 'tia'],
  ['me', 'ma', 'u'],
  ['anh', 'anh trai'],
  ['chi', 'chi gai'],
  ['em', 'em trai', 'em gai'],
  ['ong', 'ong noi', 'ong ngoai'],
  ['ba', 'ba noi', 'ba ngoai'],
  ['vo', 'ba xa'],
  ['chong', 'ong xa'],
  ['tre em', 'tre con', 'em be', 'con nit', 'be'],
  ['to', 'lon', 'bu'],
  ['nho', 'be', 'ti'],
  ['dep', 'xinh', 'xinh dep', 'sach dep', 'sach se', 'sach'],
  ['ngon', 'thom ngon'],
  ['dat', 'mac', 'cao'],
  ['re', 'binh dan'],
  ['nong', 'am', 'nong buc'],
  ['lanh', 'ret', 'mat', 'mat me', 'lanh leo'],
  ['nhanh', 'mau', 'som'],
  ['cham', 'muon', 'tre', 'cham chap'],
  ['nhieu', 'dong', 'dong duc'],
  ['it', 'hiem', 'vang'],
  ['kho', 'kho khan'],
  ['de', 'de dang', 'don gian'],
  ['vui', 'vui ve', 'thu vi', 'hay'],
  ['buon', 'buon ba', 'chan'],
  ['khoe', 'khoe manh', 'manh khoe'],
  ['om', 'benh', 'bi om', 'dau om'],
  ['met', 'met moi'],
  ['ban', 'ban ron'],
  ['ranh', 'ranh roi', 'nhan roi'],
  ['tot', 'hay', 'gioi', 'tuyet'],
  ['xau', 'te', 'do', 'kem'],
  ['cu', 'xua', 'cu ky'],
  ['moi', 'moi me'],
  ['xa', 'xa xoi'],
  ['gan', 'lan can', 'ke ben'],
  ['thap', 'lun'],
  ['dai', 'lau'],
  ['ngan', 'mau'],
  ['sang', 'buoi sang', 'sang som'],
  ['trua', 'buoi trua'],
  ['chieu', 'buoi chieu'],
  ['toi', 'buoi toi', 'dem', 'ban dem'],
  ['hom nay', 'ngay hom nay', 'bua nay'],
  ['ngay mai', 'mai'],
  ['hom qua', 'qua'],
  ['mua', 'mua sam'],
  ['an', 'dung bua', 'an uong'],
  ['uong', 'dung'],
  ['xem', 'nhin', 'ngam', 'coi'],
  ['nghe', 'lang nghe', 'nghe nhac'],
  ['noi', 'ke', 'tro chuyen', 'noi chuyen', 'phat bieu'],
  ['viet', 'ghi', 've', 'chep'],
  ['doc', 'doc sach'],
  ['hoc', 'hoc tap', 'nghien cuu'],
  ['lam viec', 'lam', 'di lam', 'cong viec', 'viec lam'],
  ['nghi', 'nghi ngoi', 'nghi phep'],
  ['ngu', 'di ngu'],
  ['day', 'thuc day', 'ngu day'],
  ['ve', 'tro ve', 'quay ve', 've nha'],
  ['den', 'toi', 'den noi'],
  ['gap', 'gap go'],
  ['goi', 'keu'],
  ['cho', 'doi', 'cho doi'],
  ['muon', 'vay'],
  ['tra', 'tra lai', 'thanh toan'],
  ['tang', 'cho', 'bieu'],
  ['nhan', 'duoc nhan', 'tiep nhan'],
  ['day', 'chi', 'huong dan', 'giang day'],
  ['hoi', 'thac mac'],
  ['biet', 'hieu', 'nam ro'],
  ['quen', 'bo quen'],
  ['nho', 'ghi nho', 'thuoc'],
  ['thich', 'yeu thich', 'me'],
  ['ghet', 'khong thich'],
  ['can', 'can thiet'],
  ['muon', 'mong muon', 'uoc'],
  ['ca phe', 'cafe', 'coffee'],
  ['tra', 'nuoc tra', 'che'],
  ['nuoc', 'nuoc loc', 'nuoc uong'],
  ['com', 'bua an', 'bua com'],
  ['banh mi', 'banh my'],
  ['trung', 'trung ga'],
  ['sua', 'sua tuoi', 'sua bo'],
  ['tien', 'tien bac', 'tien te'],
  ['gia', 'gia ca', 'gia tien'],
  ['cua hang', 'tiem', 'quan', 'shop'],
  ['sieu thi', 'cho'],
  ['benh vien', 'nha thuong'],
  ['truong hoc', 'truong'],
  ['cong ty', 'van phong', 'hang'],
  ['nha ga', 'ga', 'ga tau', 'ga dien', 'ga tau dien'],
  ['san bay', 'phi truong'],
  ['khach san', 'hotel', 'nha nghi'],
  ['nha hang', 'quan an', 'tiem an'],
  ['quan ca phe', 'tiem ca phe', 'quan cafe'],
  ['thu vien', 'nha sach'],
  ['nha ve sinh', 'toilet', 'wc', 'phong ve sinh'],
  ['ao', 'quan ao', 'trang phuc', 'do'],
  ['giay', 'doi giay'],
  ['mu', 'non'],
  ['kinh', 'mat kinh', 'kinh mat'],
  ['dong ho', 'dong ho deo tay'],
  ['chia khoa', 'khoa'],
  ['but', 'viet', 'cay but'],
  ['but chi', 'viet chi'],
  ['vo', 'tap', 'so', 'so tay', 'quyen vo'],
  ['sach', 'quyen sach', 'cuon sach'],
  ['tu dien', 'quyen tu dien'],
  ['bao', 'to bao'],
  ['anh', 'hinh', 'hinh anh', 'buc anh', 'tam anh'],
  ['phim', 'bo phim', 'dien anh'],
  ['nhac', 'am nhac'],
  ['bai hat', 'ca khuc'],
  ['the thao', 'van dong'],
  ['bong da', 'da banh', 'da bong'],
  ['boi', 'boi loi'],
  ['du lich', 'di choi', 'chuyen di'],
  ['thoi tiet', 'troi'],
  ['mua', 'troi mua'],
  ['nang', 'troi nang'],
  ['tuyet', 'tuyet roi'],
  ['mua xuan', 'xuan'],
  ['mua ha', 'mua he', 'he'],
  ['mua thu', 'thu'],
  ['mua dong', 'dong'],
  ['xin chao', 'chao'],
  ['cam on', 'cam on nhieu', 'da ta'],
  ['xin loi', 'loi', 'thu loi'],
  ['tam biet', 'chao tam biet', 'bye'],
  ['yen', 'yen nhat'],
  ['tuoi', 'so tuoi'],
  ['gio', 'tieng', 'tieng dong ho'],
  ['phut', 'so phut'],
  ['may', 'bao nhieu'],
  ['ben phai', 'phai'],
  ['ben trai', 'trai'],
  ['phia truoc', 'truoc', 'dang truoc'],
  ['phia sau', 'sau', 'dang sau'],
  ['ben tren', 'tren', 'o tren'],
  ['ben duoi', 'duoi', 'o duoi'],
  ['ben trong', 'trong', 'o trong'],
  ['ben ngoai', 'ngoai', 'o ngoai'],
  ['ben canh', 'canh', 'ke ben', 'sat ben'],
  ['o giua', 'giua'],
]

// Build fast lookup map: phrase -> set of synonym group indices
const SYNONYM_MAP = new Map<string, number[]>()
VI_SYNONYM_GROUPS.forEach((group, idx) => {
  for (const term of group) {
    const existing = SYNONYM_MAP.get(term)
    if (existing) {
      existing.push(idx)
    } else {
      SYNONYM_MAP.set(term, [idx])
    }
  }
})

function areSynonyms(a: string, b: string): boolean {
  const groupsA = SYNONYM_MAP.get(a)
  const groupsB = SYNONYM_MAP.get(b)
  if (!groupsA || !groupsB) return false
  return groupsA.some((g) => groupsB.includes(g))
}

/**
 * Standard Levenshtein edit distance.
 */
function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  if (a.length === 0) return b.length
  if (b.length === 0) return a.length

  const prev = new Array<number>(b.length + 1)
  const curr = new Array<number>(b.length + 1)
  for (let j = 0; j <= b.length; j++) prev[j] = j

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost)
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j]
  }
  return prev[b.length]
}

function stringSimilarity(a: string, b: string): number {
  const maxLen = Math.max(a.length, b.length)
  if (maxLen === 0) return 1
  return 1 - levenshtein(a, b) / maxLen
}

function getCoreTokens(text: string): string[] {
  const tokens = text.split(' ').filter(Boolean)
  const filtered = tokens.filter((t) => !VI_STOP_WORDS.has(t))
  return filtered.length > 0 ? filtered : tokens
}

function extractViCandidates(meaning: string): string[] {
  const rawSet = new Set<string>()
  const add = (s: string) => {
    const norm = normalizeViBase(s)
    if (norm) rawSet.add(norm)
  }

  add(meaning)
  const noParen = stripParenthetical(meaning)
  add(noParen)

  // Split by common separators: / , ; ・ |
  const parts = noParen.split(/[/,;・|]+/)
  for (const part of parts) {
    add(part)
    // Also split "hoặc" / "hay"
    for (const sub of part.split(/\b(?:hoặc|hay)\b/i)) {
      add(sub)
    }
  }

  return Array.from(rawSet)
}

/**
 * Evaluates a Vietnamese typed answer against the official Vietnamese meaning.
 * Forgiving of missing diacritics, partial multi-meaning answers, optional classifiers,
 * synonyms, and minor spelling typos.
 */
export function evaluateVietnameseAnswer(
  userInput: string,
  targetMeaning: string,
): AnswerEvaluation {
  const rawUser = normalizeViBase(userInput)
  if (!rawUser) {
    return { isCorrect: false, status: 'wrong' }
  }

  const userAscii = stripDiacritics(rawUser)
  const candidates = extractViCandidates(targetMeaning)

  // Reject single-char garbage unless a candidate itself is 1 char (e.g. "ô", "1")
  if (userAscii.length === 1 && !candidates.some((c) => stripDiacritics(c) === userAscii)) {
    return { isCorrect: false, status: 'wrong' }
  }

  // 1. Exact match (with diacritics) against full meaning or any split candidate
  for (const cand of candidates) {
    if (rawUser === cand) {
      return { isCorrect: true, status: 'exact', matchedTarget: cand }
    }
  }

  // 2. Diacritic-insensitive exact match
  for (const cand of candidates) {
    const candAscii = stripDiacritics(cand)
    if (userAscii === candAscii) {
      return {
        isCorrect: true,
        status: 'close',
        matchedTarget: cand,
        reason: 'Đúng nghĩa (khác dấu)',
      }
    }
  }

  // 3. Direct synonym match (full phrase or core phrase without classifiers)
  const userCore = getCoreTokens(userAscii).join(' ')
  for (const cand of candidates) {
    const candAscii = stripDiacritics(cand)
    const candCore = getCoreTokens(candAscii).join(' ')

    if (userCore && candCore && userCore === candCore) {
      return {
        isCorrect: true,
        status: 'close',
        matchedTarget: cand,
        reason: 'Sát nghĩa',
      }
    }

    if (
      areSynonyms(userAscii, candAscii) ||
      areSynonyms(userCore, candCore) ||
      areSynonyms(userAscii, candCore) ||
      areSynonyms(userCore, candAscii)
    ) {
      return {
        isCorrect: true,
        status: 'close',
        matchedTarget: cand,
        reason: 'Từ đồng nghĩa',
      }
    }
  }

  // 4. Token-level overlap (handles e.g. "nhà ga" for "ga tàu điện", "bánh" for "bánh ngọt",
  //    or user typing extra polite/explanatory words like "đi ăn cơm" for "ăn cơm")
  const userTokens = getCoreTokens(userAscii)
  for (const cand of candidates) {
    const candAscii = stripDiacritics(cand)
    const candTokens = getCoreTokens(candAscii)
    if (userTokens.length === 0 || candTokens.length === 0) continue

    let matchedUserCount = 0
    for (const ut of userTokens) {
      const hit = candTokens.some(
        (ct) =>
          ct === ut ||
          areSynonyms(ut, ct) ||
          (ut.length >= 3 && ct.length >= 3 && levenshtein(ut, ct) <= 1),
      )
      if (hit) matchedUserCount += 1
    }

    let matchedCandCount = 0
    for (const ct of candTokens) {
      const hit = userTokens.some(
        (ut) =>
          ut === ct ||
          areSynonyms(ut, ct) ||
          (ut.length >= 3 && ct.length >= 3 && levenshtein(ut, ct) <= 1),
      )
      if (hit) matchedCandCount += 1
    }

    const userPrecision = matchedUserCount / userTokens.length
    const candRecall = matchedCandCount / candTokens.length

    // High precision & decent recall, or user wrote a superset containing all core tokens
    if (
      (userPrecision >= 0.75 && candRecall >= 0.5) ||
      (candRecall === 1 && userPrecision >= 0.5)
    ) {
      return {
        isCorrect: true,
        status: 'close',
        matchedTarget: cand,
        reason: 'Sát nghĩa',
      }
    }
  }

  // 5. Fuzzy typo tolerance (Levenshtein distance on core words without classifiers)
  if (userCore.length >= 3) {
    for (const cand of candidates) {
      const candAscii = stripDiacritics(cand)
      const candCore = getCoreTokens(candAscii).join(' ')
      if (!candCore || candCore.length < 3) continue

      const dist = levenshtein(userCore, candCore)
      const sim = stringSimilarity(userCore, candCore)

      if (
        (candCore.length >= 3 && candCore.length <= 5 && dist <= 1 && sim >= 0.67) ||
        (candCore.length >= 6 && candCore.length <= 10 && dist <= 2 && sim >= 0.75) ||
        (candCore.length > 10 && sim >= 0.76)
      ) {
        return {
          isCorrect: true,
          status: 'close',
          matchedTarget: cand,
          reason: 'Sát đáp án (sai chính tả nhẹ)',
        }
      }
    }
  }

  return { isCorrect: false, status: 'wrong' }
}

/**
 * Converts Katakana characters in a string to Hiragana for comparison.
 */
function katakanaToHiragana(str: string): string {
  return str.replace(/[\u30a1-\u30f6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60),
  )
}

function normalizeJapanese(input: string): string {
  return katakanaToHiragana(input)
    .replace(/[\s・/、。？！?!~〜～「」()（）\-]/g, '')
    .trim()
}

function normalizeRomajiLoose(input: string): string {
  return stripDiacritics(input)
    .replace(/['’\-\s·.,?!~〜～()]/g, '')
    .replace(/ou/g, 'o')
    .replace(/oo/g, 'o')
    .replace(/uu/g, 'u')
    .replace(/ee/g, 'e')
    .replace(/shi/g, 'si')
    .replace(/chi/g, 'ti')
    .replace(/tsu/g, 'tu')
    .replace(/fu/g, 'hu')
    .replace(/ji/g, 'zi')
    .replace(/dzu/g, 'zu')
    .replace(/wo/g, 'o')
}

function splitJpParts(raw: string): string[] {
  const results = new Set<string>()
  const trimmed = raw.trim()
  if (trimmed) results.add(trimmed)

  const noParen = stripParenthetical(trimmed)
  if (noParen) results.add(noParen)

  for (const part of noParen.split(/[/・,、]+/)) {
    const p = part.trim()
    if (p) results.add(p)
  }

  // Also extract Japanese alternatives inside parentheses like "よん(し)" -> "し"
  const parenMatches = trimmed.matchAll(/[（(]([^)）]+)[)）]/g)
  for (const m of parenMatches) {
    const inner = m[1].trim()
    if (inner && /[\u3040-\u30ff\u4e00-\u9faf]/.test(inner)) {
      results.add(inner)
    }
  }

  return Array.from(results)
}

/**
 * Evaluates a Japanese typed answer (Kanji, Hiragana, Katakana, or Romaji)
 * against a VocabItem's kanji + hiragana readings.
 */
export function evaluateJapaneseAnswer(
  userInput: string,
  targetKanji: string,
  targetHiragana: string,
): AnswerEvaluation {
  const trimmed = userInput.trim()
  if (!trimmed) {
    return { isCorrect: false, status: 'wrong' }
  }

  const { cleanHiragana, romaji } = getVocabReadings(targetKanji, targetHiragana)

  const jpTargets = new Set<string>()
  for (const p of splitJpParts(targetKanji)) jpTargets.add(p)
  for (const p of splitJpParts(cleanHiragana)) jpTargets.add(p)

  const userJpNorm = normalizeJapanese(trimmed)

  // 1. Exact Kana / Kanji match
  for (const t of jpTargets) {
    const tNorm = normalizeJapanese(t)
    if (tNorm && userJpNorm === tNorm) {
      return { isCorrect: true, status: 'exact', matchedTarget: t }
    }
  }

  // 2. Romaji exact / loose match (for users typing on Latin keyboard)
  const isLatinInput = /^[A-Za-z0-9\s'\-.,?!~āīūēōĀĪŪĒŌ]+$/.test(trimmed)
  if (isLatinInput) {
    const userRomajiStrict = stripDiacritics(trimmed).replace(/[\s'\-.,?!~]/g, '')
    const userRomajiLoose = normalizeRomajiLoose(trimmed)

    const romajiTargets = new Set<string>()
    if (romaji) romajiTargets.add(romaji)
    for (const p of splitJpParts(cleanHiragana)) {
      const r = kanaToRomaji(p)
      if (r) romajiTargets.add(r)
    }

    for (const rt of romajiTargets) {
      const rtStrict = stripDiacritics(rt).replace(/[\s'\-.,?!~·]/g, '')
      const rtLoose = normalizeRomajiLoose(rt)

      if (rtStrict && userRomajiStrict === rtStrict) {
        return { isCorrect: true, status: 'exact', matchedTarget: rt }
      }
      if (rtLoose && userRomajiLoose === rtLoose) {
        return {
          isCorrect: true,
          status: 'close',
          matchedTarget: rt,
          reason: 'Đúng cách đọc Romaji',
        }
      }
      // Small typo tolerance in Romaji (e.g. missing double consonant or 1 char off)
      if (rtLoose.length >= 4 && levenshtein(userRomajiLoose, rtLoose) <= 1) {
        return {
          isCorrect: true,
          status: 'close',
          matchedTarget: rt,
          reason: 'Sát cách đọc Romaji',
        }
      }
      if (rtLoose.length >= 7 && stringSimilarity(userRomajiLoose, rtLoose) >= 0.8) {
        return {
          isCorrect: true,
          status: 'close',
          matchedTarget: rt,
          reason: 'Sát cách đọc Romaji',
        }
      }
    }
  }

  // 3. Small Kana typo tolerance (e.g. 1 character off in a 4+ kana word)
  for (const t of jpTargets) {
    const tNorm = normalizeJapanese(t)
    if (tNorm.length >= 4 && levenshtein(userJpNorm, tNorm) <= 1) {
      return {
        isCorrect: true,
        status: 'close',
        matchedTarget: t,
        reason: 'Sát đáp án tiếng Nhật',
      }
    }
  }

  return { isCorrect: false, status: 'wrong' }
}
