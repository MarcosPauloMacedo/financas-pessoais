import jwtDecode from 'jwt-decode'
import type { AuthUser } from '@/interfaces/auth'

export function decodeJwt<T = Record<string, any>>(token: string): T {
  if (!token) {
    return {} as T
  }

  return jwtDecode<T>(token)
}

export function getAuthUserFromToken(token: string): AuthUser {
  const payload = decodeJwt<Record<string, any>>(token)

  return {
    id: String(payload.sub ?? payload.id ?? ''),
    email: payload.email ?? payload.username ?? '',
    name: payload.name ?? payload.username ?? '',
    role: payload.role ?? payload.roles ?? undefined,
    exp: payload.exp,
  }
}
