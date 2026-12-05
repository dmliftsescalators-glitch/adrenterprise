const DEFAULT_ENQUIRY_ENDPOINT = '/api/enquiries'
// Exceeds worst-case backend SMTP stage budget (~18s) so valid mail sends are not prematurely aborted client-side
const DEFAULT_TIMEOUT_MS = 25000

const STRICT_EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/
const VALID_NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]{1,119}$/u
const PHONE_CHARS_RE = /^[+\d\s().-]{7,28}$/
const UNSAFE_EMAIL_HEADER_RE = /[\r\n]|(?:^|\s)(?:bcc|cc|to|content-type|mime-version)\s*:/i
const DANGEROUS_HTML_RE =
  /<\s*\/?\s*(?:script|iframe|object|embed|style|link|meta|svg|form)\b|javascript\s*:|on[a-z]+\s*=/i

function hasControlChars(str) {
  return /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(str)
}

export function getEnquiryEndpoint() {
  const configured = (import.meta.env.VITE_ENQUIRY_ENDPOINT || '').trim()
  if (!configured) {
    return DEFAULT_ENQUIRY_ENDPOINT
  }
  if (configured.startsWith('/') || configured.startsWith('https://')) {
    return configured
  }
  return DEFAULT_ENQUIRY_ENDPOINT
}

export function generateIdempotencyKey() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `adr-${crypto.randomUUID()}`
  }
  return `adr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`
}

export function isValidContactPhone(rawPhone) {
  const cleaned = String(rawPhone ?? '').replace(/\s+/g, ' ').trim()
  if (!cleaned || !PHONE_CHARS_RE.test(cleaned)) return false

  const digits = cleaned.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) return false

  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) return true
  if (digits.length === 11 && /^0[6-9]\d{9}$/.test(digits)) return true
  if (digits.length === 12 && /^91[6-9]\d{9}$/.test(digits)) return true
  if (cleaned.startsWith('+') && digits.length >= 10 && digits.length <= 15) return true

  return false
}

/**
 * Mirrors server-side validation rules closely so customers get immediate field feedback
 * without disturbing form layout.
 */
export function validateEnquiryForm(formData) {
  const errors = {}

  const rawName = String(formData.fullName ?? '')
  const fullName = rawName.replace(/\s+/g, ' ').trim()
  if (!fullName) {
    errors.fullName = 'Full Name is required.'
  } else if (/[\r\n]/.test(rawName) || hasControlChars(rawName) || DANGEROUS_HTML_RE.test(rawName)) {
    errors.fullName = 'Enter a valid full name without special control characters.'
  } else if (fullName.length < 2 || fullName.length > 100 || !VALID_NAME_RE.test(fullName)) {
    errors.fullName = 'Please enter a valid full name (2 to 100 letters).'
  }

  const rawCompany = String(formData.companyName ?? '')
  if (rawCompany.length > 150) {
    errors.companyName = 'Company name must not exceed 150 characters.'
  } else if (hasControlChars(rawCompany) || DANGEROUS_HTML_RE.test(rawCompany)) {
    errors.companyName = 'Invalid characters in company name.'
  }

  const rawEmail = String(formData.email ?? '')
  const email = rawEmail.trim()
  if (!email) {
    errors.email = 'Email Address is required.'
  } else if (
    email.length > 254 ||
    hasControlChars(rawEmail) ||
    UNSAFE_EMAIL_HEADER_RE.test(rawEmail) ||
    email.includes('..') ||
    !STRICT_EMAIL_RE.test(email)
  ) {
    errors.email = 'Please enter a valid email address.'
  }

  const rawPhone = String(formData.phone ?? '')
  if (!rawPhone.trim()) {
    errors.phone = 'Phone Number is required.'
  } else if (rawPhone.trim().length > 30 || !isValidContactPhone(rawPhone)) {
    errors.phone = 'Enter a valid Indian mobile or international phone number.'
  }

  if (!String(formData.productCategory ?? '').trim()) {
    errors.productCategory = 'Please select a product or service category.'
  }

  const rawMessage = String(formData.message ?? '')
  const message = rawMessage.trim()
  if (!message) {
    errors.message = 'Please describe your requirement or project details.'
  } else if (hasControlChars(rawMessage) || DANGEROUS_HTML_RE.test(rawMessage)) {
    errors.message = 'HTML scripts or unsafe active tags are not permitted.'
  } else if (message.length < 8) {
    errors.message = 'Please provide a little more detail (minimum 8 characters).'
  } else if (rawMessage.length > 5000) {
    errors.message = 'Message must not exceed 5,000 characters.'
  }

  return errors
}

