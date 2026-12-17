import fs from 'node:fs'
import path from 'node:path'

const VIRTUAL_ID = 'virtual:irasutoya-manifest'
const RESOLVED_VIRTUAL_ID = '\0' + VIRTUAL_ID
const ALLOWED_EXTS = new Set(['.png', '.webp', '.jpg', '.jpeg', '.svg', '.gif'])
// Priority order when multiple formats share the same stem
const EXT_PRIORITY = ['.webp', '.png', '.svg', '.jpg', '.jpeg', '.gif']

function scanIrasutoyaDir(rootDir) {
  const dir = path.resolve(rootDir, 'public', 'stickers', 'irasutoya')
  /** @type {Record<string, string>} */
  const map = {}
  if (!fs.existsSync(dir)) return map

  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const byStem = new Map()

  for (const entry of entries) {
    if (!entry.isFile()) continue
    const ext = path.extname(entry.name).toLowerCase()
    if (!ALLOWED_EXTS.has(ext)) continue
    const stem = path.basename(entry.name, path.extname(entry.name)).trim().toLowerCase()
    if (!stem) continue

    const prev = byStem.get(stem)
    if (
      !prev ||
      EXT_PRIORITY.indexOf(ext) < EXT_PRIORITY.indexOf(prev.ext)
    ) {
      byStem.set(stem, { ext, fileName: entry.name })
    }
  }

  for (const [stem, info] of Array.from(byStem.entries()).sort((a, b) =>
    a[0].localeCompare(b[0]),
  )) {
    map[stem] = `/stickers/irasutoya/${encodeURIComponent(info.fileName)}`
  }
  return map
}

export function irasutoyaStickerPlugin() {
  let rootDir = process.cwd()

  return {
    name: 'irasutoya-local-sticker-manifest',
    configResolved(config) {
      rootDir = config.root
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID
      return null
    },
    load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) return null
      const files = scanIrasutoyaDir(rootDir)
      return `export const IRASUTOYA_LOCAL_FILES = ${JSON.stringify(files, null, 2)};\n`
    },
    configureServer(server) {
      const targetDir = path.resolve(rootDir, 'public', 'stickers', 'irasutoya')
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true })
      }
      server.watcher.add(targetDir)

      const invalidateIfSticker = (filePath) => {
        const normalizedTarget = targetDir.toLowerCase()
        const normalizedFile = path.resolve(filePath).toLowerCase()
        if (!normalizedFile.startsWith(normalizedTarget)) return
        const ext = path.extname(normalizedFile).toLowerCase()
        if (!ALLOWED_EXTS.has(ext)) return

        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID)
        if (mod) {
          server.moduleGraph.invalidateModule(mod)
        }
        server.ws.send({ type: 'full-reload' })
      }

      server.watcher.on('add', invalidateIfSticker)
      server.watcher.on('unlink', invalidateIfSticker)
      server.watcher.on('change', invalidateIfSticker)
    },
  }
}
