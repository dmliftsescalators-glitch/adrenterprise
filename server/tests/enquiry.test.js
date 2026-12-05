import { describe, it, before, after, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import app from '../app.js'
import { enquiryDeduplicator } from '../utils/deduplication.js'
import { resetEnquiryRateLimits } from '../middleware/rateLimiter.js'
import { buildEnquiryEmail } from '../templates/enquiryEmail.js'
import { resetMailTransporterCache } from '../services/email.service.js'
import { normalizeSmtpPassword } from '../config/mail.config.js'

let server
let baseUrl

async function postEnquiry(body, { headers = {}, rawBody = null } = {}) {
  const res = await fetch(`${baseUrl}/api/enquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: rawBody !== null ? rawBody : JSON.stringify(body),
  })
  const json = await res.json().catch(() => null)
  return { status: res.status, json, headers: res.headers }
}

describe('ADR Enterprises Phase 2 — Centralized Enquiries API (/api/enquiries)', () => {
  before(async () => {
    process.env.NODE_ENV = 'development'
    process.env.EMAIL_TEST_MODE = 'true'
    await new Promise((resolve) => {
      server = app.listen(0, '127.0.0.1', () => {
        const addr = server.address()
        baseUrl = `http://127.0.0.1:${addr.port}`
        resolve()
      })
    })
  })

  beforeEach(() => {
    process.env.NODE_ENV = 'development'
    process.env.EMAIL_TEST_MODE = 'true'
    // Never load or transmit over real .env SMTP credentials during unit/API tests
    delete process.env.SMTP_HOST
    delete process.env.SMTP_PORT
    delete process.env.SMTP_SECURE
    delete process.env.SMTP_USER
    delete process.env.SMTP_PASS
    delete process.env.MAIL_FROM
    delete process.env.ENQUIRY_RECEIVER_EMAIL
    resetMailTransporterCache()
    app.locals.mailTransporter = undefined
    enquiryDeduplicator.clear()
    resetEnquiryRateLimits()
  })

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve))
    }
  })

  it('GET /api/health returns 200 ok without exposing secrets', async () => {
    const res = await fetch(`${baseUrl}/api/health`)
    const json = await res.json()
    assert.equal(res.status, 200)
    assert.deepEqual(json, { success: true, status: 'ok' })
    assert.equal(res.headers.get('x-powered-by'), null)
  })

  it('1. Valid general_enquiry succeeds in dev mode with unique ADR-ENQ reference', async () => {
    const { status, json } = await postEnquiry({
      enquiryType: 'general_enquiry',
      enquirySource: 'footer_slide_cta',
      fullName: 'Arjun Nair',
      email: 'arjun.nair@example.com',
      phone: '9876543210',
      message: 'General infrastructure partnership inquiry for upcoming south zone tenders.',
    })
    assert.equal(status, 200)
    assert.equal(json.success, true)
    assert.equal(json.deliveryStatus, 'not_sent')
    assert.match(json.reference, /^ADR-ENQ-\d{8}-[A-F0-9]{6}$/)
  })

  it('2. Valid contact_enquiry succeeds', async () => {
    const { status, json } = await postEnquiry({
      enquiryType: 'contact_enquiry',
      enquirySource: 'website_contact_form',
      fullName: 'Meera Deshmukh',
      companyName: 'Apex MEP Solutions',
      email: 'meera.d@example.com',
      phone: '+91 9845012345',
      productCategory: 'Electrical Contracting & Turnkey Projects',
      message: 'Require turnkey substation and HT cable laying estimate for factory block.',
    })
    assert.equal(status, 200)
    assert.equal(json.success, true)
    assert.match(json.reference, /^ADR-ENQ-\d{8}-[A-F0-9]{6}$/)
  })

  it('3. Valid product_enquiry succeeds and retains brand/category/model', async () => {
    const { status, json } = await postEnquiry({
      enquiryType: 'product_enquiry',
      enquirySource: 'product_catalogue_modal',
      fullName: 'Karthik Reddy',
      email: 'karthik.r@example.com',
      phone: '+91-9880112233',
      productCategory: 'Switchgear',
      productName: 'MCCB Molded Case Circuit Breaker',
      productBrand: 'L&T',
      productModel: 'DN2-250D',
      quantity: '25 Units',
      message: 'Please share commercial pricing and lead time for 25 units.',
    })
    assert.equal(status, 200)
    assert.equal(json.success, true)
    assert.equal(json.deliveryStatus, 'not_sent')
  })

  it('4. Valid DG Set enquiry retains kVA rating across API and email template', async () => {
    const { status, json } = await postEnquiry({
      enquiryType: 'product_enquiry',
      enquirySource: 'product_catalogue_modal',
      fullName: 'Suresh Iyer',
      companyName: 'Coastal Logistics Pvt Ltd',
      email: 'suresh.iyer@example.com',
      phone: '09845123456',
      productCategory: 'DG Sets',
      productName: 'Greaves Silent Diesel Generator',
      productBrand: 'Greaves Cotton',
      capacityRating: '100 kVA',
      quantity: '2 Units',
      location: 'Bengaluru',
      message: 'Need 100 kVA silent DG set acoustic enclosure specifications and delivery date.',
    })
    assert.equal(status, 200)
    assert.equal(json.success, true)

    const prepared = buildEnquiryEmail({
      reference: json.reference,
      enquiryType: 'product_enquiry',
      enquirySource: 'product_catalogue_modal',
      fullName: 'Suresh Iyer',
      companyName: 'Coastal Logistics Pvt Ltd',
      email: 'suresh.iyer@example.com',
      phone: '09845123456',
      phoneNormalized: '+919845123456',
      location: 'Bengaluru',
      productCategory: 'DG Sets',
      productName: 'Greaves Silent Diesel Generator',
      productBrand: 'Greaves Cotton',
      capacityRating: '100 kVA',
      quantity: '2 Units',
      message: 'Need 100 kVA silent DG set specifications.',
      submittedAtUtc: '2026-12-05T04:30:00.000Z',
      submittedAtIst: '05 Dec 2026, 10:00:00 am IST',
    })
    assert.ok(prepared.text.includes('100 kVA'))
    assert.ok(prepared.html.includes('100 kVA'))
    assert.ok(prepared.text.includes('IST'))
  })

  it('5. Valid quotation_request succeeds', async () => {
    const { status, json } = await postEnquiry({
      enquiryType: 'quotation_request',
      enquirySource: 'navbar_slide_for_quote',
      fullName: 'Vikram Sharma',
      email: 'vikram.s@example.com',
      phone: '+1 415 555 0199',
      productCategory: 'Lighting Products',
      message: 'Requesting formal B2B quotation for 120W LED street light luminaires.',
    })
    assert.equal(status, 200)
    assert.equal(json.success, true)
  })

  it('6. Rejects missing customer name with 400 and field error', async () => {
    const { status, json } = await postEnquiry({
      enquiryType: 'general_enquiry',
      fullName: '   ',
      email: 'valid@example.com',
      phone: '9876543210',
      message: 'Looking for electrical products.',
    })
    assert.equal(status, 400)
    assert.equal(json.success, false)
    assert.ok(json.errors.fullName)
  })

  it('7. Rejects invalid email address with 400', async () => {
    const { status, json } = await postEnquiry({
      enquiryType: 'general_enquiry',
      fullName: 'Priya Menon',
      email: 'not-an-email',
      phone: '9876543210',
      message: 'Requesting catalogue details.',
    })
    assert.equal(status, 400)
    assert.equal(json.success, false)
    assert.ok(json.errors.email)
  })

  it('8. Rejects invalid phone number with 400', async () => {
    const { status, json } = await postEnquiry({
      enquiryType: 'general_enquiry',
      fullName: 'Priya Menon',
      email: 'priya@example.com',
      phone: '12345abc',
      message: 'Requesting catalogue details.',
    })
    assert.equal(status, 400)
    assert.equal(json.success, false)
    assert.ok(json.errors.phone)
  })

  it('9. Rejects empty mandatory fields with 400', async () => {
    const { status, json } = await postEnquiry({
      enquiryType: 'contact_enquiry',
    })
    assert.equal(status, 400)
    assert.equal(json.success, false)
    assert.ok(json.errors.fullName)
    assert.ok(json.errors.email)
    assert.ok(json.errors.phone)
    assert.ok(json.errors.productCategory)
    assert.ok(json.errors.message)
  })

  it('10. Rejects unsupported enquiryType with 400', async () => {
    const { status, json } = await postEnquiry({
      enquiryType: 'marketing_blast',
      fullName: 'Rohan Das',
      email: 'rohan@example.com',
      phone: '9876543210',
      message: 'Attempted unsupported enquiry type.',
    })
    assert.equal(status, 400)
    assert.equal(json.success, false)
    assert.ok(json.errors.enquiryType)
  })

  it('11. Rejects oversized request body (>32kb) with 413', async () => {
    const hugeMessage = 'A'.repeat(40000)
    const { status, json } = await postEnquiry({
      enquiryType: 'general_enquiry',
      fullName: 'Oversized Test',
      email: 'oversized@example.com',
      phone: '9876543210',
      message: hugeMessage,
    })
    assert.equal(status, 413)
    assert.equal(json.success, false)
  })

  it('Enforces strict field max length limits (>100 name, >254 email, >30 phone)', async () => {
    const { status, json } = await postEnquiry({
      enquiryType: 'general_enquiry',
      fullName: 'A'.repeat(105),
      email: `${'a'.repeat(250)}@example.com`,
      phone: '+91 9876543210 123456789012345',
      message: 'Testing field maximum length checks.',
    })
    assert.equal(status, 400)
    assert.ok(json.errors.fullName)
    assert.ok(json.errors.email)
    assert.ok(json.errors.phone)
  })

  it('12. Rejects malicious HTML/XSS scripts and verifies HTML escaping in email template', async () => {
    const { status, json } = await postEnquiry({
      enquiryType: 'general_enquiry',
      fullName: 'Security Probe',
      email: 'probe@example.com',
      phone: '9876543210',
      message: '<script>alert("xss")</script> Please quote for 50 poles.',
    })
    assert.equal(status, 400)
    assert.equal(json.success, false)
    assert.ok(json.errors.message)

    // Verify HTML template escapes benign angle brackets cleanly
    const escapedEmail = buildEnquiryEmail({
      reference: 'ADR-ENQ-20261205-TEST01',
      enquiryType: 'general_enquiry',
      enquirySource: 'website_contact_form',
      fullName: 'A & B <Corp>',
      email: 'ab@example.com',
      phone: '9876543210',
      message: 'Need rating < 100 kVA & > 15 kVA',
      submittedAtUtc: '2026-12-05T04:30:00.000Z',
      submittedAtIst: '05 Dec 2026, 10:00:00 am IST',
    })
    assert.ok(!escapedEmail.html.includes('<Corp>'))
    assert.ok(escapedEmail.html.includes('&lt;Corp&gt;'))
    assert.ok(escapedEmail.html.includes('&lt; 100 kVA &amp; &gt; 15 kVA'))
  })

  it('13. Blocks email header injection and unsafe recipient/subject override fields', async () => {
    const headerInj = await postEnquiry({
      enquiryType: 'general_enquiry',
      fullName: 'Header Probe',
      email: 'probe@example.com\r\nBcc:evil@attacker.example',
      phone: '9876543210',
      message: 'Testing email header injection block.',
    })
    assert.equal(headerInj.status, 400)
    assert.ok(headerInj.json.errors.email)

    const overrideAttempt = await postEnquiry({
      enquiryType: 'general_enquiry',
      fullName: 'Override Probe',
      email: 'probe@example.com',
      phone: '9876543210',
      to: 'victim@example.com',
      subject: 'Hijacked Subject',
      message: 'Testing rejection of client recipient override.',
    })
    assert.equal(overrideAttempt.status, 400)
    assert.ok(overrideAttempt.json.errors.to)
    assert.ok(overrideAttempt.json.errors.subject)
  })

  it('Unsupported Content-Type returns 415', async () => {
    const res = await fetch(`${baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: 'plain text payload',
    })
    assert.equal(res.status, 415)
  })

  it('15. Returns HTTP 503 when SMTP unavailable in production mode (even if EMAIL_TEST_MODE=true)', async () => {
    process.env.NODE_ENV = 'production'
    process.env.EMAIL_TEST_MODE = 'true'
    const { status, json } = await postEnquiry({
      enquiryType: 'general_enquiry',
      fullName: 'Prod Unavail Test',
      email: 'prodtest@example.com',
      phone: '9876543210',
      message: 'Production SMTP unavailable guard check.',
    })
    assert.equal(status, 503)
    assert.equal(json.success, false)
    assert.equal(json.message, 'Unable to submit your enquiry at the moment. Please contact ADR Enterprises directly.')
  })

  it('Phase 3 SMTP: accepts and maps FROM, TO, REPLY-TO, subject, and returns accepted_by_mail_server', async () => {
    process.env.NODE_ENV = 'production'
    process.env.EMAIL_TEST_MODE = 'false'
    process.env.MAIL_FROM = 'noreply@adrenterprises.example'
    process.env.ENQUIRY_RECEIVER_EMAIL = 'project.adrenterprise@gmail.com'

    let capturedMail = null
    app.locals.mailTransporter = {
      async sendMail(mail) {
        capturedMail = mail
        return {
          messageId: '<mock-msg-001@adrenterprises.example>',
          accepted: ['project.adrenterprise@gmail.com'],
          rejected: [],
        }
      },
    }

    const { status, json } = await postEnquiry({
      enquiryType: 'product_enquiry',
      enquirySource: 'product_catalogue_modal',
      fullName: 'Kavitha Krishnan',
      companyName: 'GridBuild Infra',
      email: 'kavitha@gridbuild.example',
      phone: '+91 9845001122',
      productCategory: 'DG Sets',
      productName: 'Greaves Silent Diesel Generator',
      productBrand: 'Greaves Cotton',
      capacityRating: '250 kVA',
      quantity: '1 Unit',
      location: 'Chennai',
      message: 'Requesting turnkey supply & commissioning quote for 250 kVA DG Set.',
    })

    assert.equal(status, 200)
    assert.equal(json.success, true)
    assert.equal(json.deliveryStatus, 'accepted_by_mail_server')
    assert.equal(json.message, 'Your enquiry has been submitted successfully.')
    assert.match(json.reference, /^ADR-ENQ-\d{8}-[A-F0-9]{6}$/)

    assert.equal(capturedMail.from, 'noreply@adrenterprises.example')
    assert.equal(capturedMail.to, 'project.adrenterprise@gmail.com')
    assert.equal(capturedMail.replyTo, 'kavitha@gridbuild.example')
    assert.match(capturedMail.subject, /^New DG Set Enquiry \| 250 kVA \| ADR-ENQ-/)
    assert.ok(capturedMail.text.includes('250 kVA'))
    assert.ok(capturedMail.html.includes('Kavitha Krishnan'))
    assert.ok(capturedMail.html.includes('#08294D'))
    assert.ok(capturedMail.html.includes('#F47B20'))
    assert.ok(capturedMail.html.includes('#FCF5EC'))
    assert.ok(capturedMail.html.includes('Reply to Customer'))
    assert.ok(capturedMail.html.includes('mailto:kavitha%40gridbuild.example'))
    assert.ok(capturedMail.html.includes('tel:+919845001122'))
  })

  it('Phase 3 SMTP: returns controlled 503 on EAUTH or timeout without exposing raw details or caching failure', async () => {
    process.env.NODE_ENV = 'production'
    process.env.MAIL_FROM = 'noreply@adrenterprises.example'
    process.env.ENQUIRY_RECEIVER_EMAIL = 'project.adrenterprise@gmail.com'

    let attempts = 0
    app.locals.mailTransporter = {
      async sendMail() {
        attempts += 1
        if (attempts === 1) {
          const err = new Error('Invalid login: 535 Authentication failed')
          err.code = 'EAUTH'
          err.responseCode = 535
          throw err
        }
        return {
          messageId: '<mock-msg-002@adrenterprises.example>',
          accepted: ['project.adrenterprise@gmail.com'],
          rejected: [],
        }
      },
    }

    const payload = {
      enquiryType: 'contact_enquiry',
      fullName: 'Deepak Verma',
      email: 'deepak.v@example.com',
      phone: '9811223344',
      productCategory: 'Switchgear',
      message: 'Need ACB breaker pricing for industrial panel board.',
      idempotencyKey: 'retry-after-503-key-999',
    }

    const failed = await postEnquiry(payload)
    assert.equal(failed.status, 503)
    assert.equal(failed.json.success, false)
    assert.ok(!JSON.stringify(failed.json).includes('535'))

    // Verify manual retry after failure is NOT blocked by deduplication
    const retried = await postEnquiry(payload)
    assert.equal(retried.status, 200)
    assert.equal(retried.json.deliveryStatus, 'accepted_by_mail_server')
  })

  it('Phase 3 SMTP: returns controlled 503 if SMTP rejects recipient', async () => {
    process.env.NODE_ENV = 'production'
    process.env.MAIL_FROM = 'noreply@adrenterprises.example'
    process.env.ENQUIRY_RECEIVER_EMAIL = 'project.adrenterprise@gmail.com'

    app.locals.mailTransporter = {
      async sendMail() {
        return {
          messageId: '<mock-msg-003@adrenterprises.example>',
          accepted: [],
          rejected: ['project.adrenterprise@gmail.com'],
        }
      },
    }

    const { status, json } = await postEnquiry({
      enquiryType: 'quotation_request',
      fullName: 'Nitin Joshi',
      email: 'nitin@example.com',
      phone: '9822334455',
      productCategory: 'Poles',
      message: 'Quote for 12m octagonal galvanized poles.',
    })
    assert.equal(status, 503)
    assert.equal(json.success, false)
  })

  it('Phase 6 Security: blocks filled honeypot botField without revealing spam rules or sending email', async () => {
    let mailCalled = false
    app.locals.mailTransporter = {
      async sendMail() {
        mailCalled = true
        return { accepted: ['dmliftsescalators@gmail.com'], rejected: [] }
      },
    }
    const { status, json } = await postEnquiry({
      enquiryType: 'general_enquiry',
      fullName: 'Automated Spammer',
      email: 'spam@example.com',
      phone: '9876543210',
      botField: 'http://spam-link.example',
      message: 'Buy cheap electrical leads now!',
    })
    assert.equal(status, 400)
    assert.equal(json.success, false)
    assert.equal(mailCalled, false)
    assert.ok(!JSON.stringify(json).toLowerCase().includes('botfield'))
  })

  it('Phase 6 Security: blocks concurrent in-flight duplicates (409) & idempotency payload conflicts (409)', async () => {
    process.env.NODE_ENV = 'production'
    process.env.MAIL_FROM = 'noreply@adrenterprises.example'
    process.env.ENQUIRY_RECEIVER_EMAIL = 'project.adrenterprise@gmail.com'

    let sendCalls = 0
    let releaseFirst
    const firstGate = new Promise((r) => {
      releaseFirst = r
    })

    app.locals.mailTransporter = {
      async sendMail() {
        sendCalls += 1
        await firstGate
        return {
          messageId: '<mock-concurrent@adrenterprises.example>',
          accepted: ['project.adrenterprise@gmail.com'],
          rejected: [],
        }
      },
    }

    const sharedKey = 'idem-concurrent-lock-999'
    const basePayload = {
      enquiryType: 'general_enquiry',
      fullName: 'Concurrent User',
      email: 'concurrent@example.com',
      phone: '9876543210',
      message: 'Testing simultaneous double-click and idempotency lock.',
      idempotencyKey: sharedKey,
    }

    const p1 = postEnquiry(basePayload)
    // Yield briefly so p1 acquires in-flight lock before entering slow sendMail
    await new Promise((r) => setTimeout(r, 25))
    const p2 = await postEnquiry(basePayload)
    assert.equal(p2.status, 409)
    assert.equal(p2.json.success, false)

    releaseFirst()
    const r1 = await p1
    assert.equal(r1.status, 200)
    assert.equal(r1.json.deliveryStatus, 'accepted_by_mail_server')
    assert.equal(sendCalls, 1)

    // Identical retry after completion returns cached result without calling sendMail again
    const r3 = await postEnquiry(basePayload)
    assert.equal(r3.status, 200)
    assert.equal(r3.json.reference, r1.json.reference)
    assert.equal(r3.json.deduplicated, true)
    assert.equal(sendCalls, 1)

    // Reusing same idempotencyKey with modified payload returns 409 Conflict
    const conflictRes = await postEnquiry({
      ...basePayload,
      message: 'Completely altered second enquiry trying to reuse old key.',
    })
    assert.equal(conflictRes.status, 409)
    assert.equal(conflictRes.json.success, false)
    assert.equal(sendCalls, 1)
  })

  it('Phase 6 Security: rejects unauthorized cross-origin Origin (403) and blocks /.env, /.git, /server access (404)', async () => {
    process.env.NODE_ENV = 'production'

    const corsBlock = await postEnquiry(
      {
        enquiryType: 'general_enquiry',
        fullName: 'Origin Probe',
        email: 'origin@example.com',
        phone: '9876543210',
        message: 'Unauthorized cross origin test.',
      },
      { headers: { Origin: 'https://evil-attacker.example' } }
    )
    assert.equal(corsBlock.status, 403)
    assert.equal(corsBlock.json.success, false)

    for (const secretPath of ['/.env', '/.env.local', '/.git/config', '/server/index.js', '/package.json']) {
      const res = await fetch(`${baseUrl}${secretPath}`)
      assert.equal(res.status, 404, `Expected 404 for ${secretPath}`)
      const txt = await res.text()
      assert.ok(!txt.includes('SMTP_PASS') && !txt.includes('adr-enterprises'))
    }
  })

  it('Phase 5 Email Template: verifies dynamic subjects, conditional sections, and branding across enquiry types', () => {
    const baseMeta = {
      reference: 'ADR-ENQ-20261205-P5TEST',
      submittedDateIst: '05 December 2026',
      submittedTimeIst: '11:15 AM IST',
      submittedAtUtc: '2026-12-05T05:45:00.000Z',
    }

    const general = buildEnquiryEmail({
      ...baseMeta,
      enquiryType: 'general_enquiry',
      enquirySource: 'footer_slide_cta',
      fullName: 'Asha Menon',
      email: 'asha@example.com',
      phone: '+919845000001',
      message: 'General partnership query.',
    })
    assert.equal(general.subject, 'New Website Enquiry | ADR Enterprises | ADR-ENQ-20261205-P5TEST')
    assert.ok(!general.html.includes('Product Requirements'))
    assert.ok(!general.html.includes('Service &amp; Project Requirements'))

    const civil = buildEnquiryEmail({
      ...baseMeta,
      enquiryType: 'civil_enquiry',
      enquirySource: 'website_contact_form',
      fullName: 'Ramesh Patil',
      email: 'ramesh@example.com',
      phone: '+919845000002',
      selectedService: 'Layout Development',
      message: '10-acre plotted layout civil works.',
    })
    assert.equal(civil.subject, 'New Civil Construction Enquiry | Layout Development | ADR-ENQ-20261205-P5TEST')
    assert.ok(civil.html.includes('Service &amp; Project Requirements'))
    assert.ok(!civil.html.includes('Product Requirements'))

    const elec = buildEnquiryEmail({
      ...baseMeta,
      enquiryType: 'electrical_enquiry',
      enquirySource: 'website_contact_form',
      fullName: 'Ganesh Shetty',
      email: 'ganesh@example.com',
      phone: '+919845000003',
      selectedService: 'Transformer Installation',
      message: '500 kVA substation installation.',
    })
    assert.equal(elec.subject, 'New Electrical Enquiry | Transformer Installation | ADR-ENQ-20261205-P5TEST')
    assert.ok(elec.html.includes('Electrical Infrastructure Services'))

    const quote = buildEnquiryEmail({
      ...baseMeta,
      enquiryType: 'quotation_request',
      enquirySource: 'navbar_slide_for_quote',
      fullName: 'Tarun Sinha',
      email: 'tarun@example.com',
      phone: '+919845000004',
      productCategory: 'Lighting Products',
      quantity: '50 Sets',
      message: 'Quotation for LED street lights.',
    })
    assert.equal(quote.subject, 'New Quotation Request | ADR Enterprises | ADR-ENQ-20261205-P5TEST')
    assert.ok(quote.html.includes('Product Requirements'))
    assert.ok(quote.text.includes('Submitted On:   05 December 2026'))
    assert.ok(quote.text.includes('Submitted Time: 11:15 AM IST'))
  })

  it('Deduplicates identical immediate retry cleanly with same reference', async () => {
    const payload = {
      enquiryType: 'general_enquiry',
      fullName: 'Retry Customer',
      email: 'retry@example.com',
      phone: '9876543211',
      message: 'Testing identical retry deduplication within short window.',
      idempotencyKey: 'retry-idem-key-123456',
    }
    const first = await postEnquiry(payload)
    const second = await postEnquiry(payload)
    assert.equal(first.status, 200)
    assert.equal(second.status, 200)
    assert.equal(second.json.reference, first.json.reference)
    assert.equal(second.json.deduplicated, true)
  })

  it('14. Enforces rate limiting (HTTP 429) with Retry-After after 5 enquiry attempts', async () => {
    let rateRes = null
    for (let i = 0; i < 10; i++) {
      const res = await postEnquiry({
        enquiryType: 'general_enquiry',
        fullName: `Rate Test ${String.fromCharCode(65 + i)}`,
        email: `rate${i}@example.com`,
        phone: `98765432${String(i).padStart(2, '0')}`,
        message: `Rate limit verification message number ${i}.`,
      })
      if (res.status === 429) {
        rateRes = res
        break
      }
    }
    assert.ok(rateRes, 'Expected HTTP 429 Too Many Requests when exceeding 5 enquiries / 15m')
    assert.equal(rateRes.json.success, false)
    assert.ok(rateRes.headers.get('retry-after'), 'Expected Retry-After header on 429 response')
  })

  it('Normalizes 16-char Gmail App Password whitespace without altering non-Gmail passwords', () => {
    assert.equal(
      normalizeSmtpPassword(' abcd efgh ijkl mnop ', 'smtp.gmail.com'),
      'abcdefghijklmnop'
    )
    assert.equal(
      normalizeSmtpPassword('  keep internal spaces  ', 'smtp.hostinger.com'),
      'keep internal spaces'
    )
    assert.equal(
      normalizeSmtpPassword('abcd efgh ijkl mnop', 'mail.custom-smtp.example'),
      'abcd efgh ijkl mnop'
    )
  })

  it('Distinguishes enquiries differing by companyName, projectAddress, or technicalSpecifications', async () => {
    const base = {
      enquiryType: 'product_enquiry',
      enquirySource: 'product_catalogue_modal',
      fullName: 'Vikram Patel',
      companyName: 'Alpha Power Infra',
      email: 'vikram@example.com',
      phone: '9845000011',
      productCategory: 'Electrical Panels',
      productName: 'HT & LT Electrical Panels',
      technicalSpecifications: '11kV VCB 630A',
      message: 'Please send quotation and delivery lead time.',
    }
    const res1 = await postEnquiry(base)
    const res2 = await postEnquiry({
      ...base,
      technicalSpecifications: '33kV VCB 1250A',
    })
    const res3 = await postEnquiry({
      ...base,
      companyName: 'Beta Builders Pvt Ltd',
      projectAddress: 'Whitefield, Bengaluru',
    })
    assert.equal(res1.status, 200)
    assert.equal(res2.status, 200)
    assert.equal(res3.status, 200)
    assert.notEqual(res1.json.reference, res2.json.reference)
    assert.notEqual(res1.json.reference, res3.json.reference)
    assert.equal(res2.json.deduplicated, undefined)
    assert.equal(res3.json.deduplicated, undefined)
  })
})
