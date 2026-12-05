import React from 'react'

function BrandCard({ brand, onSelect, isCloned = false }) {
  const handleClick = () => {
    if (onSelect) {
      onSelect(brand)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleClick()
    }
  }

  return (
    <div
      className="brand-card"
      role="button"
      tabIndex={isCloned ? -1 : 0}
      aria-label={`View ${brand.name} products: ${brand.category}`}
      aria-hidden={isCloned ? 'true' : undefined}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      style={{ '--brand-accent': brand.accentColor || '#FF6500' }}
    >
      <div className="brand-card-accent-bar" aria-hidden="true" />
      
      <div className="brand-card-logo-wrap">
        <img
          src={brand.logo}
          alt={`${brand.name} logo`}
          className="brand-card-logo"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="brand-card-info">
        <div className="brand-card-name-row">
          <span className="brand-card-name">{brand.name}</span>
          <span className="brand-card-badge">{brand.relationship}</span>
        </div>
        <p className="brand-card-category">{brand.category}</p>
      </div>
    </div>
  )
}

export default BrandCard
