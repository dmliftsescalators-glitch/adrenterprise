import React, { useEffect, useRef, useState } from 'react'
import SlideCommit from '../common/SlideCommit/SlideCommit'
import contactHeroImg from '../../assets/images/service-street-lighting.jpg'
import {
  generateIdempotencyKey,
  resolveEnquiryType,
  submitEnquiry,
  validateEnquiryForm,
} from '../../services/enquiryService'
import './ContactSection.css'

const CATEGORY_OPTIONS = [
  'Lighting Products',
  'Wires & Cables',
  'DG Sets',
  'Electrical Enclosures',
  'Electrical Installation & Support',
  'Industrial FRP & SMC Products',
  'Electrical Accessories & Components',
  'Poles',
  'Switchgear',
  'Electrical Panels',
  'Electrical Contracting & Turnkey Projects',
  'Other Enquiry'
]

const EMPTY_FORM_DATA = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  productCategory: '',
  message: '',
  botField: '' // Honeypot anti-spam
}

const DEFAULT_ENQUIRY_CONTEXT = {
  enquiryType: 'contact_enquiry',
  enquirySource: 'website_contact_form',
  productCategory: '',
  productName: '',
  productBrand: '',
  productModel: '',
  capacityRating: '',
  selectedService: '',
  projectRequirements: ''
}

