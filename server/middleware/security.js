/**
 * Resolves Express 'trust proxy' setting cleanly from TRUST_PROXY environment variable.
 * Never sets 'trust proxy' blindly to true so attackers cannot spoof X-Forwarded-For headers.
 *
 * Examples:
 * - Unset or "0"/"false": false (direct socket IP; local default)
 * - "1" (Hostinger single Nginx/LiteSpeed reverse proxy): 1
 * - "loopback": "loopback"
 */
export function resolveTrustProxy() {
  const raw = (process.env.TRUST_PROXY || '').trim()
  if (!raw || raw.toLowerCase() === 'false' || raw === '0') {
    return false
  }
  if (raw.toLowerCase() === 'true') {
    // Coerce overly permissive 'true' to single trusted reverse-proxy hop
    return 1
  }
  if (/^\d+$/.test(raw)) {
    const hops = Number(raw)
    return hops >= 1 && hops <= 5 ? hops : 1
  }
  return raw
}

/**
 * Rejects unauthorized cross-origin browser requests on /api/* while supporting
 * same-origin deployment, configured ALLOWED_ORIGINS, and local Vite dev proxy.
 */
export function apiOriginGuard(req, res, next) {
  const origin = req.get('Origin')
  if (!origin) {
    return next()
  }

  let parsedOrigin
  try {
    parsedOrigin = new URL(origin)
  } catch {
    return res.status(403).json({
      success: false,
      message: 'Origin is not permitted.',
    })
  }

  const requestHost = (req.get('Host') || '').toLowerCase()
  const forwardedHost = req.app.get('trust proxy')
    ? String(req.get('X-Forwarded-Host') || '').split(',')[0].trim().toLowerCase()
    : ''
  const originHost = parsedOrigin.host.toLowerCase()
  const isSameHost =
    (requestHost && originHost === requestHost) ||
    (forwardedHost && originHost === forwardedHost)

  const allowedList = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((o) => o.trim().toLowerCase())
    .filter(Boolean)

  const isExplicitlyAllowed = allowedList.includes(parsedOrigin.origin.toLowerCase())

  const isLocalDevViteOrigin =
    process.env.NODE_ENV !== 'production' &&
    ['localhost', '127.0.0.1'].includes(parsedOrigin.hostname)

  if (!isSameHost && !isExplicitlyAllowed && !isLocalDevViteOrigin) {
    return res.status(403).json({
      success: false,
      message: 'Cross-origin request is not permitted.',
    })
  }

  if (isExplicitlyAllowed || (isLocalDevViteOrigin && !isSameHost)) {
    res.setHeader('Access-Control-Allow-Origin', parsedOrigin.origin)
    res.setHeader('Vary', 'Origin')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Idempotency-Key')
  }

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  return next()
}

const BLOCKED_PRIVATE_PATH_RE =
  /^\/(?:\.|server(?:\/|$)|scratch(?:\/|$)|node_modules(?:\/|$)|package(?:-lock)?\.json$|vite\.config\.js$|vercel\.json$|README\.md$)/i

/**
 * Blocks direct HTTP probing of dotfiles (.env, .git), backend source files,
 * test/preview directories, and config files before static/SPA fallback.
 */
export function blockSensitivePaths(req, res, next) {
  const cleanPath = String(req.path || '')
  if (BLOCKED_PRIVATE_PATH_RE.test(cleanPath) || cleanPath.includes('/.')) {
    return res.status(404).json({
      success: false,
      message: 'Resource not found.',
    })
  }
  return next()
}
