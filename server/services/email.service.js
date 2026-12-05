import nodemailer from 'nodemailer'
import {
  getMailConfig,
  getMailConfigSignature,
  getRecipientList,
  isMailConfigured,
} from '../config/mail.config.js'
import { buildEnquiryEmail } from '../templates/enquiryEmail.js'

let cachedTransporter = null
let cachedSignature = ''

export function isDevelopmentTestingMode() {
  if (process.env.NODE_ENV === 'production') {
    return false
  }
  const emailTestMode = String(process.env.EMAIL_TEST_MODE || '').trim().toLowerCase() === 'true'
  const legacyDevMode = String(process.env.ENQUIRY_DEV_MODE || '').trim().toLowerCase() === 'true'
  return emailTestMode || legacyDevMode
}

export function classifySmtpError(err) {
  const code = String(err?.code || '').toUpperCase()
  const msg = String(err?.message || '').toLowerCase()

  if (code === 'EAUTH' || err?.responseCode === 535 || msg.includes('auth')) {
    return 'smtp_auth_failed'
  }
  if (code === 'ETIMEDOUT' || msg.includes('timeout')) {
    return 'smtp_timeout'
  }
  if (
    code === 'ECONNECTION' ||
    code === 'ECONNREFUSED' ||
    code === 'ENOTFOUND' ||
    code === 'EHOSTUNREACH' ||
    code === 'ESOCKET'
  ) {
    return 'smtp_connection_failed'
  }
  if (msg.includes('certificate') || msg.includes('tls') || msg.includes('ssl')) {
    return 'smtp_tls_error'
  }
  if (code === 'EENVELOPE' || err?.responseCode === 550 || err?.responseCode === 553) {
    return 'smtp_envelope_rejected'
  }
  return 'smtp_delivery_error'
}

/**
 * Returns a shared reusable Nodemailer SMTP transporter configured from
 * server-side environment variables with TLS certificate validation enforced.
 */
export function getMailTransporter() {
  if (!isMailConfigured()) {
    throw new Error('SMTP mail configuration is incomplete.')
  }

  const signature = getMailConfigSignature()
  if (cachedTransporter && cachedSignature === signature) {
    return cachedTransporter
  }

  const config = getMailConfig()
  // Stage timeouts sum cleanly under 18s (5s connect + 5s greeting + 8s socket)
  // so backend SMTP finishes well inside the frontend 25s request window.
  cachedTransporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    requireTLS: config.requireTLS,
    auth: config.auth,
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 8000,
    tls: {
      rejectUnauthorized: true,
      minVersion: 'TLSv1.2',
    },
  })
  cachedSignature = signature

  return cachedTransporter
}

export function resetMailTransporterCache() {
  if (cachedTransporter && typeof cachedTransporter.close === 'function') {
    cachedTransporter.close()
  }
  cachedTransporter = null
  cachedSignature = ''
}

/**
 * Prepares the complete server-controlled email payload without ever accepting
 * recipient, sender, subject, or raw HTML overrides from the customer request.
 */
export function prepareEnquiryEmailPayload(enquiry, { isTestEmail = false } = {}) {
  const config = getMailConfig()
  const { subject, text, html } = buildEnquiryEmail(enquiry, { isTestEmail })

  return {
    from: config.from || undefined,
    to: config.to || undefined,
    replyTo: enquiry.email,
    subject,
    text,
    html,
  }
}

/**
 * Verifies SMTP server connectivity, TLS, and authentication using transporter.verify().
 * Never called automatically on app boot or exposed via public HTTP routes.
 */
export async function verifyMailConnection({ transporter } = {}) {
  const activeTransporter = transporter || getMailTransporter()
  return activeTransporter.verify()
}

/**
 * Delivers an enquiry notification through the configured SMTP transport.
 *
 * - In explicit local development test mode (NODE_ENV !== 'production' and EMAIL_TEST_MODE=true),
 *   returns 200 with deliveryStatus: 'not_sent' without sending any real email.
 * - Otherwise requires valid SMTP configuration and mail-server recipient acceptance before
 *   returning 200 ('accepted_by_mail_server'). Never performs automatic retries on uncertain failures.
 */
export async function sendEnquiryNotification(enquiry, { transporter, isTestEmail = false } = {}) {
  const preparedPayload = prepareEnquiryEmailPayload(enquiry, { isTestEmail })

  if (!isTestEmail && isDevelopmentTestingMode()) {
    return {
      httpStatus: 200,
      success: true,
      deliveryStatus: 'not_sent',
      message: 'Enquiry validated in development mode. Email has not been sent.',
    }
  }

  if (!transporter && !isMailConfigured()) {
    console.error(
      JSON.stringify({
        event: 'smtp_config_missing',
        reference: enquiry.reference,
      })
    )
    return {
      httpStatus: 503,
      success: false,
      deliveryStatus: 'unavailable',
      message: 'Unable to submit your enquiry at the moment. Please contact ADR Enterprises directly.',
    }
  }

  const config = getMailConfig()
  const activeTransporter = transporter || getMailTransporter()
  const expectedRecipients = getRecipientList(config.to)

  try {
    const info = await activeTransporter.sendMail(preparedPayload)
    const acceptedList = Array.isArray(info?.accepted)
      ? info.accepted.map((a) => String(a).trim().toLowerCase())
      : []
    const rejectedList = Array.isArray(info?.rejected) ? info.rejected : []

    const hasAcceptedRecipient =
      expectedRecipients.length > 0
        ? expectedRecipients.some((r) => acceptedList.includes(r))
        : acceptedList.length > 0

    if (!hasAcceptedRecipient || rejectedList.length > 0) {
      console.error(
        JSON.stringify({
          event: 'smtp_recipient_rejected',
          reference: enquiry.reference,
          acceptedCount: acceptedList.length,
          rejectedCount: rejectedList.length,
        })
      )
      return {
        httpStatus: 503,
        success: false,
        deliveryStatus: 'rejected',
        message: 'Unable to submit your enquiry at the moment. Please contact ADR Enterprises directly.',
      }
    }

    return {
      httpStatus: 200,
      success: true,
      deliveryStatus: 'accepted_by_mail_server',
      message: 'Your enquiry has been submitted successfully.',
      messageId: info?.messageId || null,
      acceptedCount: acceptedList.length,
      rejectedCount: rejectedList.length,
    }
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'smtp_delivery_failed',
        reference: enquiry.reference,
        errorCategory: classifySmtpError(err),
        errorCode: err?.code || null,
        responseCode: err?.responseCode || null,
      })
    )
    return {
      httpStatus: 503,
      success: false,
      deliveryStatus: 'failed',
      message: 'Unable to submit your enquiry at the moment. Please contact ADR Enterprises directly.',
    }
  }
}
