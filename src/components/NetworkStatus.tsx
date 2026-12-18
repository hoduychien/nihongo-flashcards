import { useEffect, useState } from 'react'
import { BookOpen, CheckCircle2, RefreshCw, WifiOff } from 'lucide-react'
import { OfflineCloudAnimation } from './ErrorIllustrations'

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

  if (isOnline && reconnectedToast) {
    return (
      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-[8px] bg-[#02093a] text-white text-xs sm:text-sm font-semibold border border-white/12">
        <CheckCircle2 className="w-4 h-4 text-[#62aef0] shrink-0" />
        <span>Đã kết nối lại Internet!</span>
      </div>
    )
  }

  if (isOnline) return null

  if (dismissedModal) {
    return (
      <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 max-w-md flex items-center justify-between gap-3 px-4 py-2.5 rounded-[8px] bg-[#ffb110] text-[#000000]">
        <div className="flex items-center gap-2 text-xs font-semibold min-w-0">
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Đang học Offline — Tiến độ lưu trên máy</span>
        </div>
        <button
          type="button"
          onClick={handleRetry}
          disabled={checking}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] bg-black/10 hover:bg-black/20 text-[#000000] text-[11px] font-semibold shrink-0 cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`w-3 h-3 ${checking ? 'animate-spin' : ''}`} />
          Thử lại
        </button>
      </div>
    )
  }

  // Minimal full Offline Screen directly on warm paper canvas (no card box)
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Không có kết nối Internet"
      className="fixed inset-0 z-50 bg-[var(--surface-canvas)] flex items-center justify-center px-6 py-16"
    >
      <div className="max-w-md w-full text-center">
        <OfflineCloudAnimation />

        <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)] tracking-[-0.02em] mb-2">
          Không có kết nối Internet
        </h2>
        <p className="font-editorial text-[15px] text-[var(--ink-secondary)] leading-relaxed mb-7">
          Kiểm tra lại Wi-Fi hoặc mạng của bạn. Bạn vẫn có thể tiếp tục ôn bài ở chế độ Offline — tiến độ sẽ tự đồng bộ khi có mạng lại.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-sm mx-auto">
          <button
            type="button"
            onClick={handleRetry}
            disabled={checking}
            className="w-full min-h-10 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold whitespace-nowrap transition cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 shrink-0 ${checking ? 'animate-spin' : ''}`} />
            {checking ? 'Đang kiểm tra...' : 'Thử kết nối lại'}
          </button>

          <button
            type="button"
            onClick={() => setDismissedModal(true)}
            className="w-full min-h-10 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[8px] bg-[var(--accent-soft)] hover:brightness-95 text-[var(--accent)] text-sm font-semibold whitespace-nowrap transition cursor-pointer"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            Tiếp tục học Offline
          </button>
        </div>
      </div>
    </div>
  )
}
