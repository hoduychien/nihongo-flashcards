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
  return input
    .replace(/\([^)]*\)/g, ' ')
    .replace(/（[^）]*）/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Leading Vietnamese classifiers / optional prefixes (WITH diacritics so they never
 * collide with unrelated words like "qua" in "hôm qua" vs "quả" in "quả táo").
 */
const LEADING_CLASSIFIERS_DIACRITIC = [
  'cái', 'chiếc', 'quả', 'trái', 'con', 'quyển', 'cuốn', 'tờ', 'cây', 'bông',
  'đóa', 'ngôi', 'căn', 'bộ', 'tấm', 'bức', 'đôi', 'viên', 'hạt', 'món',
  'buổi', 'màu', 'việc', 'sự', 'bài', 'cơn', 'chuyến', 'người', 'con người',
]

// Non-diacritic equivalents, ONLY stripped from user input when user typed without diacritics
// AND only as a leading prefix of a 2+ word phrase.
const LEADING_CLASSIFIERS_ASCII = new Set([
  'cai', 'chiec', 'qua', 'trai', 'con', 'quyen', 'cuon', 'to', 'cay', 'bong',
  'doa', 'ngoi', 'can', 'bo', 'tam', 'buc', 'doi', 'vien', 'hat', 'mon',
  'buoi', 'mau', 'viec', 'su', 'bai', 'con', 'chuyen', 'nguoi',
])

const NEGATION_WORDS_DIACRITIC = new Set(['không', 'chưa', 'chẳng', 'đừng', 'khỏi'])
const NEGATION_WORDS_ASCII = new Set(['khong', 'chua', 'chang', 'dung', 'khoi'])

/**
 * Synonym groups WITH proper Vietnamese diacritics!
 * We always look up the TARGET (which has proper diacritics) to find its exact synonym group(s),
 * preventing homograph collisions like:
 * - "mua" (buy) vs "mưa" (rain)
 * - "mượn" (borrow) vs "muốn" (want) vs "muộn" (late)
 * - "chờ" (wait) vs "cho" (give) vs "chợ" (market) vs "chó" (dog)
 * - "bạn" (friend) vs "bận" (busy) vs "bàn" (table) vs "bán" (sell)
 * - "đắt" (expensive) vs "đất" (land) vs "đặt" (put)
 */
const VI_SYNONYM_GROUPS: string[][] = [
  ['ô', 'dù', 'cái ô', 'cái dù', 'cây dù', 'chiếc ô'],
  ['túi', 'cặp', 'cặp sách', 'túi xách', 'ba lô', 'balo'],
  ['ô tô', 'xe hơi', 'xe ô tô', 'xe con'],
  ['xe máy', 'mô tô', 'xe gắn máy'],
  ['xe buýt', 'xe bus', 'bus'],
  ['tàu điện', 'tàu hỏa', 'xe lửa'],
  ['máy bay', 'phi cơ'],
  ['điện thoại', 'điện thoại di động', 'di động', 'đt'],
  ['máy tính', 'laptop', 'pc', 'máy vi tính', 'vi tính'],
  ['nhà', 'ngôi nhà', 'căn nhà'],
  ['phòng', 'căn phòng', 'gian phòng'],
  ['bạn', 'bạn bè', 'người bạn'],
  ['giáo viên', 'thầy giáo', 'cô giáo', 'thầy', 'cô', 'giảng viên'],
  ['học sinh', 'sinh viên', 'học viên'],
  ['bố', 'ba', 'cha', 'tía'],
  ['mẹ', 'má', 'u'],
  ['anh', 'anh trai'],
  ['chị', 'chị gái'],
  ['ông', 'ông nội', 'ông ngoại'],
  ['bà', 'bà nội', 'bà ngoại'],
  ['vợ', 'bà xã'],
  ['chồng', 'ông xã'],
  ['trẻ em', 'trẻ con', 'em bé', 'con nít'],
  ['to', 'lớn', 'to lớn', 'bự'],
  ['nhỏ', 'bé', 'nhỏ bé'],
  ['đẹp', 'xinh', 'xinh đẹp', 'sạch đẹp'],
  ['sạch sẽ', 'sạch', 'gọn gàng'],
  ['ngon', 'thơm ngon'],
  ['đắt', 'mắc', 'đắt đỏ'],
  ['rẻ', 'bình dân'],
  ['nóng', 'nóng bức', 'nóng nực'],
  ['ấm', 'ấm áp'],
  ['lạnh', 'rét', 'lạnh lẽo'],
  ['mát', 'mát mẻ'],
  ['nhanh', 'mau', 'nhanh chóng'],
  ['sớm', 'nhanh'],
  ['chậm', 'chậm chạp'],
  ['muộn', 'trễ'],
  ['nhiều', 'đông', 'đông đúc'],
  ['ít', 'hiếm', 'vắng'],
  ['khó', 'khó khăn'],
  ['dễ', 'dễ dàng', 'đơn giản'],
  ['vui', 'vui vẻ'],
  ['thú vị', 'hay', 'hấp dẫn'],
  ['buồn', 'buồn bã'],
  ['chán', 'nhàm chán', 'buồn chán'],
  ['khỏe', 'khỏe mạnh', 'mạnh khỏe'],
  ['ốm', 'bệnh', 'bị ốm', 'đau ốm'],
  ['mệt', 'mệt mỏi'],
  ['bận', 'bận rộn'],
  ['rảnh', 'rảnh rỗi', 'nhàn rỗi'],
  ['xấu', 'tệ', 'kém'],
  ['cũ', 'xưa', 'cũ kỹ'],
  ['mới', 'mới mẻ'],
  ['xa', 'xa xôi'],
  ['gần', 'lân cận', 'kề bên'],
  ['thấp', 'lùn'],
  ['sáng', 'buổi sáng', 'sáng sớm'],
  ['trưa', 'buổi trưa'],
  ['chiều', 'buổi chiều'],
  ['tối', 'buổi tối', 'ban đêm', 'đêm'],
  ['hôm nay', 'ngày hôm nay', 'bữa nay'],
  ['ngày mai', 'mai'],
  ['hôm qua', 'ngày hôm qua'],
  ['mua', 'mua sắm'],
  ['ăn', 'dùng bữa', 'ăn uống', 'ăn cơm'],
  ['uống', 'uống nước'],
  ['xem', 'nhìn', 'ngắm', 'coi'],
  ['nghe', 'lắng nghe'],
  ['nói', 'nói chuyện', 'trò chuyện', 'kể'],
  ['viết', 'ghi', 'ghi chép'],
  ['đọc', 'đọc sách'],
  ['học', 'học tập'],
  ['làm việc', 'đi làm', 'công việc', 'việc làm'],
  ['nghỉ', 'nghỉ ngơi', 'nghỉ phép'],
  ['ngủ', 'đi ngủ'],
  ['dậy', 'thức dậy', 'ngủ dậy'],
  ['về', 'trở về', 'quay về', 'về nhà'],
  ['đến', 'tới', 'đến nơi'],
  ['gặp', 'gặp gỡ'],
  ['gọi', 'kêu'],
  ['chờ', 'đợi', 'chờ đợi'],
  ['mượn', 'vay'],
  ['trả', 'trả lại'],
  ['tặng', 'cho', 'biếu'],
  ['nhận', 'được nhận'],
  ['dạy', 'chỉ', 'hướng dẫn', 'giảng dạy'],
  ['hỏi', 'thắc mắc'],
  ['biết', 'hiểu', 'nắm rõ'],
  ['quên', 'bỏ quên'],
  ['nhớ', 'ghi nhớ'],
  ['thích', 'yêu thích'],
  ['ghét', 'không thích'],
  ['cần', 'cần thiết'],
  ['muốn', 'mong muốn'],
  ['cà phê', 'cafe', 'coffee'],
  ['trà', 'nước trà', 'chè'],
  ['nước', 'nước lọc', 'nước uống'],
  ['cơm', 'bữa ăn', 'bữa cơm'],
  ['bánh mì', 'bánh mỳ'],
  ['trứng', 'trứng gà'],
  ['sữa', 'sữa tươi', 'sữa bò'],
  ['tiền', 'tiền bạc', 'tiền tệ'],
  ['giá', 'giá cả', 'giá tiền'],
  ['cửa hàng', 'tiệm', 'quán', 'shop'],
  ['bệnh viện', 'nhà thương'],
  ['trường học', 'trường'],
  ['công ty', 'hãng'],
  ['nhà ga', 'ga', 'ga tàu', 'ga tàu điện', 'ga điện'],
  ['sân bay', 'phi trường'],
  ['khách sạn', 'hotel'],
  ['nhà hàng', 'quán ăn', 'tiệm ăn'],
  ['quán cà phê', 'tiệm cà phê', 'quán cafe'],
  ['nhà vệ sinh', 'toilet', 'wc', 'phòng vệ sinh'],
  ['quần áo', 'trang phục', 'áo quần'],
  ['giày', 'đôi giày'],
  ['mũ', 'nón'],
  ['kính', 'mắt kính', 'kính mắt'],
  ['đồng hồ', 'đồng hồ đeo tay'],
  ['chìa khóa', 'khóa'],
  ['bút', 'viết', 'cây bút'],
  ['bút chì', 'viết chì'],
  ['vở', 'tập', 'sổ', 'sổ tay', 'quyển vở'],
  ['sách', 'quyển sách', 'cuốn sách'],
  ['từ điển', 'quyển từ điển'],
  ['báo', 'tờ báo'],
  ['ảnh', 'hình', 'hình ảnh', 'bức ảnh', 'tấm ảnh'],
  ['phim', 'bộ phim', 'điện ảnh'],
  ['nhạc', 'âm nhạc'],
  ['bài hát', 'ca khúc'],
  ['thể thao', 'vận động'],
  ['bóng đá', 'đá banh', 'đá bóng'],
  ['bơi', 'bơi lội'],
  ['du lịch', 'đi chơi', 'chuyến đi'],
  ['thời tiết', 'trời'],
  ['mưa', 'trời mưa'],
  ['nắng', 'trời nắng'],
  ['tuyết', 'tuyết rơi'],
  ['mùa xuân', 'xuân'],
  ['mùa hạ', 'mùa hè', 'hè'],
  ['mùa thu', 'thu'],
  ['mùa đông', 'đông'],
  ['xin chào', 'chào'],
  ['cảm ơn', 'cám ơn'],
  ['xin lỗi', 'thứ lỗi'],
  ['tạm biệt', 'chào tạm biệt', 'bye'],
  ['yên', 'yên nhật'],
  ['mấy', 'bao nhiêu'],
  ['bên phải', 'phải', 'phía phải'],
  ['bên trái', 'trái', 'phía trái'],
  ['phía trước', 'trước', 'đằng trước', 'bên trước'],
  ['phía sau', 'sau', 'đằng sau', 'bên sau'],
  ['bên trên', 'trên', 'ở trên', 'phía trên'],
  ['bên dưới', 'dưới', 'ở dưới', 'phía dưới'],
  ['bên trong', 'trong', 'ở trong', 'phía trong'],
  ['bên ngoài', 'ngoài', 'ở ngoài', 'phía ngoài'],
  ['bên cạnh', 'cạnh', 'kề bên', 'sát bên'],
  ['ở giữa', 'giữa'],
]

// Lookup map keyed by diacritic-preserved normalized term -> list of synonym groups
const SYNONYM_MAP_DIACRITIC = new Map<string, string[][]>()
for (const group of VI_SYNONYM_GROUPS) {
  for (const term of group) {
    const key = normalizeViBase(term)
    const existing = SYNONYM_MAP_DIACRITIC.get(key)
    if (existing) {
      existing.push(group)
    } else {
      SYNONYM_MAP_DIACRITIC.set(key, [group])
    }
  }
}

function getSynonymsForTarget(targetDiacritic: string): string[] {
  const groups = SYNONYM_MAP_DIACRITIC.get(targetDiacritic)
  if (!groups) return []
  const result = new Set<string>()
  for (const group of groups) {
    for (const term of group) {
      result.add(normalizeViBase(term))
    }
  }
  return Array.from(result)
}

function stripLeadingClassifierDiacritic(phrase: string): string {
  for (const cls of LEADING_CLASSIFIERS_DIACRITIC) {
    if (phrase.startsWith(`${cls} `) && phrase.length > cls.length + 1) {
      return phrase.slice(cls.length + 1).trim()
    }
  }
  return phrase
}

function stripLeadingClassifierAscii(phrase: string): string {
  const parts = phrase.split(' ')
  if (parts.length >= 2 && LEADING_CLASSIFIERS_ASCII.has(parts[0])) {
    return parts.slice(1).join(' ').trim()
  }
  return phrase
}

function extractDigits(str: string): string {
  return (str.match(/\d+/g) ?? []).join(',')
}

function hasNegation(str: string, isAscii: boolean): boolean {
  const tokens = str.split(' ')
  const set = isAscii ? NEGATION_WORDS_ASCII : NEGATION_WORDS_DIACRITIC
  return tokens.some((t) => set.has(t))
}

function hasVietnameseDiacritics(str: string): boolean {
  return /[^\x00-\x7F]/.test(str)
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
    for (const sub of part.split(/\b(?:hoặc|hay)\b/i)) {
      add(sub)
    }
  }

  return Array.from(rawSet)
}

