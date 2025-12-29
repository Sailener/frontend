export type JwtPayload = {
  role?: string
  exp?: number
  [k: string]: unknown
}

/**
 * Accepts both "Bearer eyJ..." and "eyJ..." tokens.
 * Returns null on any decode/parse error.
 */
export function decodeJwtPayload(token: string): JwtPayload | null {
  const raw = token.startsWith('Bearer ') ? token.slice(7) : token
  const parts = raw.split('.')
  if (parts.length < 2 || !parts[1]) return null

  const base64Url = parts[1]
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')

  try {
    return JSON.parse(atob(padded)) as JwtPayload
  } catch {
    return null
  }
}

export function isJwtExpired(payload: JwtPayload | null): boolean {
  if (!payload?.exp) return false
  // exp is seconds since epoch
  return Date.now() >= payload.exp * 1000
}
