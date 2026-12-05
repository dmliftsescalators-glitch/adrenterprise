import React, { useState, useEffect, useRef } from 'react'
import { IconClose, IconArrowRight } from './ProductIcons'
import { dgSetSpecifications } from '../../data/productsData'

export default function ProductDetailsModal({ product, isOpen, onClose, onEnquire }) {
  const closeBtnRef = useRef(null)
  const [selectedRating, setSelectedRating] = useState('')

  useEffect(() => {
    if (product?.ratings?.length) {
      setSelectedRating(product.selectedRating || product.defaultRating || product.ratings[0])
    } else {
      setSelectedRating('')
    }
  }, [product])

  useEffect(() => {
    if (isOpen) {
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

  // Resolve dynamic specifications: if rating is selected and has specs in dgSetSpecifications, use them
  const activeSpecifications =
    (selectedRating && dgSetSpecifications?.[selectedRating]) ||
    product.specifications ||
    []

  // Concise 1-sentence product summary
  const rawSummary = product.typicalApplication || product.description || ''
  const simpleSummary = rawSummary
    ? rawSummary.split('. ')[0].replace(/\.$/, '') + '.'
    : ''

  return (
    <div
      className="product-modal-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="product-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-product-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          className="product-modal-close"
          onClick={onClose}
          aria-label="Close product details"
        >
          <IconClose className="modal-close-icon" />
        </button>

        <div className="product-modal-grid">
          {/* Left: Product Image Box */}
          <div className="product-modal-image-col">
            <div className="product-modal-image-wrap">
              <img
                src={product.image}
                alt={product.fullName || product.name}
                className="product-modal-img"
              />
            </div>
            {product.divisionName && (
              <span className="product-modal-division-chip">{product.divisionName}</span>
            )}
          </div>

          {/* Right: Product Details Information */}
          <div className="product-modal-info-col">
            <div className="product-modal-category-tag">
              {product.category} {product.divisionName ? `• ${product.divisionName}` : ''}
            </div>

            <h3 id="modal-product-title" className="product-modal-title">
              {product.fullName || product.name}
              {selectedRating && (
                <span className="modal-title-rating-badge">{selectedRating}</span>
              )}
            </h3>

            {/* Confirmed Brands */}
            {(product.availableBrands || product.brand) && (
              <div className="product-modal-brand-badge">
                <span className="brand-label">Confirmed Brands:</span>
                <span className="brand-value">
                  {product.availableBrands ? product.availableBrands.join(' / ') : product.brand}
                </span>
              </div>
            )}

            {/* Selectable Generator Capacity Options (When product has ratings) */}
            {product.ratings && product.ratings.length > 0 && (
              <div className="product-modal-ratings-section">
                <span className="modal-ratings-label">Select Generator Capacity (kVA):</span>
                <div className="modal-ratings-pills" role="radiogroup" aria-label="Generator Capacity Options">
                  {product.ratings.map((rating) => {
                    const isSelected = selectedRating === rating
                    return (
                      <button
                        key={rating}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        className={`modal-rating-pill ${isSelected ? 'active' : ''}`}
                        onClick={() => setSelectedRating(rating)}
                      >
                        {rating}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Concise Product Summary */}
            {simpleSummary && (
              <p className="product-modal-simple-summary">
                {simpleSummary}
              </p>
            )}

            {/* Verified Specifications */}
            {activeSpecifications && activeSpecifications.length > 0 && (
              <div className="product-modal-specs-section">
                <h4 className="modal-subheading">
                  {selectedRating
                    ? `Verified Specifications — Greaves ${selectedRating}`
                    : 'Verified Product Specifications'}
                </h4>
                <div className="specs-table">
                  {activeSpecifications.map((spec, idx) => (
                    <div key={idx} className="spec-row">
                      <span className="spec-label">{spec.label}</span>
                      <span className="spec-value">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Bar */}
            <div className="product-modal-action-bar">
              <button
                type="button"
                className="btn-modal-enquire"
                onClick={() => {
                  onClose()
                  onEnquire(product, selectedRating, activeSpecifications)
                }}
              >
                <span>Request a Quote / Enquire Now</span>
                <IconArrowRight className="btn-modal-arrow" />
              </button>
              <button
                type="button"
                className="btn-modal-cancel"
                onClick={onClose}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