export default function ContactSection({ id = 'contact' }) {
  const [formData, setFormData] = useState(EMPTY_FORM_DATA)
  const [enquiryContext, setEnquiryContext] = useState(DEFAULT_ENQUIRY_CONTEXT)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [confirmedReceipt, setConfirmedReceipt] = useState(null)
  const [submitError, setSubmitError] = useState('')
  const [showDirectFallback, setShowDirectFallback] = useState(false)

  const serviceDivisionRef = useRef('electrical')
  const idempotencyKeyRef = useRef(generateIdempotencyKey())

  useEffect(() => {
    const handleServiceContext = (e) => {
      if (e?.detail?.division === 'civil' || e?.detail?.division === 'electrical') {
        serviceDivisionRef.current = e.detail.division
      }
    }

    const handlePrepareEnquiry = (e) => {
      const detail = e?.detail || {}
      const requestedCat = String(detail.productCategory || '').trim()
      const matchedCat = requestedCat
        ? CATEGORY_OPTIONS.includes(requestedCat)
          ? requestedCat
          : 'Other Enquiry'
        : ''

      setConfirmedReceipt(null)
      setSubmitError('')
      setShowDirectFallback(false)
      setErrors({})
      idempotencyKeyRef.current = generateIdempotencyKey()

      setEnquiryContext({
        enquiryType: detail.enquiryType || 'contact_enquiry',
        enquirySource: detail.enquirySource || 'website_contact_form',
        productCategory: matchedCat,
        productName: String(detail.productName || '').trim(),
        productBrand: String(detail.productBrand || '').trim(),
        productModel: String(detail.productModel || '').trim(),
        capacityRating: String(detail.capacityRating || '').trim(),
        selectedService: String(detail.selectedService || '').trim(),
        projectRequirements: String(detail.projectRequirements || '').trim()
      })

      setFormData((prev) => ({
        ...prev,
        productCategory: matchedCat || prev.productCategory,
        message: detail.message ? String(detail.message) : prev.message
      }))
    }

    window.addEventListener('adr-service-context', handleServiceContext)
    window.addEventListener('adr-prepare-enquiry', handlePrepareEnquiry)
    return () => {
      window.removeEventListener('adr-service-context', handleServiceContext)
      window.removeEventListener('adr-prepare-enquiry', handlePrepareEnquiry)
    }
  }, [])

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[ADR Website Enquiry] ${formData.productCategory || 'General Enquiry'} - ${formData.fullName.trim()}`
    )
    const body = encodeURIComponent(
      [
        `Name: ${formData.fullName.trim()}`,
        formData.companyName.trim() ? `Company: ${formData.companyName.trim()}` : null,
        `Email: ${formData.email.trim()}`,
        `Phone: ${formData.phone.trim()}`,
        `Category: ${formData.productCategory}`,
        '',
        'Requirement:',
        formData.message.trim(),
      ]
        .filter(Boolean)
        .join('\n')
    )
    return `mailto:project.adrenterprise@gmail.com?cc=salesadrenterprises@gmail.com&subject=${subject}&body=${body}`
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Generate a fresh idempotency key when customer alters enquiry contents
    idempotencyKeyRef.current = generateIdempotencyKey()

    // Clear previous product metadata if user switches away to another category
    if (name === 'productCategory' && enquiryContext.productName && value !== enquiryContext.productCategory) {
      setEnquiryContext((prev) => ({
        ...prev,
        enquiryType: 'contact_enquiry',
        productCategory: '',
        productName: '',
        productBrand: '',
        productModel: '',
        capacityRating: '',
        projectRequirements: ''
      }))
    }

    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated[name]
        return updated
      })
    }
  }

  const handleSlideConfirm = async () => {
    if (isSubmitting) {
      throw new Error('Submission already in progress')
    }

    setSubmitError('')
    setShowDirectFallback(false)

    // Anti-spam honeypot detection
    if (formData.botField) {
      throw new Error('Bot submission blocked')
    }

    const validationErrors = validateEnquiryForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      const firstField = Object.keys(validationErrors)[0]
      const inputEl = document.getElementById(`contact-${firstField}`)
      if (inputEl) inputEl.focus()
      throw new Error('Please fill required fields')
    }

    const resolvedType = resolveEnquiryType({
      explicitType: enquiryContext.enquiryType,
      productCategory: formData.productCategory,
      productName: enquiryContext.productName,
      capacityRating: enquiryContext.capacityRating,
      serviceDivision: serviceDivisionRef.current,
      message: formData.message
    })

    const payload = {
      enquiryType: resolvedType,
      enquirySource: enquiryContext.enquirySource || 'website_contact_form',
      fullName: formData.fullName.trim().slice(0, 100),
      ...(formData.companyName.trim() ? { companyName: formData.companyName.trim().slice(0, 150) } : {}),
      email: formData.email.trim().slice(0, 254),
      phone: formData.phone.trim().slice(0, 30),
      productCategory: formData.productCategory.trim().slice(0, 120),
      ...(enquiryContext.productName ? { productName: enquiryContext.productName.slice(0, 200) } : {}),
      ...(enquiryContext.productBrand ? { productBrand: enquiryContext.productBrand.slice(0, 120) } : {}),
      ...(enquiryContext.productModel ? { productModel: enquiryContext.productModel.slice(0, 120) } : {}),
      ...(enquiryContext.capacityRating ? { capacityRating: enquiryContext.capacityRating.slice(0, 60) } : {}),
      ...(enquiryContext.selectedService ? { selectedService: enquiryContext.selectedService.slice(0, 200) } : {}),
      ...(enquiryContext.projectRequirements ? { projectRequirements: enquiryContext.projectRequirements.slice(0, 3000) } : {}),
      message: formData.message.trim().slice(0, 5000),
      botField: formData.botField
    }

    setIsSubmitting(true)
    try {
      const result = await submitEnquiry(payload, {
        idempotencyKey: idempotencyKeyRef.current
      })

      if (result.ok) {
        setConfirmedReceipt({
          reference: result.reference,
          fullName: payload.fullName,
          productCategory: payload.productCategory
        })
        setFormData(EMPTY_FORM_DATA)
        setEnquiryContext(DEFAULT_ENQUIRY_CONTEXT)
        setErrors({})
        setSubmitError('')
        setShowDirectFallback(false)
        idempotencyKeyRef.current = generateIdempotencyKey()
        return
      }

      if (result.errors) {
        const mappedErrors = {}
        for (const [k, msg] of Object.entries(result.errors)) {
          mappedErrors[k] = msg
        }
        setErrors(mappedErrors)
        const firstField = Object.keys(mappedErrors)[0]
        const inputEl = document.getElementById(`contact-${firstField}`)
        if (inputEl) inputEl.focus()
      }

      setShowDirectFallback(true)
      setSubmitError(result.message)
      throw new Error(result.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await handleSlideConfirm()
    } catch {
      // Errors rendered cleanly inline inside the form
    }
  }

  const handleReset = () => {
    setFormData(EMPTY_FORM_DATA)
    setEnquiryContext(DEFAULT_ENQUIRY_CONTEXT)
    setErrors({})
    setConfirmedReceipt(null)
    setSubmitError('')
    setShowDirectFallback(false)
    idempotencyKeyRef.current = generateIdempotencyKey()
  }

  return (
    <section className="contact-section" id={id}>
      <div className="contact-container">
        {/* =========================================================================
            SECTION HEADER
            ========================================================================= */}
        <div className="contact-header">
          <h2 className="contact-title">Let's Power Your Next Project.</h2>
          <p className="contact-subtitle">
            Partner with <strong className="brand-accent">ADR ENTERPRISES</strong> for reliable, efficient and future-ready electrical solutions.
          </p>
        </div>

        {/* =========================================================================
            TWO-COLUMN MAIN GRID (Image Left, Form Card Right)
            ========================================================================= */}
        <div className="contact-main-grid">
          {/* Left Column: Industrial Photography */}
          <div className="contact-image-wrap">
            <img
              src={contactHeroImg}
              alt="ADR Enterprises Modern Electrical Infrastructure and Street Lighting"
              className="contact-image"
              loading="lazy"
            />
          </div>

          {/* Right Column: Contact Enquiry Form Card */}
          <div className="contact-form-card">
            {confirmedReceipt ? (
              <div className="contact-success-state" role="alert" aria-live="polite">
                <div className="success-icon-wrap" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h3 className="success-title">Thank you for your enquiry!</h3>
                <p className="success-desc">
                  Thank you, <strong>{confirmedReceipt.fullName}</strong>. Your enquiry for{' '}
                  <span className="text-orange">{confirmedReceipt.productCategory}</span> has been submitted successfully. Our team will contact you shortly.
                </p>
                <div className="success-meta-box">
                  {confirmedReceipt.reference && (
                    <p className="meta-text">
                      Enquiry Reference: <strong>{confirmedReceipt.reference}</strong>
                    </p>
                  )}
                  <p className="meta-text">
                    Our technical and estimating team will review your enquiry and contact you within <strong>24 business hours</strong>.
                  </p>
                  <p className="meta-contact-hint">
                    Need immediate assistance? Call us directly at{' '}
                    <a href="tel:+916361105490" className="meta-link">+91 6361105490</a>.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-success-reset"
                  onClick={handleReset}
                >
                  Send Another Enquiry &rarr;
                </button>
              </div>
            ) : (
              <>
                <h3 className="form-card-title">Send Us an Enquiry</h3>

                {submitError && (
                  <div className="form-alert-error" role="alert">
                    <p style={{ margin: 0 }}>{submitError}</p>
                    {showDirectFallback && (
                      <div style={{ marginTop: '0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', fontWeight: 600 }}>
                        <a href={buildMailtoHref()} style={{ color: '#9B2C2C', textDecoration: 'underline' }}>
                          Send via Email Client &rarr;
                        </a>
                        <a href="tel:+916361105490" style={{ color: '#9B2C2C', textDecoration: 'underline' }}>
                          Call +91 6361105490
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  {/* Anti-Spam Honeypot Field (Hidden from humans) */}
                  <div className="form-honeypot" aria-hidden="true">
                    <label htmlFor="botField">Leave this field blank</label>
                    <input
                      type="text"
                      name="botField"
                      id="botField"
                      value={formData.botField}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="new-password"
                    />
                  </div>

                  {/* Row 1: Full Name & Company Name */}
                  <div className="form-row form-row-two">
                    <div className="form-group">
                      <label htmlFor="contact-fullName" className="form-label">
                        Full Name <span className="req-asterisk">*</span>
                      </label>
                      <input
                        type="text"
                        id="contact-fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className={`form-input ${errors.fullName ? 'is-invalid' : ''}`}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      />
                      {errors.fullName && (
                        <span className="form-error-msg" id="error-fullName">
                          {errors.fullName}
                        </span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-companyName" className="form-label">
                        Company Name <span className="opt-tag">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        id="contact-companyName"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Enter your company name"
                        className="form-input"
                      />
                    </div>
                  </div>

                  {/* Row 2: Email Address & Phone Number */}
                  <div className="form-row form-row-two">
                    <div className="form-group">
                      <label htmlFor="contact-email" className="form-label">
                        Email Address <span className="req-asterisk">*</span>
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        className={`form-input ${errors.email ? 'is-invalid' : ''}`}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                      />
                      {errors.email && (
                        <span className="form-error-msg" id="error-email">
                          {errors.email}
                        </span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-phone" className="form-label">
                        Phone Number <span className="req-asterisk">*</span>
                      </label>
                      <input
                        type="tel"
                        id="contact-phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        className={`form-input ${errors.phone ? 'is-invalid' : ''}`}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                      />
                      {errors.phone && (
                        <span className="form-error-msg" id="error-phone">
                          {errors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Product / Service Required Dropdown */}
                  <div className="form-group">
                    <label htmlFor="contact-productCategory" className="form-label">
                      Product / Service Required <span className="req-asterisk">*</span>
                    </label>
                    <div className="select-wrapper">
                      <select
                        id="contact-productCategory"
                        name="productCategory"
                        value={formData.productCategory}
                        onChange={handleChange}
                        className={`form-select ${errors.productCategory ? 'is-invalid' : ''}`}
                        aria-invalid={Boolean(errors.productCategory)}
                        aria-describedby={errors.productCategory ? 'error-productCategory' : undefined}
                      >
                        <option value="">Select a product / service</option>
                        {CATEGORY_OPTIONS.map((cat, idx) => (
                          <option key={idx} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      <span className="select-arrow" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </span>
                    </div>
                    {errors.productCategory && (
                      <span className="form-error-msg" id="error-productCategory">
                        {errors.productCategory}
                      </span>
                    )}
                  </div>

                  {/* Row 4: Message / Project Requirement */}
                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">
                      Message / Project Requirement <span className="req-asterisk">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your requirement, project details or any specific inquiry..."
                      className={`form-textarea ${errors.message ? 'is-invalid' : ''}`}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                    ></textarea>
                    {errors.message && (
                      <span className="form-error-msg" id="error-message">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Slide to Commit Action Button */}
                  <div className="contact-slide-wrap">
                    <SlideCommit
                      label="Slide to Send Enquiry"
                      pendingLabel="Submitting..."
                      doneLabel="Enquiry Sent!"
                      errorLabel={submitError ? 'Delivery Unavailable' : 'Check Form Fields'}
                      disabled={isSubmitting}
                      onConfirm={handleSlideConfirm}
                      trackColor="#062B59"
                      handleColor="#FF6500"
                      successColor="#16A34A"
                      dangerColor="#E53E3E"
                      width={420}
                      height={54}
                      radius={27}
                      speed={55}
                      className="contact-slide-btn"
                    />
                  </div>
                </form>
              </>
            )}
          </div>
        </div>

        {/* =========================================================================
            THREE HORIZONTALLY ALIGNED INFORMATION CARDS
            ========================================================================= */}
        <div className="contact-cards-row">
          {/* Card 1: Visit Us (Head & Branch Offices) */}
          <div className="contact-info-card office-card">
            <div className="info-icon-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div className="info-card-divider" aria-hidden="true"></div>
            <div className="info-text-group">
              <h4 className="info-card-label">Visit Us &mdash;</h4>
              <div className="contact-office-entry">
                <span className="contact-office-tag">Head Office:</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=ADR+Enterprises+Parvathipuram+Nagercoil+Kanniyakumari+Tamil+Nadu+629003"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-address-link"
                  title="Open Head Office in Google Maps"
                >
                  4/94 D, 1st Floor, Parvathipuram, Nagercoil, TN &ndash; 629003
                </a>
              </div>
              <div className="contact-office-entry">
                <span className="contact-office-tag">Branch Office:</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=No.+40,+4th+Cross,+1st+Main+Rd,+Anjanappa+Layout,+K+Narayanapura,+Kothanur,+Bengaluru+-+560077"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-address-link"
                  title="Open Branch Office in Google Maps"
                >
                  NO.40, 4th Cross, 1st Main Rd, Anjanappa Layout, K Narayanapura, Kothanur, Bengaluru &ndash; 560077
                </a>
              </div>
            </div>
          </div>

          {/* Card 2: Call Us */}
          <a href="tel:+916361105490" className="contact-info-card interactive-card" title="Call ADR Enterprises">
            <div className="info-icon-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <div className="info-card-divider" aria-hidden="true"></div>
            <div className="info-text-group">
              <h4 className="info-card-label">Call Us &mdash;</h4>
              <p className="info-card-value phone-value">+91 6361105490</p>
              <span className="contact-sub-hint">Mon &ndash; Sat: 9:00 AM &ndash; 7:00 PM</span>
            </div>
          </a>

          {/* Card 3: Email Us */}
          <div className="contact-info-card email-card">
            <div className="info-icon-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <div className="info-card-divider" aria-hidden="true"></div>
            <div className="info-text-group">
              <h4 className="info-card-label">Email Us &mdash;</h4>
              <a href="mailto:project.adrenterprise@gmail.com" className="email-link">
                project.adrenterprise@gmail.com
              </a>
              <a href="mailto:salesadrenterprises@gmail.com" className="email-link">
                salesadrenterprises@gmail.com
              </a>
              <span className="contact-gstin-hint">GSTIN: 33CHMPR3201H1ZI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
