export const ALLOWED_ENQUIRY_TYPES = Object.freeze([
  'general_enquiry',
  'contact_enquiry',
  'product_enquiry',
  'quotation_request',
  'civil_enquiry',
  'electrical_enquiry',
  'service_enquiry',
])

export const ALLOWED_ENQUIRY_SOURCES = Object.freeze([
  'website_contact_form',
  'product_catalogue_modal',
  'navbar_slide_for_quote',
  'footer_slide_cta',
  'brand_partnership_modal',
  'services_section',
  'hero_section',
  'api_client',
])

const ALLOWED_INPUT_KEYS = new Set([
  'enquiryType',
  'enquirySource',
  'source',
  'fullName',
  'name',
  'companyName',
  'email',
  'phone',
  'mobile',
  'alternatePhone',
  'location',
  'projectAddress',
  'selectedService',
  'service',
  'productCategory',
  'category',
  'selectedSegment',
  'productSubcategory',
  'subcategory',
  'productName',
  'manufacturer',
  'productBrand',
  'brand',
  'productModel',
  'model',
  'technicalSpecifications',
  'capacityRating',
  'kvaRating',
  'rating',
  'quantity',
  'projectRequirements',
  'message',
  'botField',
  'idempotencyKey',
  'submittedAt', // Ignored server-side; allowed only for legacy payload tolerance
])

const UNSAFE_EMAIL_HEADER_RE = /[\r\n]|(?:^|\s)(?:bcc|cc|to|content-type|mime-version)\s*:/i
const STRICT_EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/
const VALID_NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]{1,119}$/u
const PHONE_CHARS_RE = /^[+\d\s().-]{7,28}$/
const DANGEROUS_HTML_RE =
  /<\s*\/?\s*(?:script|iframe|object|embed|style|link|meta|svg|form)\b|javascript\s*:|on[a-z]+\s*=/i

function hasControlChars(str) {
  return /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(str)
}

function normalizeText(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim()
}

function cleanMultiLine(value) {
  return String(value ?? '').replace(/\r\n/g, '\n').trim()
}

function normalizePhone(rawPhone) {
  const cleaned = normalizeText(rawPhone)
  if (!cleaned || cleaned.length > 30) return { valid: false, normalized: '' }
  if (!PHONE_CHARS_RE.test(cleaned)) return { valid: false, normalized: '' }

  const digits = cleaned.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) {
    return { valid: false, normalized: '' }
  }

  // Normalize standard Indian numbers (10 digits starting 6-9, 0XXXXXXXXXX, or 91XXXXXXXXXX)
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return { valid: true, normalized: `+91${digits}`, display: cleaned }
  }
  if (digits.length === 11 && /^0[6-9]\d{9}$/.test(digits)) {
    return { valid: true, normalized: `+91${digits.slice(1)}`, display: cleaned }
  }
  if (digits.length === 12 && /^91[6-9]\d{9}$/.test(digits)) {
    return { valid: true, normalized: `+${digits}`, display: cleaned }
  }

  // International phone format (+countrycode + number)
  if (cleaned.startsWith('+') && digits.length >= 10 && digits.length <= 15) {
    return { valid: true, normalized: `+${digits}`, display: cleaned }
  }

  return { valid: false, normalized: '' }
}

function resolveDefaultEnquiryType(raw) {
  const category = normalizeText(raw.productCategory ?? raw.category)
  const hasProductSpecific = Boolean(
    raw.productName || raw.capacityRating || raw.kvaRating || raw.rating
  )

  if (hasProductSpecific) return 'product_enquiry'
  if (/civil|construction|layout/i.test(category)) return 'civil_enquiry'
  if (/electrical contracting|turnkey/i.test(category)) return 'electrical_enquiry'
  if (category) return 'contact_enquiry'
  return 'general_enquiry'
}

function logRejectedValidation(status, enquiryType, enquirySource, outcome, errorFields) {
  console.info(
    JSON.stringify({
      event: 'enquiry_api',
      httpStatus: status,
      reference: null,
      enquiryType: enquiryType || 'unknown',
      enquirySource: enquirySource || 'unknown',
      validationOutcome: outcome || 'rejected',
      deliveryStatus: 'none',
      invalidFields: errorFields,
    })
  )
}

/**
 * Validates content type, allow-listed schema fields, strict length limits,
 * honeypot spam check, enquiry type, XSS/header injection guards, and normalizes data.
 */
