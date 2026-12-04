import type { GoogleUser } from '../types/auth'

const AUTH_USER_KEY = 'nihongo_studio_auth_user_v1'
const RUNTIME_CLIENT_ID_KEY = 'nihongo_studio_google_client_id_v1'

interface GoogleJwtPayload {
  sub?: string
  name?: string
  email?: string
  picture?: string
}

/** Decode Google ID Token JWT payload (UTF-8 safe for Vietnamese names) */
export function decodeGoogleJwt(token: string): GoogleUser | null {
  try {
    const parts = token.split('.')
    if (parts.length < 2) return null
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join(''),
    )
    const payload = JSON.parse(jsonPayload) as GoogleJwtPayload
    if (!payload.sub || !payload.email) return null
    return {
      id: payload.sub,
      name: payload.name || payload.email.split('@')[0],
      email: payload.email,
      picture: payload.picture,
    }
  } catch {
    return null
  }
}

export function loadSavedUser(): GoogleUser | null {
  try {
    const raw = localStorage.getItem(AUTH_USER_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as GoogleUser
    return parsed?.id ? parsed : null
  } catch {
    return null
  }
}

export function saveUser(user: GoogleUser | null): void {
  try {
    if (!user) {
      localStorage.removeItem(AUTH_USER_KEY)
    } else {
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user))
    }
  } catch {
    // ignore
  }
}

export function getGoogleClientId(): string {
  const envId = (import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined)?.trim()
  if (envId) return envId
  try {
    return (localStorage.getItem(RUNTIME_CLIENT_ID_KEY) || '').trim()
  } catch {
    return ''
  }
}

export function saveRuntimeGoogleClientId(clientId: string): void {
  try {
    const trimmed = clientId.trim()
    if (!trimmed) {
      localStorage.removeItem(RUNTIME_CLIENT_ID_KEY)
    } else {
      localStorage.setItem(RUNTIME_CLIENT_ID_KEY, trimmed)
    }
  } catch {
    // ignore
  }
}
