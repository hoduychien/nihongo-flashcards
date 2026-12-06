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
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6 py-16">
        <div className="max-w-md w-full text-center">
          <ErrorBotAnimation />

          <h1 className="text-xl sm:text-2xl font-bold text-[#1E293B] mb-2">
            Đã xảy ra sự cố bất ngờ
          </h1>
          <p className="text-sm text-[#64748B] leading-relaxed mb-7">
            Tiến độ học của bạn vẫn an toàn. Hãy thử tải lại trang hoặc quay về Trang chủ.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1E293B] hover:bg-[#0F172A] text-white text-sm font-medium transition cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Tải lại trang
            </button>
            <button
              type="button"
              onClick={this.handleGoHome}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[#475569] hover:text-[#1E293B] hover:bg-black/5 text-sm font-medium transition cursor-pointer"
            >
              <Home className="w-4 h-4" />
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
                className="inline-flex items-center gap-1 text-xs text-[#94A3B8] hover:text-[#475569] mx-auto cursor-pointer"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    this.state.showDetails ? 'rotate-180' : ''
                  }`}
                />
                Chi tiết kỹ thuật
              </button>
              {this.state.showDetails && (
                <pre className="mt-2 p-3 rounded-lg bg-black/[0.03] text-[11px] text-[#991B1B] overflow-x-auto whitespace-pre-wrap break-all">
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

        <h1 className="text-xl sm:text-2xl font-bold text-[#1E293B] mb-2">{title}</h1>
        <p className="text-sm text-[#64748B] leading-relaxed mb-7">{description}</p>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1E293B] hover:bg-[#0F172A] text-white text-sm font-medium transition cursor-pointer"
          >
            <Home className="w-4 h-4" />
            Về Trang chủ
          </button>
          {onGoBack && (
            <button
              type="button"
              onClick={onGoBack}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[#475569] hover:text-[#1E293B] hover:bg-black/5 text-sm font-medium transition cursor-pointer"
            >
              Quay lại
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
