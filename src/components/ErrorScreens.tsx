import { Component, type ErrorInfo, type ReactNode } from 'react'
import { ChevronDown, Home, RefreshCw } from 'lucide-react'
import { ErrorBotAnimation, LostCatAnimation } from './ErrorIllustrations'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
  showDetails: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    error: null,
    showDetails: false,
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[Nihongo Studio] Uncaught error:', error, info.componentStack)
  }

  private handleReload = () => {
    window.location.reload()
  }

  private handleGoHome = () => {
    window.location.href = '/'
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children
    }

    return (
      <div className="min-h-screen bg-[var(--surface-canvas)] flex items-center justify-center px-6 py-16">
        <div className="max-w-md w-full text-center">
          <ErrorBotAnimation />

          <h1 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)] tracking-[-0.02em] mb-2">
            Đã xảy ra sự cố bất ngờ
          </h1>
          <p className="font-editorial text-[15px] text-[var(--ink-secondary)] leading-relaxed mb-7">
            Tiến độ học của bạn vẫn an toàn. Hãy thử tải lại trang hoặc quay về Trang chủ.
          </p>

          <div className="grid grid-cols-2 gap-2.5 max-w-xs mx-auto">
            <button
              type="button"
              onClick={this.handleReload}
              className="w-full min-h-10 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold whitespace-nowrap transition cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 shrink-0" />
              Tải lại trang
            </button>
            <button
              type="button"
              onClick={this.handleGoHome}
              className="w-full min-h-10 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[8px] bg-[var(--accent-soft)] hover:brightness-95 text-[var(--accent)] text-sm font-semibold whitespace-nowrap transition cursor-pointer"
            >
              <Home className="w-4 h-4 shrink-0" />
              Về trang chủ
            </button>
          </div>

          {this.state.error && (
            <div className="mt-8 text-left">
              <button
                type="button"
                onClick={() =>
                  this.setState((prev) => ({ showDetails: !prev.showDetails }))
                }
                className="inline-flex items-center gap-1 text-xs text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] mx-auto cursor-pointer"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    this.state.showDetails ? 'rotate-180' : ''
                  }`}
                />
                Chi tiết kỹ thuật
              </button>
              {this.state.showDetails && (
                <pre className="mt-2 p-3 rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[11px] text-[var(--danger)] overflow-x-auto whitespace-pre-wrap break-all">
                  {this.state.error.message}
                </pre>
              )}
            </div>
          )}
        </div>
      </div>
    )
  }
}

interface NotFoundViewProps {
  title?: string
  description?: string
  onGoHome: () => void
  onGoBack?: () => void
}

export function NotFoundView({
  title = 'Không tìm thấy nội dung này',
  description = 'Đường dẫn bài học hoặc chủ đề bạn truy cập không tồn tại hoặc đã bị di chuyển.',
  onGoHome,
  onGoBack,
}: NotFoundViewProps) {
  return (
    <div className="min-h-[65vh] flex items-center justify-center px-6 py-16">
      <div className="max-w-md w-full text-center">
        <LostCatAnimation />

        <h1 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)] tracking-[-0.02em] mb-2">
          {title}
        </h1>
        <p className="font-editorial text-[15px] text-[var(--ink-secondary)] leading-relaxed mb-7">
          {description}
        </p>

        <div
          className={
            onGoBack
              ? 'grid grid-cols-2 gap-2.5 max-w-xs mx-auto'
              : 'flex justify-center'
          }
        >
          <button
            type="button"
            onClick={onGoHome}
            className={`min-h-10 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
              onGoBack ? 'w-full' : ''
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            Về Trang chủ
          </button>
          {onGoBack && (
            <button
              type="button"
              onClick={onGoBack}
              className="w-full min-h-10 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[8px] bg-[var(--accent-soft)] hover:brightness-95 text-[var(--accent)] text-sm font-semibold whitespace-nowrap transition cursor-pointer"
            >
              Quay lại
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