/**
 * Evaluates a Vietnamese typed answer against the official Vietnamese meaning.
 * Forgiving of missing diacritics, partial multi-meaning answers, dropped leading
 * classifiers, curated synonyms (matched strictly by diacritic target), and minor
 * spelling typos — while preventing false positives on contrasting pairs like
 * "hôm nay" vs "hôm qua", "tuần này" vs "tuần trước", "con chó" vs "con mèo", etc.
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
  const userHasDiacritics = hasVietnameseDiacritics(rawUser)
  const userDigits = extractDigits(rawUser)
  const userNeg = hasNegation(rawUser, !userHasDiacritics)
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

  // 2. Diacritic-insensitive exact match (only if user didn't type conflicting diacritics,
  //    or minor tone typo on a 2+ word phrase)
  for (const cand of candidates) {
    const candAscii = stripDiacritics(cand)
    if (userAscii === candAscii) {
      // If user explicitly typed diacritics on a short 1-word answer like "mưa" vs "mua" or "bàn" vs "bạn",
      // require them to be equal unless it's a 2+ word phrase (e.g. "ngàn hàng" vs "ngân hàng")
      const isSingleWord = !cand.includes(' ')
      if (!userHasDiacritics || !isSingleWord) {
        return {
          isCorrect: true,
          status: 'close',
          matchedTarget: cand,
          reason: 'Đúng nghĩa (khác dấu)',
        }
      }
    }
  }

  // 3. Leading classifier stripped match (e.g. "táo" for "Quả táo", "sách" for "Quyển sách")
  const userNoClsDiacritic = stripLeadingClassifierDiacritic(rawUser)
  const userNoClsAscii = stripLeadingClassifierAscii(userAscii)
  for (const cand of candidates) {
    const candNoCls = stripLeadingClassifierDiacritic(cand)
    const candNoClsAscii = stripDiacritics(candNoCls)

    if (candNoCls !== cand || userNoClsDiacritic !== rawUser) {
      if (userNoClsDiacritic === candNoCls) {
        return { isCorrect: true, status: 'close', matchedTarget: cand, reason: 'Sát nghĩa' }
      }
      if (!userHasDiacritics && userNoClsAscii === candNoClsAscii) {
        return { isCorrect: true, status: 'close', matchedTarget: cand, reason: 'Sát nghĩa' }
      }
      if (userHasDiacritics && userNoClsDiacritic.includes(' ') && stripDiacritics(userNoClsDiacritic) === candNoClsAscii) {
        return { isCorrect: true, status: 'close', matchedTarget: cand, reason: 'Sát nghĩa' }
      }
    }
  }

  // 4. Target-anchored synonym match (looks up synonyms using target's proper diacritics!)
  for (const cand of candidates) {
    const candNoCls = stripLeadingClassifierDiacritic(cand)
    const synonyms = new Set<string>([
      ...getSynonymsForTarget(cand),
      ...getSynonymsForTarget(candNoCls),
    ])

    for (const syn of synonyms) {
      if (rawUser === syn || userNoClsDiacritic === syn) {
        return {
          isCorrect: true,
          status: 'close',
          matchedTarget: cand,
          reason: 'Từ đồng nghĩa',
        }
      }
      const synAscii = stripDiacritics(syn)
      const isSingleWordSyn = !syn.includes(' ')
      if (!userHasDiacritics && (userAscii === synAscii || userNoClsAscii === synAscii)) {
        return {
          isCorrect: true,
          status: 'close',
          matchedTarget: cand,
          reason: 'Từ đồng nghĩa',
        }
      }
      if (
        userHasDiacritics &&
        !isSingleWordSyn &&
        (userAscii === synAscii || stripDiacritics(userNoClsDiacritic) === synAscii)
      ) {
        return {
          isCorrect: true,
          status: 'close',
          matchedTarget: cand,
          reason: 'Từ đồng nghĩa',
        }
      }
    }
  }

  // 5. Fuzzy typo tolerance (strictly guarded against numbers, negation, and contrasting words)
  for (const cand of candidates) {
    const candDigits = extractDigits(cand)
    // Never fuzzy-match when numbers differ (e.g. "tháng 4" vs "tháng 5", "1 tuổi" vs "2 tuổi")
    if (candDigits !== userDigits) continue

    const candNeg = hasNegation(cand, false)
    // Never fuzzy-match across negation ("thích" vs "không thích")
    if (candNeg !== userNeg) continue

    const candNoCls = stripLeadingClassifierDiacritic(cand)
    const candNoClsAscii = stripDiacritics(candNoCls)
    const userCmp = userHasDiacritics ? stripDiacritics(userNoClsDiacritic) : userNoClsAscii

    if (!candNoClsAscii || candNoClsAscii.length < 4 || userCmp.length < 4) continue

    const userWords = userCmp.split(' ').filter(Boolean)
    const candWords = candNoClsAscii.split(' ').filter(Boolean)

    // Require same word count for multi-word typo tolerance, and NEVER fuzzy-match
    // single-syllable Vietnamese words (where 1 letter changes the entire word, e.g. xanh/lanh, rong/song, hieu/nhieu, thit/thia)
    if (userWords.length !== candWords.length || userWords.length < 2) continue
    if (candNoClsAscii.length < 7 || userCmp.length < 7) continue

    // Multi-word phrase: allow at most 1-char typo across the entire phrase (e.g. "ngan han" -> "ngân hàng")
    // while ensuring every short word (<=3 chars) matches 100% (prevents "hom nay" vs "hom qua", "thu hai" vs "thu ba")
    let totalDist = 0
    let allWordsClose = true
    for (let i = 0; i < userWords.length; i++) {
      const uw = userWords[i]
      const cw = candWords[i]
      if (uw === cw) continue
      const wDist = levenshtein(uw, cw)
      if (Math.max(cw.length, uw.length) <= 3 || wDist > 1) {
        allWordsClose = false
        break
      }
      totalDist += wDist
    }

    const sim = stringSimilarity(userCmp, candNoClsAscii)
    if (allWordsClose && totalDist === 1 && sim >= 0.85) {
      return {
        isCorrect: true,
        status: 'close',
        matchedTarget: cand,
        reason: 'Sát đáp án (sai chính tả nhẹ)',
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
      // Small typo tolerance in Romaji (require >= 5 chars so short words like "kinou"/"kyou" or "migi"/"mizu" never collide)
      if (rtLoose.length >= 5 && levenshtein(userRomajiLoose, rtLoose) <= 1) {
        return {
          isCorrect: true,
          status: 'close',
          matchedTarget: rt,
          reason: 'Sát cách đọc Romaji',
        }
      }
      if (rtLoose.length >= 8 && stringSimilarity(userRomajiLoose, rtLoose) >= 0.85) {
        return {
          isCorrect: true,
          status: 'close',
          matchedTarget: rt,
          reason: 'Sát cách đọc Romaji',
        }
      }
    }
  }

  // 3. Small Kana typo tolerance (require >= 5 kana so short words don't falsely collide)
  for (const t of jpTargets) {
    const tNorm = normalizeJapanese(t)
    if (tNorm.length >= 5 && levenshtein(userJpNorm, tNorm) <= 1) {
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
