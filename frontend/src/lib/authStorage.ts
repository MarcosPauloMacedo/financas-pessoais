import type { AuthState, AuthTokens } from '@/interfaces/auth'
import { getAuthUserFromToken } from './jwt'

const AUTH_STORAGE_KEY = 'auth'
const ACCESS_TOKEN_KEY = 'access_token'
const REFRESH_TOKEN_KEY = 'refresh_token'

export function buildAuthState(tokens: AuthTokens): AuthState {
  const user = getAuthUserFromToken(tokens.access_token)
  const expiresAt = user.exp ? user.exp * 1000 : null

  return {
    accessToken: tokens.access_token,
    refreshToken: tokens.refresh_token,
    user,
    expiresAt,
  }
}

export function saveAuthState(auth: AuthState) {
  if (typeof window === 'undefined') return

  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth))
  localStorage.setItem(ACCESS_TOKEN_KEY, auth.accessToken)
  localStorage.setItem(REFRESH_TOKEN_KEY, auth.refreshToken)
}

export function getAuthState(): AuthState | null {
  if (typeof window === 'undefined') return null

  const raw = localStorage.getItem(AUTH_STORAGE_KEY)
  if (raw) {
    try {
      return JSON.parse(raw) as AuthState
    } catch {
      // fall through to fallback
    }
  }

  const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY)
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY)

  if (accessToken && refreshToken) {
    const auth = buildAuthState({ access_token: accessToken, refresh_token: refreshToken })
    saveAuthState(auth)
    return auth
  }

  return null
}

export function clearAuthState() {
  if (typeof window === 'undefined') return

  localStorage.removeItem(AUTH_STORAGE_KEY)
  localStorage.removeItem(ACCESS_TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
}

export function getAccessToken() {
  return getAuthState()?.accessToken ?? null
}

export function getRefreshToken() {
  return getAuthState()?.refreshToken ?? null
}

export function getAuthUser() {
  return getAuthState()?.user ?? null
}
