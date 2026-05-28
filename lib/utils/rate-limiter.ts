const uploadCounts = new Map<string, { count: number; resetAt: number }>()

const RATE_LIMIT = 10
const WINDOW_MS = 60 * 60 * 1000

export function checkUploadRateLimit(userId: string): {
  allowed: boolean
  remaining: number
  resetAt: number
} {
  const now = Date.now()
  const entry = uploadCounts.get(userId)

  if (!entry || now > entry.resetAt) {
    uploadCounts.set(userId, { count: 1, resetAt: now + WINDOW_MS })
    return { allowed: true, remaining: RATE_LIMIT - 1, resetAt: now + WINDOW_MS }
  }

  if (entry.count >= RATE_LIMIT) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt }
  }

  entry.count++
  return { allowed: true, remaining: RATE_LIMIT - entry.count, resetAt: entry.resetAt }
}
