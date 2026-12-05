import { sendEnquiryNotification } from '../services/email.service.js'
import { createEnquiryMetadata } from '../utils/enquiryReference.js'
import { enquiryDeduplicator } from '../utils/deduplication.js'

/**
 * Logs minimal, privacy-preserving operational telemetry.
 * Never logs SMTP credentials, full emails, phone numbers, or customer messages.
 */
function logOperationalEvent({
  status,
  reference,
  enquiryType,
  enquirySource,
  validationOutcome,
  deliveryStatus,
}) {
  console.info(
    JSON.stringify({
      event: 'enquiry_api',
      httpStatus: status,
      reference: reference || null,
      enquiryType: enquiryType || 'unknown',
      enquirySource: enquirySource || 'unknown',
      validationOutcome,
      deliveryStatus: deliveryStatus || 'none',
      timestampUtc: new Date().toISOString(),
    })
  )
}

/**
 * Health check handler. Returns minimal status without exposing configuration or secrets.
 */
export function getHealth(req, res) {
  return res.status(200).json({
    success: true,
    status: 'ok',
  })
}

/**
 * Centralized enquiry controller (`POST /api/enquiries`).
 * Handles concurrent in-flight locking, 409 idempotency conflicts,
 * 60s–120s deduplication, metadata generation, and SMTP dispatch.
 */
export async function submitEnquiry(req, res, next) {
  const validated = req.validatedEnquiry
  const lockAttempt = enquiryDeduplicator.acquire(validated, validated.idempotencyKey)

  if (lockAttempt.status === 'in_flight') {
    logOperationalEvent({
      status: 409,
      reference: null,
      enquiryType: validated.enquiryType,
      enquirySource: validated.enquirySource,
      validationOutcome: 'in_flight_conflict',
      deliveryStatus: 'none',
    })
    return res.status(409).json({
      success: false,
      message: 'This enquiry is already being processed. Please wait a moment.',
    })
  }

  if (lockAttempt.status === 'conflict') {
    logOperationalEvent({
      status: 409,
      reference: null,
      enquiryType: validated.enquiryType,
      enquirySource: validated.enquirySource,
      validationOutcome: 'idempotency_conflict',
      deliveryStatus: 'none',
    })
    return res.status(409).json({
      success: false,
      message: 'Submission identifier cannot be reused for a different enquiry.',
    })
  }

  if (lockAttempt.status === 'cached') {
    const { entry } = lockAttempt
    logOperationalEvent({
      status: entry.httpStatus,
      reference: entry.body.reference,
      enquiryType: validated.enquiryType,
      enquirySource: validated.enquirySource,
      validationOutcome: 'deduplicated',
      deliveryStatus: entry.body.deliveryStatus,
    })
    return res.status(entry.httpStatus).json({
      ...entry.body,
      deduplicated: true,
    })
  }

  const { lockKey, payloadHash } = lockAttempt

  try {
    const metadata = createEnquiryMetadata()

    const structuredEnquiry = {
      ...metadata,
      enquiryType: validated.enquiryType,
      enquirySource: validated.enquirySource,
      fullName: validated.fullName,
      companyName: validated.companyName,
      email: validated.email,
      phone: validated.phone,
      phoneNormalized: validated.phoneNormalized,
      alternatePhone: validated.alternatePhone,
      location: validated.location,
      projectAddress: validated.projectAddress,
      selectedService: validated.selectedService,
      productCategory: validated.productCategory,
      selectedSegment: validated.selectedSegment,
      productName: validated.productName,
      manufacturer: validated.manufacturer,
      productBrand: validated.productBrand,
      productModel: validated.productModel,
      technicalSpecifications: validated.technicalSpecifications,
      capacityRating: validated.capacityRating,
      quantity: validated.quantity,
      projectRequirements: validated.projectRequirements,
      message: validated.message,
    }

    const dispatchResult = await sendEnquiryNotification(structuredEnquiry, {
      transporter: req.app.locals?.mailTransporter,
    })

    if (dispatchResult.success) {
      const responseBody = {
        success: true,
        reference: structuredEnquiry.reference,
        deliveryStatus: dispatchResult.deliveryStatus,
        message: dispatchResult.message,
      }

      enquiryDeduplicator.complete(lockKey, payloadHash, {
        httpStatus: dispatchResult.httpStatus,
        body: responseBody,
      })

      logOperationalEvent({
        status: dispatchResult.httpStatus,
        reference: structuredEnquiry.reference,
        enquiryType: structuredEnquiry.enquiryType,
        enquirySource: structuredEnquiry.enquirySource,
        validationOutcome: 'valid',
        deliveryStatus: dispatchResult.deliveryStatus,
      })

      return res.status(dispatchResult.httpStatus).json(responseBody)
    }

    enquiryDeduplicator.releaseInFlight(lockKey, payloadHash)

    logOperationalEvent({
      status: dispatchResult.httpStatus,
      reference: structuredEnquiry.reference,
      enquiryType: structuredEnquiry.enquiryType,
      enquirySource: structuredEnquiry.enquirySource,
      validationOutcome: 'valid',
      deliveryStatus: dispatchResult.deliveryStatus,
    })

    return res.status(dispatchResult.httpStatus).json({
      success: false,
      message: dispatchResult.message,
    })
  } catch (err) {
    enquiryDeduplicator.releaseInFlight(lockKey, payloadHash)
    logOperationalEvent({
      status: 500,
      reference: null,
      enquiryType: validated.enquiryType,
      enquirySource: validated.enquirySource,
      validationOutcome: 'error',
      deliveryStatus: 'failed',
    })
    return next(err)
  }
}
