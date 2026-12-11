const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const requestTimestamps = new Map<string, number[]>();

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function resetContactRateLimiter(): void {
  requestTimestamps.clear();
}

export function isContactRateLimited(
  clientKey: string,
  now: number = Date.now()
): boolean {
  const existing = requestTimestamps.get(clientKey) ?? [];
  const valid = existing.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (valid.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestTimestamps.set(clientKey, valid);
    return true;
  }
  valid.push(now);
  requestTimestamps.set(clientKey, valid);
  return false;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}
