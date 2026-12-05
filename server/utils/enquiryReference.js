import crypto from 'crypto'

const IST_DATE_FORMATTER = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  day: '2-digit',
  month: 'long',
  year: 'numeric',
})

const IST_TIME_FORMATTER = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
})

const IST_FULL_FORMATTER = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: 'short',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
})

/**
 * Generates an authoritative server-side enquiry reference and UTC/IST timestamps.
 * Never relies on client-supplied reference values or timestamps.
 *
 * Format: ADR-ENQ-YYYYMMDD-XXXXXX (e.g. ADR-ENQ-20261205-A7F29C)
 */
export function createEnquiryMetadata(now = new Date()) {
  const year = now.getUTCFullYear()
  const month = String(now.getUTCMonth() + 1).padStart(2, '0')
  const day = String(now.getUTCDate()).padStart(2, '0')
  const randomSuffix = crypto.randomBytes(3).toString('hex').toUpperCase()

  const submittedDateIst = IST_DATE_FORMATTER.format(now)
  const rawTimeIst = IST_TIME_FORMATTER.format(now)
    .replace(/\bam\b/i, 'AM')
    .replace(/\bpm\b/i, 'PM')
  const submittedTimeIst = `${rawTimeIst} IST`

  return {
    reference: `ADR-ENQ-${year}${month}${day}-${randomSuffix}`,
    submittedAtUtc: now.toISOString(),
    submittedDateUtc: `${year}-${month}-${day}`,
    submittedTimeUtc: now.toISOString().slice(11, 19) + ' UTC',
    submittedDateIst,
    submittedTimeIst,
    submittedAtIst: `${IST_FULL_FORMATTER.format(now)} IST`,
  }
}
