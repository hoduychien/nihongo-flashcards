import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const IRASUTOYA_DIR = path.resolve(ROOT, 'public', 'stickers', 'irasutoya')
const OUTPUT_HTML = path.resolve(ROOT, 'docs', 'irasutoya-picker.html')
const ALLOWED_EXTS = new Set(['.png', '.webp', '.jpg', '.jpeg', '.svg', '.gif'])

// Curated Japanese search terms for high-frequency / abstract category slugs
// so clicking "Tìm trên Irasutoya" lands directly on the right illustration.
const CURATED_SLUG_JP_QUERIES = {
  'bar-chart': 'グラフ',
  'books': '本',
  'bento-box': '弁当',
  'busts-in-silhouette': '人々',
  'compass': 'コンパス',
  'repeat-button': '矢印 サイクル',
  'person-running': '走る',
  'artist-palette': 'パレット',
  'musical-notes': '音符',
  'abacus': 'そろばん',
  'flag-japan': '日本国旗',
  'flag-vietnam': 'ベトナム国旗',
  'flag-china': '中国国旗',
  'flag-south-korea': '韓国国旗',
  'cherry-blossom': '桜',
  'graduation-cap': '卒業帽',
  'alarm-clock': '目覚まし時計',
  'speech-balloon': '吹き出し',
  'memo': 'メモ',
  'calendar': 'カレンダー',
  'handshake': '握手',
  'briefcase': 'ビジネスバッグ',
  'airplane': '飛行機',
  'station': '駅',
  'hospital': '病院',
  'bank': '銀行',
  'school': '学校',
  'house-with-garden': '家',
  'convenience-store': 'コンビニ',
  'shopping-cart': 'スーパー',
  'hot-beverage': 'コーヒー',
  'laptop': 'ノートパソコン',
  'mobile-phone': 'スマホ',
}

function extractSlug(raw) {
  const trimmed = String(raw || '').trim()
  if (!trimmed) return 'memo'
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:')
  ) {
    return ''
  }
  if (trimmed.includes(':')) {
    return (trimmed.split(':')[1] || '').trim().toLowerCase()
  }
  return trimmed.toLowerCase()
}

function cleanJpKeyword(raw) {
  if (!raw) return ''
  return String(raw)
    .replace(/\([^)]*\)/g, '')
    .replace(/（[^）]*）/g, '')
    .replace(/[～〜~・\/／].*$/, '')
    .replace(/[。？！?!、,]/g, '')
    .trim()
}

