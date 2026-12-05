import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'
import express from 'express'
import helmet from 'helmet'
import enquiryRoutes from './routes/enquiry.routes.js'
import { apiLimiter } from './middleware/rateLimiter.js'
import { apiNotFoundHandler, errorHandler } from './middleware/errorHandler.js'
import {
  apiOriginGuard,
  blockSensitivePaths,
  resolveTrustProxy,
} from './middleware/security.js'

// Load local overrides first, then default .env, without overriding host-injected environment variables
dotenv.config({ path: '.env.local', quiet: true })
dotenv.config({ quiet: true })

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const indexHtmlPath = path.join(distDir, 'index.html')

const app = express()
const PORT = Number(process.env.PORT) || 5000

// Controlled reverse-proxy resolution (e.g., TRUST_PROXY=1 for single Hostinger proxy; false locally)
app.set('trust proxy', resolveTrustProxy())
app.disable('x-powered-by')

const enableHsts =
  process.env.NODE_ENV === 'production' &&
  String(process.env.ENABLE_HSTS || '').trim().toLowerCase() === 'true'

// HTTP security headers compatible with Vite React, Motion animations, and Google Fonts
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'blob:'],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'self'"],
      },
    },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    frameguard: { action: 'sameorigin' },
    hsts: enableHsts ? { maxAge: 15552000, includeSubDomains: true } : false,
    crossOriginEmbedderPolicy: false,
  })
)

// Explicit 32 KB JSON body limit for text & structured enquiry payloads
app.use(express.json({ limit: '32kb' }))

// Prevent direct HTTP probing of dotfiles (.env, .git), backend source, or scratch previews
app.use(blockSensitivePaths)

// API origin guard, rate limiting, and routes
app.use('/api', apiOriginGuard, apiLimiter, enquiryRoutes)
app.use('/api', apiNotFoundHandler)

// Production static assets & SPA fallback (never intercepts /api or blocked sensitive paths)
if (fs.existsSync(indexHtmlPath)) {
  app.use(express.static(distDir, { dotfiles: 'deny' }))
  app.get(/^(?!\/api(?:\/|$)).*/, (req, res) => {
    res.sendFile(indexHtmlPath)
  })
}

// Centralized error handler
app.use(errorHandler)

export function startServer(port = PORT) {
  return app.listen(port, () => {
    console.log(`ADR Enterprises server listening on port ${port}`)
  })
}

const isDirectExecution =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)

if (isDirectExecution) {
  startServer()
}

export default app