export function validateEnquiry(req, res, next) {
  if (!req.is('application/json')) {
    logRejectedValidation(415, 'unknown', 'unknown', 'rejected', ['contentType'])
    return res.status(415).json({
      success: false,
      message: 'Unsupported content type. Expected application/json.',
    })
  }

  const body = req.body
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({
      success: false,
      message: 'Please check the submitted information.',
      errors: { body: 'Request body must be a JSON object.' },
    })
  }

  const errors = {}

  // Reject unexpected or unsafe fields (e.g. custom recipients, subjects, raw HTML, SMTP host overrides)
  for (const key of Object.keys(body)) {
    if (!ALLOWED_INPUT_KEYS.has(key)) {
      errors[key] = 'Unsupported or unsafe field is not allowed.'
    }
  }
  if (Object.keys(errors).length > 0) {
    logRejectedValidation(400, 'unknown', 'unknown', 'rejected', Object.keys(errors))
    return res.status(400).json({
      success: false,
      message: 'Please check the submitted information.',
      errors,
    })
  }

  // Honeypot anti-spam check (do not leak spam-detection rules in response)
  if (normalizeText(body.botField)) {
    logRejectedValidation(
      400,
      normalizeText(body.enquiryType).slice(0, 60),
      'honeypot',
      'spam_blocked',
      ['spam']
    )
    return res.status(400).json({
      success: false,
      message: 'Unable to process your enquiry request.',
    })
  }

  // Enquiry Type validation
  const rawType = normalizeText(body.enquiryType)
  if (rawType.length > 60) {
    errors.enquiryType = 'Invalid enquiry type.'
  }
  const enquiryType = rawType || resolveDefaultEnquiryType(body)
  if (!errors.enquiryType && !ALLOWED_ENQUIRY_TYPES.includes(enquiryType)) {
    errors.enquiryType = `Unsupported enquiry type. Allowed values: ${ALLOWED_ENQUIRY_TYPES.join(', ')}.`
  }

  // Enquiry Source validation
  const rawSource = normalizeText(body.enquirySource ?? body.source)
  const enquirySource = rawSource || 'website_contact_form'
  if (rawSource && !ALLOWED_ENQUIRY_SOURCES.includes(rawSource)) {
    if (rawSource.length > 80 || !/^[A-Za-z0-9 _.-]{2,80}$/.test(rawSource)) {
      errors.enquirySource = 'Invalid enquiry source identifier.'
    }
  }

  // Customer Name (max 100 chars)
  const rawName = String(body.fullName ?? body.name ?? '')
  const fullName = normalizeText(rawName)
  if (/[\r\n]/.test(rawName) || hasControlChars(rawName) || DANGEROUS_HTML_RE.test(rawName)) {
    errors.fullName = 'Enter a valid customer name without special control characters.'
  } else if (fullName.length > 100) {
    errors.fullName = 'Customer name must not exceed 100 characters.'
  } else if (!fullName || fullName.length < 2 || !VALID_NAME_RE.test(fullName)) {
    errors.fullName = 'Enter a valid full name (minimum 2 characters).'
  }

  // Email (max 254 chars)
  const rawEmail = String(body.email ?? '')
  const email = rawEmail.trim()
  if (
    !email ||
    email.length > 254 ||
    hasControlChars(rawEmail) ||
    UNSAFE_EMAIL_HEADER_RE.test(rawEmail) ||
    email.includes('..') ||
    !STRICT_EMAIL_RE.test(email)
  ) {
    errors.email = 'Enter a valid email address.'
  }

  // Primary Phone (max 30 chars)
  const rawPhone = String(body.phone ?? body.mobile ?? '')
  const phoneCheck = normalizePhone(rawPhone)
  if (!phoneCheck.valid) {
    errors.phone = 'Enter a valid Indian or international contact number.'
  }

  // Alternate Phone (optional, max 30 chars)
  const rawAltPhone = String(body.alternatePhone ?? '').trim()
  let alternatePhoneNormalized = ''
  if (rawAltPhone) {
    const altCheck = normalizePhone(rawAltPhone)
    if (!altCheck.valid) {
      errors.alternatePhone = 'Enter a valid alternate contact number.'
    } else {
      alternatePhoneNormalized = altCheck.normalized
    }
  }

  // Optional textual fields with strict maximum length enforcement
  const rawCompany = String(body.companyName ?? '')
  const rawLocation = String(body.location ?? '')
  const rawProjectAddress = String(body.projectAddress ?? '')
  const rawService = String(body.selectedService ?? body.service ?? '')
  const rawCategory = String(body.productCategory ?? body.category ?? '')
  const rawSegment = String(body.selectedSegment ?? body.productSubcategory ?? body.subcategory ?? '')
  const rawProductName = String(body.productName ?? '')
  const rawManufacturer = String(body.manufacturer ?? '')
  const rawBrand = String(body.productBrand ?? body.brand ?? '')
  const rawModel = String(body.productModel ?? body.model ?? '')
  const rawTechSpecs = String(body.technicalSpecifications ?? '')
  const rawCapacity = String(body.capacityRating ?? body.kvaRating ?? body.rating ?? '')
  const rawQty = String(body.quantity ?? '')
  const rawProjectReq = String(body.projectRequirements ?? '')
  const rawMessage = String(body.message ?? '')

  const lengthRules = [
    ['companyName', rawCompany, 150],
    ['location', rawLocation, 250],
    ['projectAddress', rawProjectAddress, 250],
    ['selectedService', rawService, 200],
    ['productCategory', rawCategory, 120],
    ['selectedSegment', rawSegment, 140],
    ['productName', rawProductName, 200],
    ['manufacturer', rawManufacturer, 120],
    ['productBrand', rawBrand, 120],
    ['productModel', rawModel, 120],
    ['technicalSpecifications', rawTechSpecs, 1000],
    ['capacityRating', rawCapacity, 60],
    ['quantity', rawQty, 60],
    ['projectRequirements', rawProjectReq, 3000],
    ['message', rawMessage, 5000],
  ]

  for (const [field, val, maxLen] of lengthRules) {
    if (hasControlChars(val) || DANGEROUS_HTML_RE.test(val)) {
      errors[field] = 'HTML scripts or unsafe active content are not permitted.'
    } else if (val.trim().length > maxLen) {
      errors[field] = `Input must not exceed ${maxLen} characters.`
    }
  }

  const companyName = normalizeText(rawCompany)
  const location = normalizeText(rawLocation)
  const projectAddress = normalizeText(rawProjectAddress)
  const selectedService = normalizeText(rawService)
  const productCategory = normalizeText(rawCategory)
  const selectedSegment = normalizeText(rawSegment)
  const productName = normalizeText(rawProductName)
  const manufacturer = normalizeText(rawManufacturer)
  const productBrand = normalizeText(rawBrand)
  const productModel = normalizeText(rawModel)
  const technicalSpecifications = cleanMultiLine(rawTechSpecs)
  const capacityRating = normalizeText(rawCapacity)
  const quantity = normalizeText(rawQty)
  const projectRequirements = cleanMultiLine(rawProjectReq)
  const message = cleanMultiLine(rawMessage)

  // Header safety guard on subject-contributing fields
  for (const [field, rawVal] of [
    ['productCategory', rawCategory],
    ['productName', rawProductName],
    ['selectedService', rawService],
    ['capacityRating', rawCapacity],
  ]) {
    if (!errors[field] && /[\r\n]/.test(rawVal)) {
      errors[field] = 'Line breaks are not allowed in this field.'
    }
  }

  if (
    (enquiryType === 'contact_enquiry' ||
      enquiryType === 'product_enquiry' ||
      enquiryType === 'quotation_request') &&
    !productCategory
  ) {
    errors.productCategory = 'Select a product or service category.'
  }

  if (enquiryType === 'product_enquiry' && !productName && !message) {
    errors.productName = 'Specify the product name or requirement details.'
  }

  if (
    (enquiryType === 'service_enquiry' ||
      enquiryType === 'civil_enquiry' ||
      enquiryType === 'electrical_enquiry') &&
    !selectedService &&
    !productCategory &&
    !message
  ) {
    errors.selectedService = 'Specify the requested service or project details.'
  }

  const combinedText = message || projectRequirements
  if (!errors.message && (!combinedText || combinedText.length < 8)) {
    errors.message = 'Provide project or enquiry details (minimum 8 characters).'
  }

  if (!errors.capacityRating && capacityRating && !/^[A-Za-z0-9\s./-]{2,60}$/.test(capacityRating)) {
    errors.capacityRating = 'Invalid capacity or kVA rating format.'
  }

  if (!errors.quantity && quantity && !/^[A-Za-z0-9\s.,/-]{1,60}$/.test(quantity)) {
    errors.quantity = 'Invalid quantity format.'
  }

  const rawIdempotency = normalizeText(
    req.get('Idempotency-Key') || body.idempotencyKey || ''
  )
  if (rawIdempotency && !/^[A-Za-z0-9_-]{8,128}$/.test(rawIdempotency)) {
    errors.idempotencyKey = 'Invalid submission identifier format.'
  }

  if (Object.keys(errors).length > 0) {
    logRejectedValidation(400, enquiryType, enquirySource, 'rejected', Object.keys(errors))
    return res.status(400).json({
      success: false,
      message: 'Please check the submitted information.',
      errors,
    })
  }

  req.validatedEnquiry = {
    enquiryType,
    enquirySource,
    fullName,
    companyName,
    email,
    emailNormalized: email.toLowerCase(),
    phone: phoneCheck.display,
    phoneNormalized: phoneCheck.normalized,
    alternatePhone: alternatePhoneNormalized,
    location,
    projectAddress,
    selectedService,
    productCategory,
    selectedSegment,
    productName,
    manufacturer,
    productBrand,
    productModel,
    technicalSpecifications,
    capacityRating,
    quantity,
    projectRequirements,
    message: message || projectRequirements,
    idempotencyKey: rawIdempotency,
  }

  return next()
}
