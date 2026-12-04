import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js'
import type { GoogleUser } from '../types/auth'

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || ''
const supabaseAnonKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() || ''

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null

export function mapSupabaseUser(user: User): GoogleUser {
  const meta = user.user_metadata || {}
  return {
    id: user.id,
    name:
      (meta.full_name as string | undefined) ||
      (meta.name as string | undefined) ||
      user.email?.split('@')[0] ||
      'Người dùng',
    email: user.email || '',
    picture: (meta.avatar_url as string | undefined) || (meta.picture as string | undefined),
  }
}

export async function signInWithGoogleSupabase(): Promise<{ error?: string }> {
  if (!supabase) {
    return { error: 'Chưa cấu hình VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY.' }
  }
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin,
      queryParams: {
        access_type: 'offline',
        prompt: 'select_account',
      },
    },
  })
  return error ? { error: error.message } : {}
}

export async function signOutSupabase(): Promise<void> {
  if (!supabase) return
  await supabase.auth.signOut()
}