/**
 * Determines the validated enquiryType from explicit navigation context and form choices,
 * preventing misclassification between civil and electrical services or products.
 */
export function resolveEnquiryType({
  explicitType = '',
  productCategory = '',
  productName = '',
  capacityRating = '',
  serviceDivision = '',
  message = '',
}) {
  if (productName || capacityRating) {
    return 'product_enquiry'
  }
  if (explicitType === 'quotation_request' || explicitType === 'product_enquiry') {
    return explicitType
  }
  if (explicitType === 'civil_enquiry' || explicitType === 'electrical_enquiry' || explicitType === 'service_enquiry') {
    return explicitType
  }
  if (productCategory === 'Electrical Contracting & Turnkey Projects') {
    if (serviceDivision === 'civil' || /\b(building construction|layout development|civil)\b/i.test(message)) {
      return 'civil_enquiry'
    }
    return 'electrical_enquiry'
  }
  if (explicitType === 'general_enquiry') {
    return 'general_enquiry'
  }
  return 'contact_enquiry'
}

/**
 * Centralized enquiry submission client.
 * Returns { ok: true, reference, deliveryStatus, message } ONLY when the backend
 * confirms deliveryStatus === 'accepted_by_mail_server'.
 */
export async function submitEnquiry(payload, { idempotencyKey, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  const endpoint = getEnquiryEndpoint()
  const controller = new AbortController()
  const timerId = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
      },
      body: JSON.stringify({
        ...payload,
        ...(idempotencyKey ? { idempotencyKey } : {}),
      }),
      signal: controller.signal,
    })

    const contentType = response.headers.get('content-type') || ''
    const data = contentType.includes('application/json')
      ? await response.json().catch(() => null)
      : null

    if (
      response.ok &&
      data?.success === true &&
      data?.deliveryStatus === 'accepted_by_mail_server'
    ) {
      return {
        ok: true,
        status: response.status,
        reference: data.reference || '',
        deliveryStatus: data.deliveryStatus,
        message: data.message || 'Your enquiry has been submitted successfully.',
      }
    }

    if (response.ok && data?.success === true && data?.deliveryStatus === 'not_sent') {
      return {
        ok: false,
        status: response.status,
        isDevTestMode: true,
        reference: data.reference || '',
        message:
          'Online email delivery is not enabled in local test mode (message was not emailed). Please contact ADR Enterprises directly using the email or phone links below.',
      }
    }

    if (response.status === 400 && data?.errors) {
      return {
        ok: false,
        status: 400,
        errors: data.errors,
        message: data.message || 'Please check the submitted information.',
      }
    }

    if (response.status === 409) {
      return {
        ok: false,
        status: 409,
        message:
          data?.message ||
          'This enquiry is already being processed or uses a conflicting submission identifier.',
      }
    }

    if (response.status === 429) {
      return {
        ok: false,
        status: 429,
        message:
          data?.message ||
          'Too many enquiry attempts from your connection. Please wait a few minutes or contact us directly below.',
      }
    }

    return {
      ok: false,
      status: response.status,
      message:
        'Unable to submit your enquiry at the moment. Please try again or contact us directly using the contact details provided below.',
    }
  } catch (err) {
    if (err?.name === 'AbortError') {
      return {
        ok: false,
        status: 0,
        uncertainTimeout: true,
        message:
          'The request timed out before confirmation was received. Please wait a moment before retrying or reach us directly via email or phone below.',
      }
    }

    return {
      ok: false,
      status: 0,
      isNetworkError: true,
      message:
        'Unable to reach the enquiry server right now. Please try again or contact us directly using the contact details below.',
    }
  } finally {
    clearTimeout(timerId)
  }
}
