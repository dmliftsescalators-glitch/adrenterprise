import crypto from 'crypto'

/**
 * Server-side mail configuration.
 * All SMTP credentials and recipient addresses are controlled strictly by environment variables.
 */
export function getMailConfig() {
  const port = Number(process.env.SMTP_PORT) || 465
  const secureEnv = process.env.SMTP_SECURE
  const secure =
    typeof secureEnv === 'string' && secureEnv.trim() !== ''
      ? secureEnv.trim().toLowerCase() === 'true'
      : port === 465

  const user = (process.env.SMTP_USER || '').trim()
  const rawFrom = (process.env.MAIL_FROM || '').trim()
  let from = rawFrom || user
  if (rawFrom && !rawFrom.includes('@') && user.includes('@')) {
    from = `"${rawFrom.replace(/[\r\n"]/g, '')}" <${user}>`
  }
  const to = (process.env.ENQUIRY_RECEIVER_EMAIL || '').trim()

  return {
    host: (process.env.SMTP_HOST || '').trim(),
    port,
    secure,
    requireTLS: !secure && port === 587,
    auth: {
      user,
      pass: String(process.env.SMTP_PASS || '').trim(),
    },
    from,
    to,
  }
}

export function getRecipientList(rawTo = getMailConfig().to) {
  return String(rawTo || '')
    .split(',')
    .map((addr) => addr.trim().toLowerCase())
    .filter(Boolean)
}

export function getMissingMailVars() {
  const cfg = getMailConfig()
  const missing = []
  if (!cfg.host) missing.push('SMTP_HOST')
  if (!cfg.port) missing.push('SMTP_PORT')
  if (!cfg.auth.user) missing.push('SMTP_USER')
  if (!cfg.auth.pass) missing.push('SMTP_PASS')
  if (!cfg.from) missing.push('MAIL_FROM')
  if (!cfg.to) missing.push('ENQUIRY_RECEIVER_EMAIL')
  return missing
}

export function isMailConfigured() {
  return getMissingMailVars().length === 0
}

/**
 * Computes a non-secret signature of the active SMTP settings so the singleton
 * Nodemailer transporter is reused unless configuration actually changes.
 */
export function getMailConfigSignature() {
  const cfg = getMailConfig()
  return crypto
    .createHash('sha256')
    .update(
      [
        cfg.host,
        String(cfg.port),
        String(cfg.secure),
        cfg.auth.user,
        cfg.auth.pass,
        cfg.from,
        cfg.to,
      ].join('|')
    )
    .digest('hex')
}
