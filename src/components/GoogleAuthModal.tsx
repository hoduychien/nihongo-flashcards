import { useState } from 'react'
import { Cloud, Database, ExternalLink, Loader2, UserCheck, X } from 'lucide-react'
import type { GoogleUser } from '../types/auth'
import { isSupabaseConfigured, signInWithGoogleSupabase } from '../lib/supabase'

interface GoogleAuthModalProps {
  onClose: () => void
  onDemoLogin: (user: GoogleUser) => void
}

export function GoogleLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  )
}

export function GoogleAuthModal({ onClose, onDemoLogin }: GoogleAuthModalProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSupabaseGoogleLogin = async () => {
    setLoading(true)
    setError('')
    const result = await signInWithGoogleSupabase()
    if (result.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  const handleDemo = () => {
    onDemoLogin({
      id: 'demo-google-user',
      name: 'Người học Nihongo',
      email: 'nihongo.learner@gmail.com',
      isDemo: true,
    })
    onClose()
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="notion-focus-stage rounded-[12px] max-w-md w-full p-6"
      >
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
              <GoogleLogo className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[var(--ink-primary)] tracking-[-0.015em]">
                Đăng nhập với Google
              </h2>
              <p className="text-xs text-[var(--ink-secondary)]">
                Đồng bộ Từ vựng, Kanji & Chủ đề lên Supabase Cloud
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-[8px] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSupabaseConfigured ? (
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleSupabaseGoogleLogin}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-[8px] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] border border-[var(--border-strong)] text-sm font-semibold text-[var(--ink-primary)] transition cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin text-[var(--accent)]" />
              ) : (
                <GoogleLogo className="w-4 h-4" />
              )}
              {loading ? 'Đang chuyển hướng tới Google...' : 'Tiếp tục với tài khoản Google'}
            </button>

            {error && (
              <div className="rounded-[8px] bg-[var(--danger-soft)] border border-[var(--border-subtle)] px-3 py-2 text-xs text-[var(--danger)]">
                {error}
              </div>
            )}

            <div className="flex items-center gap-1.5 text-xs text-[var(--success)] justify-center pt-1">
              <Cloud className="w-3.5 h-3.5" />
              Đã kết nối Supabase Auth & Database
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-[8px] bg-[var(--warning-soft)] border border-[var(--border-subtle)] p-4 text-xs text-[var(--ink-primary)] space-y-2">
              <div className="font-bold flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-[var(--warning)]" />
                Chưa cấu hình biến môi trường Supabase
              </div>
              <p className="leading-relaxed text-[var(--ink-secondary)]">
                Để bật đăng nhập Google thật và đồng bộ database Supabase, hãy tạo file{' '}
                <code className="px-1 py-0.5 rounded bg-[var(--surface-card)] font-mono text-[11px]">.env</code>{' '}
                (hoặc thêm vào <strong>Vercel → Environment Variables</strong>):
              </p>
              <pre className="rounded-[8px] bg-[#02093a] text-[#e6f3fe] p-2.5 text-[11px] font-mono overflow-x-auto">
{`VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...`}
              </pre>
              <p className="leading-relaxed text-[var(--ink-secondary)]">
                Sau đó chạy file{' '}
                <code className="px-1 py-0.5 rounded bg-[var(--surface-card)] font-mono text-[11px]">
                  supabase/schema.sql
                </code>{' '}
                trong SQL Editor và bật <strong>Google Provider</strong> trong Supabase Authentication.
              </p>
              <a
                href="https://supabase.com/dashboard"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] hover:underline"
              >
                Mở Supabase Dashboard
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <button
              type="button"
              onClick={handleDemo}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] bg-[var(--accent-soft)] hover:brightness-95 text-xs font-semibold text-[var(--accent)] transition cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              Dùng thử chế độ Demo (lưu cục bộ trên trình duyệt)
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
