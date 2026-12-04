import { useEffect, useState } from 'react'
import { ExternalLink, Loader2, Search } from 'lucide-react'

interface SvglApiItem {
  id: number
  title: string
  category: string | string[]
  route: string | { light: string; dark: string }
}

interface SvglPickerProps {
  selectedUrl: string
  onSelect: (svgUrl: string) => void
}

function extractRoute(route: SvglApiItem['route']): string {
  return typeof route === 'string' ? route : route.light || route.dark
}

export function SvglPicker({ selectedUrl, onSelect }: SvglPickerProps) {
  const [query, setQuery] = useState('')
  const [items, setItems] = useState<SvglApiItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    const timer = window.setTimeout(async () => {
      setLoading(true)
      setError(false)
      try {
        const url = query.trim()
          ? `https://api.svgl.app?search=${encodeURIComponent(query.trim())}`
          : 'https://api.svgl.app?limit=16'
        const res = await fetch(url)
        if (!res.ok) throw new Error('svgl fetch failed')
        const data = (await res.json()) as SvglApiItem[]
        if (active) {
          setItems(Array.isArray(data) ? data.slice(0, 16) : [])
        }
      } catch {
        if (active) {
          setError(true)
          setItems([])
        }
      } finally {
        if (active) setLoading(false)
      }
    }, 280)

    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [query])

  return (
    <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] p-3 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm logo SVG trên svgl.app (VD: react, google, github, python)..."
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white border border-[#E2DCD0] focus:border-[#2B3A67] focus:outline-none text-xs"
          />
        </div>
        <a
          href="https://svgl.app/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2B3A67] hover:underline shrink-0"
        >
          svgl.app
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {loading ? (
        <div className="py-5 flex items-center justify-center gap-2 text-xs text-[#64748B]">
          <Loader2 className="w-4 h-4 animate-spin" />
          Đang tìm trên svgl.app...
        </div>
      ) : error ? (
        <div className="py-4 text-center text-xs text-[#94A3B8]">
          Không thể kết nối svgl.app. Bạn vẫn có thể dán trực tiếp link SVG ở ô trên.
        </div>
      ) : items.length === 0 ? (
        <div className="py-4 text-center text-xs text-[#94A3B8]">
          Không tìm thấy icon nào khớp với "{query}".
        </div>
      ) : (
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 max-h-36 overflow-y-auto pr-0.5">
          {items.map((item) => {
            const url = extractRoute(item.route)
            const active = selectedUrl === url
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(url)}
                title={item.title}
                className={`p-2 rounded-xl border bg-white flex flex-col items-center justify-center gap-1 transition cursor-pointer ${
                  active
                    ? 'border-[#2B3A67] ring-2 ring-[#2B3A67]/20'
                    : 'border-[#E7E2D8] hover:border-[#2B3A67]/50'
                }`}
              >
                <img
                  src={url}
                  alt={item.title}
                  loading="lazy"
                  className="w-6 h-6 object-contain"
                />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
