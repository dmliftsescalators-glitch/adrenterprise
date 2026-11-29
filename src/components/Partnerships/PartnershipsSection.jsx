import React, { useState } from 'react'
import BrandCarousel from './BrandCarousel'
import BrandModal from './BrandModal'
import { verifiedBrands } from './partnershipsData'
import './Partnerships.css'

function PartnershipsSection() {
  const [selectedBrand, setSelectedBrand] = useState(null)

  const handleBrandSelect = (brand) => {
    setSelectedBrand(brand)
  }

  const handleCloseModal = () => {
    setSelectedBrand(null)
  }

  return (
    <section className="partnerships-section" id="partnerships">
      <div className="partnerships-container">
        {/* Section Header */}
        <div className="partnerships-header">
          <div className="partnerships-header-text">
            <div className="partnerships-badge">
              <span className="badge-line" />
              <span className="badge-text">BRANDS WE WORK WITH</span>
              <span className="badge-line" />
            </div>

            <h2 className="partnerships-title">
              <span className="title-navy">Strong Brands. </span>
              <span className="title-orange">Reliable Connections.</span>
            </h2>

            <p className="partnerships-description">
              Explore quality electrical products from the brands represented in our supply network.
            </p>
          </div>
        </div>

        {/* Single Continuous Scrolling Brand Carousel Row */}
        <div className="partnerships-carousels-wrapper single-row">
          <div className="carousel-row-block">
            <BrandCarousel
              brands={verifiedBrands}
              direction="left"
              speed={28}
              onSelectBrand={handleBrandSelect}
            />
          </div>
        </div>
      </div>

      {/* Interactive Brand Products Modal */}
      {selectedBrand && (
        <BrandModal brand={selectedBrand} onClose={handleCloseModal} />
      )}
    </section>
  )
}

export default PartnershipsSection
