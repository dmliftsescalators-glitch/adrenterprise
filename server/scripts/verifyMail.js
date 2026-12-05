import dotenv from 'dotenv'
import { getMailConfig, getMissingMailVars } from '../config/mail.config.js'
import {
  classifySmtpError,
  resetMailTransporterCache,
  verifyMailConnection,
} from '../services/email.service.js'

dotenv.config({ path: '.env.local', quiet: true })
dotenv.config({ quiet: true })

async function main() {
  const missing = getMissingMailVars()
  const cfg = getMailConfig()

  console.log('--- ADR Enterprises Private SMTP Verification ---')
  console.log('Configuration summary (credentials redacted):', {
    host: cfg.host || '(not set)',
    port: cfg.port,
    secure: cfg.secure,
    requireTLS: cfg.requireTLS,
    tlsRejectUnauthorized: true,
    smtpUserSet: Boolean(cfg.auth.user),
    smtpPassSet: Boolean(cfg.auth.pass),
    mailFrom: cfg.from || '(not set)',
    enquiryReceiverEmail: cfg.to || '(not set)',
  })

  if (missing.length > 0) {
    console.error('Cannot verify SMTP: missing environment variables:', missing.join(', '))
    console.error('Configure these values in your private local .env file and re-run npm run mail:verify.')
    process.exitCode = 1
    return
  }

  try {
    await verifyMailConnection()
    console.log('SMTP verification succeeded: server connected, TLS verified, and mailbox authenticated.')
    console.log('Note: verify() confirms connection/auth only; run npm run mail:test after confirming recipient to verify delivery.')
  } catch (err) {
    const category = classifySmtpError(err)
    console.error('SMTP verification failed:', {
      category,
      code: err?.code || null,
      responseCode: err?.responseCode || null,
    })
    process.exitCode = 1
  } finally {
    resetMailTransporterCache()
  }
}

main()
