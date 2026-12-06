import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle, ChevronDown, Home, RefreshCw, SearchX } from 'lucide-react'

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
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-4">
        <div className="max-w-lg w-full rounded-3xl bg-white border border-[#E7E2D8] p-8 sm:p-10 text-center shadow-[0_12px_36px_rgba(30,41,59,0.06)]">
          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-[#D94F3D]" />
          </div>

          <span className="inline-flex items-center text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] mb-3">
            Lỗi hệ thống • エラー
          </span>

          <h1 className="text-2xl font-bold text-[#1E293B] mb-2">
            Rất tiếc, đã xảy ra sự cố bất ngờ
          </h1>
          <p className="text-sm text-[#64748B] leading-relaxed mb-6">
            Dữ liệu tiến độ học tập của bạn vẫn được lưu an toàn. Hãy thử tải lại trang hoặc quay về Trang chủ.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94F3D] hover:bg-[#C24130] text-white text-sm font-semibold transition cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Tải lại trang
            </button>
            <button
              type="button"
              onClick={this.handleGoHome}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#F1EDE6] text-[#1E293B] border border-[#E2DCD0] text-sm font-semibold transition cursor-pointer"
            >
              <Home className="w-4 h-4" />
              Về trang chủ
            </button>
          </div>

          {this.state.error && (
            <div className="text-left border-t border-[#F1EDE6] pt-4">
              <button
                type="button"
                onClick={() =>
                  this.setState((prev) => ({ showDetails: !prev.showDetails }))
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#1E293B] cursor-pointer"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    this.state.showDetails ? 'rotate-180' : ''
                  }`}
                />
                Chi tiết kỹ thuật
              </button>
              {this.state.showDetails && (
                <pre className="mt-2 p-3 rounded-xl bg-[#FAF8F5] border border-[#E7E2D8] text-[11px] text-[#991B1B] overflow-x-auto whitespace-pre-wrap break-all">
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
    <div className="max-w-xl mx-auto px-4 py-16">
      <div className="rounded-3xl bg-white border border-[#E7E2D8] p-8 sm:p-10 text-center shadow-[0_8px_28px_rgba(30,41,59,0.04)]">
        <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-[#EEF2FF] border border-[#C7D2FE] flex items-center justify-center">
          <SearchX className="w-8 h-8 text-[#2B3A67]" />
        </div>

        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FAF3E8] text-[#B45309] border border-[#EFE2CE] mb-3">
          404 • ページが見つかりません
        </div>

        <h1 className="text-2xl font-bold text-[#1E293B] mb-2">{title}</h1>
        <p className="text-sm text-[#64748B] leading-relaxed mb-6">{description}</p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2B3A67] hover:bg-[#1E293B] text-white text-sm font-semibold transition cursor-pointer"
          >
            <Home className="w-4 h-4" />
            Về Trang chủ
          </button>
          {onGoBack && (
            <button
              type="button"
              onClick={onGoBack}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#F1EDE6] text-[#334155] border border-[#E2DCD0] text-sm font-semibold transition cursor-pointer"
            >
              Quay lại
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
