import rateLimit from 'express-rate-limit'

function readPositiveInt(envName, fallback) {
  const parsed = Number(process.env[envName])
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback
}

const RATE_LIMIT_MESSAGE = {
  success: false,
  message:
    'Too many enquiry attempts. Please try again after some time or contact ADR Enterprises directly.',
}

/**
 * General API rate limiter across /api endpoints (e.g., /api/health & /api/enquiries).
 */
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: () => readPositiveInt('API_RATE_LIMIT_MAX', 120),
  skip: (req) => req.path === '/health',
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many API requests from this connection. Please try again shortly.',
  },
})

/**
 * 15-minute per-IP enquiry limiter (default: 5 enquiries per 15 minutes).
 */
export const enquiryWindowLimiter = rateLimit({
  windowMs: readPositiveInt('ENQUIRY_RATE_LIMIT_WINDOW_MS', 15 * 60 * 1000),
  max: () => readPositiveInt('ENQUIRY_RATE_LIMIT_MAX', 5),
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: RATE_LIMIT_MESSAGE,
})

/**
 * Hourly per-IP enquiry limiter (default: 15 enquiries per hour).
 */
export const enquiryHourlyLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: () => readPositiveInt('ENQUIRY_HOURLY_RATE_LIMIT_MAX', 15),
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: RATE_LIMIT_MESSAGE,
})

/**
 * Global hourly enquiry limiter protecting mail-server quota across all visitors (default: 100/hr).
 */
export const enquiryGlobalLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: () => readPositiveInt('ENQUIRY_GLOBAL_HOURLY_MAX', 100),
  keyGenerator: () => 'global_enquiry_pool',
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: RATE_LIMIT_MESSAGE,
})

export const enquiryLimiters = [
  enquiryGlobalLimiter,
  enquiryHourlyLimiter,
  enquiryWindowLimiter,
]

export function resetEnquiryRateLimits(ipList = ['127.0.0.1', '::ffff:127.0.0.1', '::1']) {
  for (const limiter of [enquiryWindowLimiter, enquiryHourlyLimiter]) {
    if (typeof limiter.resetKey === 'function') {
      for (const ip of ipList) limiter.resetKey(ip)
    }
  }
  if (typeof enquiryGlobalLimiter.resetKey === 'function') {
    enquiryGlobalLimiter.resetKey('global_enquiry_pool')
  }
}
