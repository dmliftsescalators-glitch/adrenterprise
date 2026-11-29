import React, { useRef } from 'react'
import BrandCard from './BrandCard'

function BrandCarousel({ brands, direction = 'left', speed = 32, onSelectBrand }) {
  const trackRef = useRef(null)

  // Duplicate items once for continuous seamless looping (0% to -50% or -50% to 0%)
  const animationClass = direction === 'left' ? 'scroll-left' : 'scroll-right'

  return (
    <div 
      className="carousel-container"
      role="region"
      aria-label={`Brand logo carousel moving ${direction === 'left' ? 'left' : 'right'}`}
    >
      <div 
        ref={trackRef}
        className={`carousel-track ${animationClass}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {/* Primary sequence */}
        {brands.map((brand, index) => (
          <BrandCard
            key={`orig-${brand.id}-${index}`}
            brand={brand}
            onSelect={onSelectBrand}
            isCloned={false}
          />
        ))}

        {/* Cloned sequence for seamless loop */}
        {brands.map((brand, index) => (
          <BrandCard
            key={`clone-${brand.id}-${index}`}
            brand={brand}
            onSelect={onSelectBrand}
            isCloned={true}
          />
        ))}
      </div>
    </div>
  )
}

export default BrandCarousel
