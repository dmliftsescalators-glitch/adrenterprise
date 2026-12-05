import './config/env.js'
import fs from 'fs'
import path from 'path'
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

import { projectRootDir } from './config/env.js'

export const rootDir = projectRootDir

function resolveDistDir() {
  const candidates = [
    path.join(rootDir, 'dist'),
    path.join(process.cwd(), 'dist'),
  ]
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'index.html'))) {
      return dir
    }
  }
  return candidates[0]
}

export const distDir = resolveDistDir()
export const indexHtmlPath = path.join(distDir, 'index.html')

export function hasProductionDist() {
  return fs.existsSync(indexHtmlPath)
}

const app = express()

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

// API origin guard, rate limiting, and routes (must stay registered before static/SPA fallback)
app.use('/api', apiOriginGuard, apiLimiter, enquiryRoutes)
app.use('/api', apiNotFoundHandler)

// Production static assets & SPA fallback (never intercepts /api or blocked sensitive paths)
if (hasProductionDist()) {
  app.use(express.static(distDir, { dotfiles: 'deny' }))
  app.get(/^(?!\/api(?:\/|$)).*/, (req, res) => {
    res.sendFile(indexHtmlPath)
  })
}

// Centralized error handler
app.use(errorHandler)

export default app
