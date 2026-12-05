import React, { useEffect } from 'react'

function BrandModal({ brand, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!brand) return null

  return (
    <div className="brand-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-brand-title">
      <div className="brand-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          className="brand-modal-close-btn"
          onClick={onClose}
          aria-label="Close brand details"
        >
          &times;
        </button>

        <div className="brand-modal-header">
          <div className="brand-modal-logo-wrap">
            <img src={brand.logo} alt={`${brand.name} logo`} className="brand-modal-logo" />
          </div>
          <div className="brand-modal-title-area">
            <span className="brand-modal-badge">{brand.relationship}</span>
            <h3 id="modal-brand-title" className="brand-modal-title">{brand.name}</h3>
            <p className="brand-modal-category">{brand.category}</p>
          </div>
        </div>

        <div className="brand-modal-divider" />

        <div className="brand-modal-body">
          <h4 className="brand-modal-subtitle">Catalogue-Supplied Products:</h4>
          <ul className="brand-modal-product-list">
            {brand.catalogueProducts.map((product, idx) => (
              <li key={idx} className="brand-modal-product-item">
                <span className="product-bullet">✔</span>
                <span>{product}</span>
              </li>
            ))}
          </ul>

          <div className="brand-modal-source-box">
            <span className="source-label">Catalogue Verification:</span>
            <p className="source-text">{brand.catalogueSource}</p>
          </div>
        </div>

        <div className="brand-modal-footer">
          <a
            href="#contact"
            className="brand-modal-cta-btn"
            onClick={() => {
              window.dispatchEvent(
                new CustomEvent('adr-prepare-enquiry', {
                  detail: {
                    enquiryType: 'product_enquiry',
                    enquirySource: 'brand_partnership_modal',
                    productBrand: brand.name,
                    message: `Enquiry regarding ${brand.name} (${brand.category}) products. Please share availability, specifications, and quotation details.`,
                  },
                })
              )
              onClose()
            }}
          >
            Inquire About {brand.name} Products →
          </a>
          <button
            className="brand-modal-dismiss-btn"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default BrandModal