function fallbackPreviewUrl(slug) {
  const encoded = encodeURIComponent(slug)
  if (slug.startsWith('flag-')) {
    return `https://api.iconify.design/noto/${encoded}.svg`
  }
  return `https://api.iconify.design/fluent-emoji/${encoded}.svg`
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function scanInstalledFiles() {
  const map = new Map()
  if (!fs.existsSync(IRASUTOYA_DIR)) return map
  for (const entry of fs.readdirSync(IRASUTOYA_DIR, { withFileTypes: true })) {
    if (!entry.isFile()) continue
    const ext = path.extname(entry.name).toLowerCase()
    if (!ALLOWED_EXTS.has(ext)) continue
    const stem = path.basename(entry.name, path.extname(entry.name)).trim().toLowerCase()
    if (stem) map.set(stem, entry.name)
  }
  return map
}

async function loadTopics() {
  const res = await build({
    entryPoints: [path.resolve(ROOT, 'src', 'data', 'registry.ts')],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
  })
  const code = res.outputFiles[0].text
  const mod = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'))
  return mod.BUILTIN_TOPICS || []
}

async function main() {
  const topics = await loadTopics()
  const installed = scanInstalledFiles()

  /** @type {Map<string, { slug: string, count: number, topicUses: string[], samples: Array<{ jp: string, reading: string, vi: string }> }>} */
  const slugStats = new Map()

  const ensureEntry = (slug) => {
    let item = slugStats.get(slug)
    if (!item) {
      item = { slug, count: 0, topicUses: [], samples: [] }
      slugStats.set(slug, item)
    }
    return item
  }

  let totalVocabCount = 0
  let coveredVocabCount = 0

  for (const topic of topics) {
    if (topic.isKanaStudio) continue

    const topicSlug = extractSlug(topic.sticker)
    if (topicSlug) {
      const entry = ensureEntry(topicSlug)
      entry.count += 1
      if (!entry.topicUses.includes(topic.title)) {
        entry.topicUses.push(topic.title)
      }
    }

    for (const lesson of topic.lessons || []) {
      for (const vocab of lesson.vocab || []) {
        totalVocabCount += 1
        const slug = extractSlug(vocab.sticker)
        const jpClean = cleanJpKeyword(vocab.kanji)
        const hiraClean = cleanJpKeyword(vocab.hiragana)

        const isCovered =
          (slug && installed.has(slug)) ||
          (vocab.id && installed.has(vocab.id.toLowerCase())) ||
          (jpClean && installed.has(jpClean.toLowerCase())) ||
          (hiraClean && installed.has(hiraClean.toLowerCase()))

        if (isCovered) coveredVocabCount += 1

        if (!slug) continue
        const entry = ensureEntry(slug)
        entry.count += 1

        if (
          entry.samples.length < 6 &&
          !entry.samples.some((s) => s.jp === jpClean && s.vi === vocab.meaning)
        ) {
          entry.samples.push({
            jp: jpClean || hiraClean,
            reading: hiraClean,
            vi: vocab.meaning,
          })
        }
      }
    }
  }

  const rows = Array.from(slugStats.values())
    .map((entry) => {
      const installedFile = installed.get(entry.slug) || null
      // Pick the cleanest Japanese keyword for Irasutoya search
      const bestSample =
        entry.samples.find((s) => s.jp && s.jp.length >= 1 && s.jp.length <= 6) ||
        entry.samples[0]
      const jpQuery =
        CURATED_SLUG_JP_QUERIES[entry.slug] ||
        bestSample?.jp ||
        entry.slug.replace(/-/g, ' ')
      const altQuery =
        entry.samples.length > 1 && entry.samples[1].jp !== jpQuery
          ? entry.samples[1].jp
          : ''

      return {
        ...entry,
        installedFile,
        jpQuery,
        altQuery,
      }
    })
    .sort((a, b) => b.count - a.count || a.slug.localeCompare(b.slug))

  const installedSlugCount = rows.filter((r) => Boolean(r.installedFile)).length
  const totalSlugCount = rows.length
  const vocabCoveragePct =
    totalVocabCount > 0 ? Math.round((coveredVocabCount / totalVocabCount) * 100) : 0
  const slugCoveragePct =
    totalSlugCount > 0 ? Math.round((installedSlugCount / totalSlugCount) * 100) : 0

  const rowsJson = JSON.stringify(
    rows.map((r, idx) => ({
      rank: idx + 1,
      slug: r.slug,
      fileName: `${r.slug}.png`,
      count: r.count,
      installedFile: r.installedFile,
      jpQuery: r.jpQuery,
      altQuery: r.altQuery,
      topicUses: r.topicUses,
      samples: r.samples,
      fallbackUrl: fallbackPreviewUrl(r.slug),
    })),
  )

  const html = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Irasutoya Sticker Picker — Nihongo Studio (${installedSlugCount}/${totalSlugCount})</title>
  <style>
    :root {
      --bg: #F5F5F7;
      --card: #FFFFFF;
      --subtle: #F0F0F3;
      --border: rgba(0, 0, 0, 0.08);
      --ink: #1D1D1F;
      --muted: #6E6E73;
      --accent: #E5484D;
      --success: #16A34A;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Be Vietnam Pro", "Noto Sans JP", sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.45;
    }
    .wrap { max-width: 1080px; margin: 0 auto; padding: 28px 20px 64px; }
    .header {
      background: var(--card);
      border-radius: 24px;
      padding: 24px 28px;
      box-shadow: 0 2px 16px rgba(0,0,0,0.04);
      margin-bottom: 20px;
    }
    h1 { margin: 0 0 6px; font-size: 24px; letter-spacing: -0.02em; }
    .sub { color: var(--muted); font-size: 14px; margin: 0 0 16px; }
    .stats {
      display: flex; flex-wrap: wrap; gap: 16px; align-items: center;
      margin-bottom: 14px; font-size: 13px;
    }
    .stat-pill {
      background: var(--subtle); padding: 6px 12px; border-radius: 999px; font-weight: 600;
    }
    .stat-pill.ok { background: #ECFDF5; color: #15803D; }
    .bar { height: 8px; border-radius: 999px; background: var(--subtle); overflow: hidden; margin-bottom: 14px; }
    .bar > div { height: 100%; background: var(--accent); border-radius: 999px; transition: width 0.3s; }
    .path-box {
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: 12px; background: var(--subtle); padding: 10px 14px; border-radius: 12px;
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px;
    }
    .controls {
      display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between;
      margin-bottom: 16px;
    }
    .search {
      flex: 1; min-width: 240px; max-width: 420px;
      padding: 10px 16px; border-radius: 999px; border: 1px solid var(--border);
      background: var(--card); font-size: 14px; outline: none;
    }
    .search:focus { border-color: var(--ink); }
    .tabs {
      display: inline-flex; background: var(--subtle); padding: 4px; border-radius: 999px; gap: 4px;
    }
    .tab {
      border: 0; background: transparent; padding: 6px 14px; border-radius: 999px;
      font-size: 13px; font-weight: 600; color: var(--muted); cursor: pointer;
    }
    .tab.active { background: var(--card); color: var(--ink); box-shadow: 0 1px 4px rgba(0,0,0,0.08); }
    .list {
      background: var(--card); border-radius: 22px; overflow: hidden;
      box-shadow: 0 2px 16px rgba(0,0,0,0.04);
    }
    .row {
      display: grid; grid-template-columns: 52px 56px 1.2fr 1.8fr auto;
      gap: 14px; align-items: center; padding: 14px 20px;
      border-bottom: 1px solid var(--border);
    }
    .row:last-child { border-bottom: 0; }
    .row.done { background: #F7FDF9; }
    .rank { font-size: 12px; font-weight: 700; color: var(--muted); font-variant-numeric: tabular-nums; }
    .thumb { width: 48px; height: 48px; object-fit: contain; }
    .fname { font-family: ui-monospace, Consolas, monospace; font-size: 13px; font-weight: 700; word-break: break-all; }
    .count { font-size: 12px; color: var(--muted); margin-top: 2px; }
    .badge-done {
      display: inline-block; font-size: 11px; font-weight: 700; color: #15803D;
      background: #DCFCE7; padding: 2px 8px; border-radius: 999px; margin-left: 6px;
    }
    .samples { font-size: 13px; color: var(--ink); }
    .samples span { display: inline-block; margin-right: 10px; margin-bottom: 2px; }
    .samples small { color: var(--muted); }
    .actions { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; }
    .btn {
      border: 1px solid var(--border); background: var(--card); color: var(--ink);
      padding: 7px 12px; border-radius: 999px; font-size: 12px; font-weight: 600;
      text-decoration: none; cursor: pointer; white-space: nowrap; transition: all 0.15s;
    }
    .btn:hover { background: var(--subtle); }
    .btn.primary { background: var(--accent); border-color: var(--accent); color: #FFF; }
    .btn.primary:hover { filter: brightness(0.94); }
    .btn.copied { background: #16A34A; border-color: #16A34A; color: #FFF; }
    .empty { padding: 48px; text-align: center; color: var(--muted); font-size: 14px; }
    @media (max-width: 780px) {
      .row { grid-template-columns: 44px 1fr; }
      .rank { display: none; }
      .actions { grid-column: 1 / -1; justify-content: flex-start; }
    }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="header">
      <h1>Irasutoya Sticker Picker — Nihongo Studio</h1>
      <p class="sub">
        Sắp xếp theo số lượng từ vựng sử dụng nhiều nhất trước. Chỉ cần lưu ảnh PNG/WebP từ
        <a href="https://www.irasutoya.com/" target="_blank" rel="noreferrer">irasutoya.com</a>
        vào thư mục dưới đây là app tự động hiển thị (không cần sửa code).
      </p>
      <div class="stats">
        <span class="stat-pill ok">Đã cài: ${installedSlugCount} / ${totalSlugCount} hình (${slugCoveragePct}%)</span>
        <span class="stat-pill">Độ phủ từ vựng: ${coveredVocabCount.toLocaleString('vi-VN')} / ${totalVocabCount.toLocaleString('vi-VN')} từ (${vocabCoveragePct}%)</span>
        <span class="stat-pill">Cập nhật lại trang này: <code>npm run stickers:report</code></span>
      </div>
      <div class="bar"><div style="width: ${vocabCoveragePct}%"></div></div>
      <div class="path-box">
        <span>Thư mục lưu ảnh: <strong>${escapeHtml(IRASUTOYA_DIR)}</strong></span>
        <button class="btn" id="copyPathBtn">Copy đường dẫn thư mục</button>
      </div>
    </div>

    <div class="controls">
      <input class="search" id="searchInput" type="search" placeholder="Tìm tên file, từ tiếng Nhật hoặc nghĩa tiếng Việt..." />
      <div class="tabs" id="filterTabs">
        <button class="tab${installedSlugCount < totalSlugCount ? ' active' : ''}" data-filter="missing">Chưa tải (${totalSlugCount - installedSlugCount})</button>
        <button class="tab" data-filter="top">Top 50 ưu tiên</button>
        <button class="tab" data-filter="done">Đã tải (${installedSlugCount})</button>
        <button class="tab${installedSlugCount >= totalSlugCount ? ' active' : ''}" data-filter="all">Tất cả (${totalSlugCount})</button>
      </div>
    </div>

    <div class="list" id="list"></div>
  </div>

  <script>
    const ROWS = ${rowsJson};
    const SAVE_DIR = ${JSON.stringify(IRASUTOYA_DIR)};
    let currentFilter = ${JSON.stringify(installedSlugCount >= totalSlugCount ? 'all' : 'missing')};
    let query = '';

    const listEl = document.getElementById('list');
    const searchEl = document.getElementById('searchInput');
    const copyPathBtn = document.getElementById('copyPathBtn');

    copyPathBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText(SAVE_DIR);
      copyPathBtn.textContent = 'Đã copy!';
      copyPathBtn.classList.add('copied');
      setTimeout(() => {
        copyPathBtn.textContent = 'Copy đường dẫn thư mục';
        copyPathBtn.classList.remove('copied');
      }, 1500);
    });

    document.getElementById('filterTabs').addEventListener('click', (e) => {
      const btn = e.target.closest('.tab');
      if (!btn) return;
      currentFilter = btn.dataset.filter;
      document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t === btn));
      render();
    });

    searchEl.addEventListener('input', (e) => {
      query = e.target.value.trim().toLowerCase();
      render();
    });

    function esc(s) {
      return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    function render() {
      const filtered = ROWS.filter((r) => {
        if (currentFilter === 'missing' && r.installedFile) return false;
        if (currentFilter === 'done' && !r.installedFile) return false;
        if (currentFilter === 'top' && r.rank > 50) return false;
        if (!query) return true;
        const hay = [
          r.slug,
          r.jpQuery,
          ...r.topicUses,
          ...r.samples.flatMap((s) => [s.jp, s.reading, s.vi]),
        ].join(' ').toLowerCase();
        return hay.includes(query);
      });

      if (filtered.length === 0) {
        listEl.innerHTML = '<div class="empty">Không có mục nào khớp bộ lọc hiện tại.</div>';
        return;
      }

      listEl.innerHTML = filtered.map((r) => {
        const imgSrc = r.installedFile
          ? '../public/stickers/irasutoya/' + encodeURIComponent(r.installedFile)
          : r.fallbackUrl;
        const irasutoyaUrl = 'https://www.irasutoya.com/search?q=' + encodeURIComponent(r.jpQuery);
        const samplesHtml = r.samples.slice(0, 4).map((s) =>
          '<span><strong>' + esc(s.jp) + '</strong> <small>(' + esc(s.vi) + ')</small></span>'
        ).join('') || (r.topicUses.length ? '<span><small>Biểu tượng giáo trình: ' + esc(r.topicUses.join(', ')) + '</small></span>' : '');

        return (
          '<div class="row' + (r.installedFile ? ' done' : '') + '">' +
            '<div class="rank">#' + r.rank + '</div>' +
            '<img class="thumb" loading="lazy" src="' + imgSrc + '" alt="' + esc(r.slug) + '" />' +
            '<div>' +
              '<div class="fname">' + esc(r.fileName) +
                (r.installedFile ? '<span class="badge-done">Đã có</span>' : '') +
              '</div>' +
              '<div class="count">Dùng cho <strong>' + r.count + '</strong> mục</div>' +
            '</div>' +
            '<div class="samples">' + samplesHtml + '</div>' +
            '<div class="actions">' +
              '<button class="btn" data-copy="' + esc(r.fileName) + '">Copy tên file</button>' +
              '<a class="btn primary" target="_blank" rel="noreferrer" href="' + irasutoyaUrl + '">Tìm "' + esc(r.jpQuery) + '" ↗</a>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-copy]');
      if (!btn) return;
      const text = btn.getAttribute('data-copy');
      navigator.clipboard?.writeText(text);
      const prev = btn.textContent;
      btn.textContent = 'Đã copy!';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove('copied');
      }, 1200);
    });

    render();
  </script>
</body>
</html>
`

  fs.mkdirSync(path.dirname(OUTPUT_HTML), { recursive: true })
  fs.writeFileSync(OUTPUT_HTML, html, 'utf8')

  console.log(`\nIrasutoya Sticker Report`)
  console.log(`- Installed files : ${installedSlugCount} / ${totalSlugCount} slugs (${slugCoveragePct}%)`)
  console.log(`- Vocab coverage  : ${coveredVocabCount} / ${totalVocabCount} words (${vocabCoveragePct}%)`)
  console.log(`- Top 10 highest-impact slugs:`)
  for (const r of rows.slice(0, 10)) {
    console.log(
      `  ${r.installedFile ? '[OK]' : '[  ]'} ${r.slug}.png (${r.count} uses) -> "${r.jpQuery}"`,
    )
  }
  console.log(`\nGenerated picker: ${OUTPUT_HTML}\n`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
