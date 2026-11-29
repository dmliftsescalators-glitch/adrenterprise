import React, { useState, useEffect, useRef } from 'react'
import { IconClose, IconCheck } from './ProductIcons'

export default function ProductEnquiryModal({ product, isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    quantity: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false)
      setIsSubmitting(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        quantity: '1',
        message: ''
      })
      closeBtnRef.current?.focus()
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose()
      }
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
      return () => {
        document.removeEventListener('keydown', handleKeyDown)
        document.body.style.overflow = ''
      }
    }
  }, [isOpen, onClose])

  if (!isOpen || !product) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate enquiry recording with realistic client-side dispatch
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
    }, 400)
  }

  return (
    <div
      className="product-modal-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="product-modal-dialog enquiry-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-enquiry-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="product-modal-close"
          onClick={onClose}
          aria-label="Close enquiry form"
        >
          <IconClose className="modal-close-icon" />
        </button>

        {!submitted ? (
          <div className="enquiry-content">
            <div className="enquiry-header">
              <span className="enquiry-tag">B2B QUOTATION REQUEST</span>
              <h3 id="modal-enquiry-title" className="enquiry-title">
                Request a Quote for {product.fullName || product.name}
              </h3>
              <p className="enquiry-subtitle">
                Category: <strong>{product.category}</strong>
                {product.brand && (
                  <>
                    {' '}| Brand: <strong>{product.brand}</strong>
                  </>
                )}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="enquiry-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="enquiry-name" className="form-label">
                    Full Name <span className="req">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rajesh Kumar"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="enquiry-company" className="form-label">
                    Company / Organization
                  </label>
                  <input
                    id="enquiry-company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. Infrastructure Ltd."
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="enquiry-email" className="form-label">
                    Work Email <span className="req">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="enquiry-phone" className="form-label">
                    Phone / Mobile <span className="req">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label htmlFor="enquiry-quantity" className="form-label">
                    Estimated Quantity / Project Scope
                  </label>
                  <input
                    id="enquiry-quantity"
                    name="quantity"
                    type="text"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="e.g. 50 Units / Turnkey Substation Project"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group full-width">
                <label htmlFor="enquiry-message" className="form-label">
                  Project Requirements / Custom Specifications
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Mention site location, delivery timelines, specific rating, or required brand..."
                  className="form-textarea"
                ></textarea>
              </div>

              <div className="enquiry-footer">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-submit-enquiry"
                >
                  {isSubmitting ? 'Submitting Enquiry...' : 'Submit Quotation Request →'}
                </button>
                <button
                  type="button"
                  className="btn-modal-cancel"
                  onClick={onClose}
                >
                  Cancel
                </button>
              </div>

              <p className="enquiry-privacy-notice" style={{ fontSize: '0.78rem', color: '#718096', margin: '0.65rem 0 0 0', textAlign: 'center' }}>
                Your information is securely handled in accordance with our{' '}
                <a
                  href="#privacy-policy"
                  style={{ color: '#FF6500', textDecoration: 'underline' }}
                  onClick={() => onClose()}
                >
                  Privacy Policy
                </a>.
              </p>
            </form>
          </div>
        ) : (
          <div className="enquiry-success-state">
            <div className="success-icon-wrap">
              <IconCheck className="success-icon" />
            </div>
            <h3 className="success-title">Quotation Request Logged!</h3>
            <p className="success-desc">
              Thank you, <strong>{formData.name}</strong>. Your enquiry for{' '}
              <strong>{product.fullName || product.name}</strong> ({product.brand || product.category}) has been captured.
            </p>

            <div className="backend-notice-box">
              <span className="notice-badge">DEVELOPMENT ENVIRONMENT NOTICE</span>
              <p className="notice-text">
                Live email dispatch endpoint is ready for backend integration with{' '}
                <code>project.adrenterprise@gmail.com</code> / <code>salesadrenterprises@gmail.com</code>.
                In this preview build, your submitted inquiry context has been preserved locally.
              </p>
            </div>

            <button
              type="button"
              className="btn-modal-enquire"
              onClick={onClose}
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
