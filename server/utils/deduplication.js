import crypto from 'crypto'

const DEFAULT_TTL_MS = Number(process.env.ENQUIRY_DEDUPE_WINDOW_MS) || 120 * 1000
const MAX_ENTRIES = 500

/**
 * In-memory duplicate submission, in-flight locking, and idempotency store.
 *
 * Limitations:
 * - Does not persist across server restarts.
 * - Is not shared across multiple independent server instances or worker processes.
 */
export class InMemoryDeduplicator {
  constructor({ ttlMs = DEFAULT_TTL_MS, maxEntries = MAX_ENTRIES } = {}) {
    this.ttlMs = ttlMs
    this.maxEntries = maxEntries
    this.completed = new Map()
    this.inFlight = new Map()
  }

  computePayloadHash(enquiry) {
    const material = [
      enquiry.enquiryType,
      enquiry.emailNormalized,
      enquiry.phoneNormalized,
      enquiry.productCategory || '',
      enquiry.productName || '',
      enquiry.productBrand || '',
      enquiry.productModel || '',
      enquiry.capacityRating || '',
      enquiry.quantity || '',
      enquiry.selectedService || '',
      enquiry.location || '',
      enquiry.message.toLowerCase(),
    ].join('|')

    return crypto.createHash('sha256').update(material).digest('hex')
  }

  getLockKey(enquiry, explicitIdempotencyKey = '') {
    const cleanExplicit = String(explicitIdempotencyKey || '').trim()
    if (cleanExplicit) {
      return `idem:${crypto.createHash('sha256').update(cleanExplicit).digest('hex')}`
    }
    return `fp:${this.computePayloadHash(enquiry)}`
  }

  pruneExpired(now = Date.now()) {
    for (const [key, entry] of this.completed.entries()) {
      if (entry.expiresAt <= now) {
        this.completed.delete(key)
      }
    }
  }

  /**
   * Attempts to acquire processing for an enquiry:
   * - Returns { status: 'in_flight' } if an identical/same-key request is currently executing.
   * - Returns { status: 'conflict' } if the same Idempotency-Key is reused with a different payload.
   * - Returns { status: 'cached', response } if an identical completed submission exists within TTL.
   * - Returns { status: 'proceed', lockKey, payloadHash } when safe to process.
   */
  acquire(enquiry, explicitIdempotencyKey = '', now = Date.now()) {
    this.pruneExpired(now)
    const payloadHash = this.computePayloadHash(enquiry)
    const lockKey = this.getLockKey(enquiry, explicitIdempotencyKey)

    // 1. Reject concurrent in-flight submission with the same idempotencyKey or fingerprint
    if (this.inFlight.has(lockKey) || this.inFlight.has(`fp:${payloadHash}`)) {
      return { status: 'in_flight', lockKey, payloadHash }
    }

    // 2. Check completed idempotency record
    const existingByLock = this.completed.get(lockKey)
    if (existingByLock) {
      if (existingByLock.payloadHash !== payloadHash) {
        return { status: 'conflict', lockKey, payloadHash }
      }
      return { status: 'cached', lockKey, payloadHash, entry: existingByLock }
    }

    // 3. Also check completed fingerprint match when a different/new idempotency key repeats the exact submission
    const existingByFingerprint = this.completed.get(`fp:${payloadHash}`)
    if (existingByFingerprint) {
      return { status: 'cached', lockKey, payloadHash, entry: existingByFingerprint }
    }

    this.inFlight.set(lockKey, payloadHash)
    this.inFlight.set(`fp:${payloadHash}`, payloadHash)

    return { status: 'proceed', lockKey, payloadHash }
  }

  complete(lockKey, payloadHash, result, now = Date.now()) {
    this.releaseInFlight(lockKey, payloadHash)
    this.pruneExpired(now)

    const ttlMs = Number(process.env.ENQUIRY_DEDUPE_WINDOW_MS) || this.ttlMs
    const record = {
      payloadHash,
      httpStatus: result.httpStatus,
      body: result.body,
      expiresAt: now + ttlMs,
    }

    if (this.completed.size >= this.maxEntries) {
      const oldestKey = this.completed.keys().next().value
      if (oldestKey) this.completed.delete(oldestKey)
    }

    this.completed.set(lockKey, record)
    this.completed.set(`fp:${payloadHash}`, record)
  }

  releaseInFlight(lockKey, payloadHash) {
    if (lockKey) this.inFlight.delete(lockKey)
    if (payloadHash) this.inFlight.delete(`fp:${payloadHash}`)
  }

  clear() {
    this.completed.clear()
    this.inFlight.clear()
  }
}

export const enquiryDeduplicator = new InMemoryDeduplicator()
