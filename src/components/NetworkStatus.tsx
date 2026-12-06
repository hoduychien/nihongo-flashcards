import { useEffect, useState } from 'react'
import { BookOpen, CheckCircle2, RefreshCw, Wifi, WifiOff } from 'lucide-react'

export function NetworkStatus() {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  )
  const [dismissedModal, setDismissedModal] = useState(false)
  const [checking, setChecking] = useState(false)
  const [reconnectedToast, setReconnectedToast] = useState(false)

  useEffect(() => {
    const handleOffline = () => {
      setIsOnline(false)
      setDismissedModal(false)
      setReconnectedToast(false)
    }

    const handleOnline = () => {
      setIsOnline(true)
      setDismissedModal(false)
      setReconnectedToast(true)
      window.setTimeout(() => setReconnectedToast(false), 3500)
    }

    window.addEventListener('offline', handleOffline)
    window.addEventListener('online', handleOnline)
    return () => {
      window.removeEventListener('offline', handleOffline)
      window.removeEventListener('online', handleOnline)
    }
  }, [])

  const handleRetry = async () => {
    setChecking(true)
    try {
      if (navigator.onLine) {
        const res = await fetch('/logo.svg', { cache: 'no-store' })
        if (res.ok) {
          setIsOnline(true)
          setDismissedModal(false)
          setReconnectedToast(true)
          window.setTimeout(() => setReconnectedToast(false), 3500)
          return
        }
      }
      setIsOnline(false)
    } catch {
      setIsOnline(false)
    } finally {
      setChecking(false)
    }
  }

  // Reconnected success toast
  if (isOnline && reconnectedToast) {
    return (
      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#065F46] text-white text-xs sm:text-sm font-semibold shadow-lg">
        <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] shrink-0" />
        <span>Đã kết nối lại Internet! Tiến độ sẽ tự động đồng bộ.</span>
      </div>
    )
  }

  if (isOnline) return null

  // Compact banner when user chose to continue studying offline
  if (dismissedModal) {
    return (
      <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 max-w-md flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] text-[#92400E] shadow-lg">
        <div className="flex items-center gap-2 text-xs font-semibold min-w-0">
          <WifiOff className="w-4 h-4 text-[#D97706] shrink-0" />
          <span className="truncate">
            Chế độ Offline — Tiến độ vẫn được lưu trên máy
          </span>
        </div>
        <button
          type="button"
          onClick={handleRetry}
          disabled={checking}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-[11px] font-semibold shrink-0 cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`w-3 h-3 ${checking ? 'animate-spin' : ''}`} />
          Thử lại
        </button>
      </div>
    )
  }

  // Full Offline Screen Overlay
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Không có kết nối Internet"
      className="fixed inset-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="max-w-md w-full rounded-3xl bg-white border border-[#E7E2D8] p-8 sm:p-9 text-center shadow-[0_16px_48px_rgba(30,41,59,0.1)]">
        <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center">
          <WifiOff className="w-8 h-8 text-[#D94F3D]" />
        </div>

        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFF7ED] text-[#9A3412] border border-[#FED7AA] mb-3">
          <Wifi className="w-3 h-3" />
          Không có kết nối mạng • オフライン
        </span>

        <h2 className="text-2xl font-bold text-[#1E293B] mb-2">
          Mất kết nối Internet
        </h2>
        <p className="text-sm text-[#64748B] leading-relaxed mb-6">
          Vui lòng kiểm tra Wi-Fi hoặc mạng di động của bạn. Bạn vẫn có thể tiếp tục ôn bài ở chế độ Offline — tiến độ sẽ tự đồng bộ lên Cloud ngay khi có mạng trở lại.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleRetry}
            disabled={checking}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94F3D] hover:bg-[#C24130] text-white text-sm font-semibold transition cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 ${checking ? 'animate-spin' : ''}`} />
            {checking ? 'Đang kiểm tra...' : 'Thử kết nối lại'}
          </button>

          <button
            type="button"
            onClick={() => setDismissedModal(true)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#F1EDE6] text-[#1E293B] border border-[#E2DCD0] text-sm font-semibold transition cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#2B3A67]" />
            Tiếp tục học Offline
          </button>
        </div>
      </div>
    </div>
  )
}
