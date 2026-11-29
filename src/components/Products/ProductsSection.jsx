import React, { useState, useMemo } from 'react'
import {
  productCategories,
  lightingDivisions,
  cableDivisions,
  dgSetsCategories
} from '../../data/productsData'
import ProductDetailsModal from './ProductDetailsModal'
import {
  CategoryIcon,
  IconSearch,
  IconClose,
  IconArrowRight,
  IconHeadset,
  IconMail
} from './ProductIcons'
import indoasianLogo from '../../assets/brands/indoasian.png'
import csLogo from '../../assets/brands/cs-electric.svg'
import ltLogo from '../../assets/brands/larsen-toubro.svg'
import './Products.css'

const switchgearBrandsList = [
  {
    id: 'indoasian',
    name: 'IndoAsian',
    logo: indoasianLogo,
    tagline: 'Makes Sense',
    description: 'High-performance MCBs, MCCBs, DBs and modular power protection devices.'
  },
  {
    id: 'cs',
    name: 'C&S',
    logo: csLogo,
    tagline: 'C&S Electric',
    description: 'Industrial air circuit breakers, molded case breakers, contactors and motor starters.'
  },
  {
    id: 'lt',
    name: 'L&T',
    logo: ltLogo,
    tagline: 'Larsen & Toubro',
    description: 'World-class low and medium-voltage switchgear, ACBs, MCCBs, and motor control solutions.'
  }
]

export default function ProductsSection() {
  // Navigation & Category States
  const [activeCategoryId, setActiveCategoryId] = useState('lighting')
  const [activeLightingTab, setActiveLightingTab] = useState('street-lights')
  const [activeCableTab, setActiveCableTab] = useState('lt-armoured')
  const [selectedBrand, setSelectedBrand] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Modal State
  const [detailProduct, setDetailProduct] = useState(null)

  // Active Category Object
  const activeCategory = useMemo(() => {
    return (
      productCategories.find((cat) => cat.id === activeCategoryId) ||
      productCategories[0]
    )
  }, [activeCategoryId])

  // Active Lighting Division Object
  const activeDivision = useMemo(() => {
    return (
      lightingDivisions.find((div) => div.id === activeLightingTab) ||
      lightingDivisions[0]
    )
  }, [activeLightingTab])

  // Active Cable Division Object
  const activeCableDivision = useMemo(() => {
    return (
      cableDivisions.find((div) => div.id === activeCableTab) ||
      cableDivisions[0]
    )
  }, [activeCableTab])

  // Filtered Lighting Products based on active division tab and brand filter
  const currentLightingProducts = useMemo(() => {
    const lightingCat = productCategories.find((c) => c.id === 'lighting')
    if (!lightingCat) return []
    let prods = lightingCat.products.filter((p) => p.divisionId === activeLightingTab)
    if (selectedBrand !== 'all') {
      prods = prods.filter(
        (p) =>
          (p.availableBrands && p.availableBrands.includes(selectedBrand)) ||
          p.brand === selectedBrand
      )
    }
    return prods
  }, [activeLightingTab, selectedBrand])

  // Filtered Cable Products based on active cable division tab and brand filter
  const currentCableProducts = useMemo(() => {
    const cableCat = productCategories.find((c) => c.id === 'cables')
    if (!cableCat) return []
    let prods = cableCat.products.filter((p) => p.divisionId === activeCableTab)
    if (selectedBrand !== 'all') {
      prods = prods.filter(
        (p) =>
          (p.availableBrands && p.availableBrands.includes(selectedBrand)) ||
          p.brand === selectedBrand
      )
    }
    return prods
  }, [activeCableTab, selectedBrand])

  // Other non-lighting & non-cable active category products
  const otherCategoryProducts = useMemo(() => {
    if (activeCategoryId === 'lighting' || activeCategoryId === 'cables') return []
    let prods = activeCategory ? activeCategory.products : []
    if (selectedBrand !== 'all') {
      prods = prods.filter(
        (p) =>
          (p.availableBrands && p.availableBrands.includes(selectedBrand)) ||
          p.brand === selectedBrand
      )
    }
    return prods
  }, [activeCategory, activeCategoryId, selectedBrand])

  // Global Search Results across all categories & products
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return null

    const matchingCategories = []
    const matchingProducts = []

    productCategories.forEach((cat) => {
      const catMatch =
        cat.name.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q) ||
        (cat.brands && cat.brands.some((b) => b.toLowerCase().includes(q)))

      if (catMatch) matchingCategories.push(cat)

      cat.products.forEach((prod) => {
        const prodMatch =
          prod.name.toLowerCase().includes(q) ||
          (prod.fullName && prod.fullName.toLowerCase().includes(q)) ||
          (prod.typicalApplication &&
            prod.typicalApplication.toLowerCase().includes(q)) ||
          (prod.description && prod.description.toLowerCase().includes(q)) ||
          (prod.brand && prod.brand.toLowerCase().includes(q)) ||
          (prod.availableBrands &&
            prod.availableBrands.some((b) => b.toLowerCase().includes(q))) ||
          (prod.specifications &&
            prod.specifications.some(
              (s) =>
                s.label.toLowerCase().includes(q) ||
                s.value.toLowerCase().includes(q)
            ))

        if (prodMatch) {
          matchingProducts.push(prod)
        }
      })
    })

    return {
      query: q,
      categories: matchingCategories,
      products: matchingProducts,
      total: matchingCategories.length + matchingProducts.length
    }
  }, [searchQuery])

  // Change Active Category
  const handleSelectCategory = (catId) => {
    setActiveCategoryId(catId)
    setSelectedBrand('all')
  }

  // Handle Enquiry click from modal or card
  const handleEnquireProduct = (prod, selectedRating) => {
    setDetailProduct(null)
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setTimeout(() => {
      const selectEl = document.getElementById('contact-productCategory')
      if (selectEl) {
        selectEl.value = prod.category || prod.name || 'Lighting Products'
        selectEl.dispatchEvent(new Event('change', { bubbles: true }))
      }
      const messageEl = document.getElementById('contact-message')
      if (messageEl && prod) {
        const ratingStr = selectedRating ? ` - Selected Option: ${selectedRating}` : ''
        const brandStr = prod.availableBrands?.join(' / ') || prod.brand || 'Sintex'
        messageEl.value = `Enquiry regarding: ${prod.fullName || prod.name}${ratingStr} (Brand: ${brandStr}). Please share technical catalogue specifications, pricing, delivery lead time, and project supply details.`
        messageEl.dispatchEvent(new Event('input', { bubbles: true }))
        messageEl.dispatchEvent(new Event('change', { bubbles: true }))
        messageEl.focus()
      }
    }, 450)
  }

  return (
    <section className="products-section" id="products">
      <div className="products-container">
        {/* Section Header */}
        <div className="products-header">
          <div className="products-badge">
            <span className="products-badge-line" aria-hidden="true"></span>
            <span className="products-badge-text">OUR PRODUCTS</span>
            <span className="products-badge-line" aria-hidden="true"></span>
          </div>

          <h2 className="products-title">Explore Electrical Products</h2>

          <p className="products-description">
            A comprehensive range of reliable lighting, power and electrical solutions for infrastructure, industrial and commercial needs.
          </p>

          {/* Search Bar */}
          <div className="products-toolbar">
            <div className="products-search-box">
              <IconSearch className="search-input-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 16 lighting products, street lights, high-bay, panel, brands..."
                className="products-search-input"
                aria-label="Search electrical products"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <IconClose className="search-clear-icon" />
                </button>
              )}
            </div>
          </div>

          {/* Catalogue Main Category Navigation Pills */}
          <nav className="products-category-pills" aria-label="Product Categories">
            {productCategories.map((cat) => {
              const isActive = activeCategoryId === cat.id && !searchQuery
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`category-pill-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelectCategory(cat.id)}
                  aria-pressed={isActive}
                >
                  <span className="cat-pill-icon-wrap">
                    <CategoryIcon
                      iconName={cat.icon}
                      className="cat-pill-icon"
                      color={isActive ? '#FFFFFF' : '#FF6500'}
                    />
                  </span>
                  <span className="cat-pill-text">{cat.name}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* =========================================================================
            SEARCH RESULTS VIEW (When search query is active)
            ========================================================================= */}
        {searchResults ? (
          <div className="search-results-wrapper">
            <div className="search-results-header">
              <h3 className="search-results-heading">
                Search Results for &ldquo;{searchResults.query}&rdquo;
              </h3>
              <span className="search-results-count">
                {searchResults.total} item{searchResults.total === 1 ? '' : 's'} found
              </span>
            </div>

            {searchResults.total === 0 ? (
              <div className="search-empty-state">
                <p className="empty-title">No matching electrical products found</p>
                <p className="empty-desc">
                  Try searching for verified catalogue categories such as &ldquo;Street Lights&rdquo;, &ldquo;High-Bay&rdquo;, &ldquo;Post Tops&rdquo;, &ldquo;Flameproof&rdquo;, &ldquo;Havells&rdquo;, or &ldquo;Cables&rdquo;.
                </p>
                <button
                  type="button"
                  className="btn-clear-search"
                  onClick={() => setSearchQuery('')}
                >
                  Clear Search & View All
                </button>
              </div>
            ) : (
              <div className="lighting-products-grid">
                {searchResults.products.map((prod) => (
                  <div key={prod.id} className="lighting-product-card">
                    <div className="lighting-card-img-wrap">
                      <img
                        src={prod.image}
                        alt={prod.fullName || prod.name}
                        className="lighting-card-img"
                        loading="lazy"
                      />
                    </div>
                    <div className="lighting-card-body">
                      <div className="lighting-card-category-tag">
                        {prod.category} {prod.divisionName ? `• ${prod.divisionName}` : ''}
                      </div>
                      <h4 className="lighting-card-title">{prod.name}</h4>
                      <div className="lighting-card-title-accent" aria-hidden="true"></div>
                      <p className="lighting-card-app">
                        {prod.typicalApplication ? (
                          <>
                            <strong className="app-prefix">Typical Application: </strong>
                            {prod.typicalApplication}
                          </>
                        ) : (
                          prod.description
                        )}
                      </p>
                      <div className="lighting-card-actions">
                        <button
                          type="button"
                          className="btn-lighting-details"
                          onClick={() => setDetailProduct(prod)}
                          aria-label={`View details for ${prod.name}`}
                        >
                          <span>View Details</span>
                          <IconArrowRight className="btn-details-arrow" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : activeCategoryId === 'lighting' ? (
          /* =========================================================================
             LIGHTING PRODUCTS SHOWROOM (Approved Design Matching Reference Images)
             ========================================================================= */
          <div className="lighting-showroom-wrapper">
            {/* Breadcrumb Navigation */}
            <div className="lighting-breadcrumb">
              <span className="breadcrumb-item">
                <a
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault()
                    setActiveLightingTab('street-lights')
                  }}
                >
                  Home
                </a>
              </span>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-item">Our Products</span>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-item active">{activeDivision.name}</span>
            </div>

            {/* Division Switcher Tabs (Compulsory 3 Divisions) */}
            <div
              className="lighting-division-tabs"
              role="tablist"
              aria-label="Lighting Product Divisions"
            >
              {lightingDivisions.map((div) => {
                const isActive = activeLightingTab === div.id
                return (
                  <button
                    key={div.id}
                    type="button"
                    role="tab"
                    id={`tab-${div.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${div.id}`}
                    className={`lighting-tab-btn ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      setActiveLightingTab(div.id)
                      setSelectedBrand('all')
                    }}
                  >
                    <span>{div.name}</span>
                    <span className="lighting-tab-count">
                      {div.count} {div.count === 1 ? 'Product' : 'Products'}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Division Header: Orange Accent Bar + Title & Brand Filter Beside Heading */}
            <div className="lighting-division-header">
              <div className="lighting-division-title-wrap">
                <span className="lighting-title-accent" aria-hidden="true"></span>
                <h3 className="lighting-division-heading">{activeDivision.name}</h3>

                {/* Brand Filter Pills Directly Beside Heading */}
                <div
                  className="lighting-brand-filter-group"
                  role="group"
                  aria-label="Filter lighting products by brand"
                >
                  {['Havells', 'Crompton', 'Halonix'].map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      className={`lighting-brand-pill ${selectedBrand === brand ? 'active' : ''}`}
                      onClick={() => setSelectedBrand(selectedBrand === brand ? 'all' : brand)}
                      aria-pressed={selectedBrand === brand}
                      title={selectedBrand === brand ? `Showing ${brand} (click to show all)` : `Filter by ${brand}`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Dynamic Product Grid */}
            <div
              className={`lighting-products-grid lighting-grid-${activeDivision.id}`}
              id={`panel-${activeDivision.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeDivision.id}`}
            >
              {currentLightingProducts.map((prod) => (
                <div key={prod.id} className="lighting-product-card">
                  {/* Product Photograph Container */}
                  <div className="lighting-card-img-wrap">
                    <img
                      src={prod.image}
                      alt={prod.fullName || prod.name}
                      className="lighting-card-img"
                      loading="lazy"
                    />
                  </div>

                  {/* Product Content Body */}
                  <div className="lighting-card-body">
                    <h4 className="lighting-card-title">{prod.name}</h4>
                    <div className="lighting-card-title-accent" aria-hidden="true"></div>

                    {/* Typical Application Description */}
                    <p className="lighting-card-app">
                      <strong className="app-prefix">Typical Application: </strong>
                      {prod.typicalApplication}
                    </p>

                    {/* Action Button */}
                    <div className="lighting-card-actions">
                      <button
                        type="button"
                        className="btn-lighting-details"
                        onClick={() => setDetailProduct(prod)}
                        aria-label={`View details for ${prod.name}`}
                      >
                        <span>View Details</span>
                        <IconArrowRight className="btn-details-arrow" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : activeCategoryId === 'cables' ? (
          /* =========================================================================
             WIRES & CABLES SHOWROOM (Approved Design Matching Reference Images)
             ========================================================================= */
          <div className="lighting-showroom-wrapper cables-showroom-wrapper">
            {/* Breadcrumb Navigation */}
            <div className="lighting-breadcrumb">
              <span className="breadcrumb-item">
                <a
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault()
                    setActiveCableTab('lt-armoured')
                  }}
                >
                  Home
                </a>
              </span>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-item">
                <a
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault()
                    setActiveCategoryId('cables')
                  }}
                >
                  Products
                </a>
              </span>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-item active">{activeCableDivision.name}</span>
            </div>

            {/* Division Switcher Tabs (3 Divisions: LT, HT, Industrial) */}
            <div
              className="lighting-division-tabs cables-division-tabs"
              role="tablist"
              aria-label="Armoured Cable Product Divisions"
            >
              {cableDivisions.map((div) => {
                const isActive = activeCableTab === div.id
                return (
                  <button
                    key={div.id}
                    type="button"
                    role="tab"
                    id={`cable-tab-${div.id}`}
                    aria-selected={isActive}
                    aria-controls={`cable-panel-${div.id}`}
                    className={`lighting-tab-btn cable-tab-btn ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      setActiveCableTab(div.id)
                      setSelectedBrand('all')
                    }}
                  >
                    <span>{div.name}</span>
                    <span className="lighting-tab-count">
                      {div.count} {div.count === 1 ? 'Product' : 'Products'}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Division Header: Orange Accent Bar + Title & Brand Filter Beside Heading */}
            <div className="lighting-division-header">
              <div className="lighting-division-title-wrap">
                <span className="lighting-title-accent" aria-hidden="true"></span>
                <h3 className="lighting-division-heading">{activeCableDivision.name}</h3>

                {/* Brand Filter Pills Directly Beside Heading */}
                <div
                  className="lighting-brand-filter-group"
                  role="group"
                  aria-label="Filter cables by brand"
                >
                  {['Polycab', 'Grandlay', 'Paragon'].map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      className={`lighting-brand-pill ${selectedBrand === brand ? 'active' : ''}`}
                      onClick={() => setSelectedBrand(selectedBrand === brand ? 'all' : brand)}
                      aria-pressed={selectedBrand === brand}
                      title={selectedBrand === brand ? `Showing ${brand} (click to show all)` : `Filter by ${brand}`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Dynamic Responsive Product Grid (2-col for LT, 4-col for HT, 3-col for Industrial) */}
            <div
              className={`cables-products-grid cables-grid-${activeCableTab}`}
              id={`cable-panel-${activeCableDivision.id}`}
              role="tabpanel"
              aria-labelledby={`cable-tab-${activeCableDivision.id}`}
            >
              {currentCableProducts.map((prod) => (
                <div key={prod.id} className="lighting-product-card cable-product-card">
                  {/* Product Photograph Container */}
                  <div className="lighting-card-img-wrap cable-card-img-wrap">
                    <img
                      src={prod.image}
                      alt={prod.fullName || prod.name}
                      className="lighting-card-img cable-card-img"
                      loading="lazy"
                    />
                  </div>

                  {/* Product Content Body */}
                  <div className="lighting-card-body cable-card-body">
                    <h4 className="lighting-card-title cable-card-title">{prod.name}</h4>
                    <div className="lighting-card-title-accent" aria-hidden="true"></div>

                    {/* Short Description */}
                    <p className="lighting-card-app cable-card-desc">
                      {prod.typicalApplication || prod.description}
                    </p>

                    {/* Action Button */}
                    <div className="lighting-card-actions cable-card-actions">
                      <button
                        type="button"
                        className={`btn-cable-details ${activeCableTab === 'lt-armoured'
                          ? 'btn-cable-details-solid'
                          : 'btn-cable-details-outline'
                          }`}
                        onClick={() => setDetailProduct(prod)}
                        aria-label={`View details for ${prod.name}`}
                      >
                        <span>View Details</span>
                        {activeCableTab === 'lt-armoured' && (
                          <IconArrowRight className="btn-details-arrow" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : activeCategoryId === 'dg-sets' ? (
          /* =========================================================================
             DG SETS SHOWROOM (4 Categories & 18 Capacity Ratings matching Reference)
             ========================================================================= */
          <div className="lighting-showroom-wrapper dg-showroom-wrapper">
            {/* Breadcrumb Navigation */}
            <div className="lighting-breadcrumb">
              <span className="breadcrumb-item">
                <a
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault()
                    setActiveCategoryId('lighting')
                  }}
                >
                  Home
                </a>
              </span>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-item">
                <a
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault()
                    setActiveCategoryId('dg-sets')
                  }}
                >
                  Our Products
                </a>
              </span>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-item active">DG Sets</span>
            </div>

            {/* DG Sets Centered Header Matching Reference Screenshot */}
            <div className="dg-section-header">
              <h3 className="dg-section-title">DG Sets</h3>
              <div className="dg-title-accent-bar" aria-hidden="true"></div>
              <p className="dg-section-subtitle">Greaves Cotton Generators</p>
            </div>

            {/* 4 Category Cards in 1 Row on Desktop */}
            <div className="dg-products-grid">
              {dgSetsCategories.map((cat) => (
                <div key={cat.id} className="dg-product-card">
                  {/* Navy Header Banner with Orange Geometric Corner Tab */}
                  <div className="dg-card-header">
                    <h4 className="dg-card-title">
                      {cat.name === 'Small-Capacity DG Sets' ? (
                        <>Small-Capacity<br />DG Sets</>
                      ) : cat.name === 'Commercial & Industrial DG Sets' ? (
                        <>Commercial &amp;<br />Industrial DG Sets</>
                      ) : cat.name === 'Heavy-Duty DG Sets' ? (
                        <>Heavy-Duty<br />DG Sets</>
                      ) : (
                        <>Mega-Capacity<br />DG Sets</>
                      )}
                    </h4>
                    <div className="dg-card-accent-corner" aria-hidden="true"></div>
                  </div>

                  {/* Generator Product Photograph Container */}
                  <div className="dg-card-img-wrap">
                    <img
                      src={cat.image}
                      alt={cat.fullName}
                      className="dg-card-img"
                      loading="lazy"
                    />
                  </div>

                  {/* Available Capacity Ratings (Pills) */}
                  <div
                    className={`dg-ratings-wrap ${cat.ratings.length > 4 ? 'dg-ratings-wrap-grid' : ''
                      }`}
                  >
                    {cat.ratings.map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        className="dg-rating-pill"
                        onClick={() =>
                          setDetailProduct({
                            ...cat,
                            selectedRating: rating
                          })
                        }
                        title={`Select ${rating} and view Greaves Cotton technical specifications`}
                        aria-label={`Select ${rating}`}
                      >
                        {rating}
                      </button>
                    ))}
                  </div>

                  {/* Action Button: View Details */}
                  <div className="dg-card-actions">
                    <button
                      type="button"
                      className="btn-dg-details"
                      onClick={() => setDetailProduct(cat)}
                      aria-label={`View details for ${cat.name}`}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : ['electrical-enclosures', 'electrical-installation-support', 'industrial-frp-smc'].includes(activeCategoryId) ? (
          /* =========================================================================
             SINTEX COMPOSITE PRODUCTS SHOWROOM (3 SEPARATE CATEGORIES & 11 PRODUCTS)
             ========================================================================= */
          <div className="sintex-showroom-wrapper">
            {/* Breadcrumb Navigation */}
            <div className="sintex-breadcrumb">
              <span className="breadcrumb-item">
                <a
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault()
                    setActiveCategoryId('lighting')
                  }}
                >
                  Home
                </a>
              </span>
              <span className="breadcrumb-separator">&gt;</span>
              <span className="breadcrumb-item">
                <a
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault()
                    setActiveCategoryId(activeCategoryId)
                  }}
                >
                  Products
                </a>
              </span>
              <span className="breadcrumb-separator">&gt;</span>
              <span className="breadcrumb-item active">{activeCategory.name}</span>
            </div>

            {/* Section Header with Green Accent Bar and Subtitle */}
            <div className="sintex-section-header">
              <div className="sintex-title-row">
                <span className="sintex-title-accent" aria-hidden="true"></span>
                <h3 className="sintex-section-title">{activeCategory.name}</h3>
              </div>
              {activeCategory.subtitle && (
                <p className="sintex-section-subtitle">{activeCategory.subtitle}</p>
              )}
            </div>

            {/* Product Cards Grid: 3 cards for Enclosures & Installation Support, 5 for Industrial FRP & SMC */}
            <div className={`sintex-products-grid sintex-grid-${activeCategoryId}`}>
              {activeCategory.products.map((prod) => (
                <div key={prod.id} className="sintex-product-card">
                  {/* Clean Product Photograph Container */}
                  <div className="sintex-card-img-wrap">
                    <img
                      src={prod.image}
                      alt={prod.fullName || prod.name}
                      className="sintex-card-img"
                      loading="lazy"
                    />
                  </div>

                  {/* Card Content Body */}
                  <div className="sintex-card-body">
                    <h4 className="sintex-card-title">{prod.name}</h4>
                    <p className="sintex-card-desc">
                      {prod.typicalApplication || prod.description}
                    </p>

                    {/* View Details Action Button */}
                    <div className="sintex-card-actions">
                      <button
                        type="button"
                        className="btn-sintex-details"
                        onClick={() => setDetailProduct(prod)}
                        aria-label={`View details for ${prod.name}`}
                      >
                        <span>View Details</span>
                        {activeCategoryId !== 'electrical-enclosures' && (
                          <IconArrowRight className="sintex-btn-arrow" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Category-Specific Bottom Actions Matching Reference Screens */}
            {activeCategoryId === 'electrical-enclosures' ? (
              <div className="sintex-cta-center">
                <button
                  type="button"
                  className="btn-sintex-enquire-specs"
                  onClick={() => handleEnquireProduct(activeCategory, 'All Enclosure Specifications')}
                  aria-label="Enquire for electrical enclosures specifications"
                >
                  <IconMail className="sintex-btn-icon" />
                  <span>Enquire for specifications</span>
                </button>
              </div>
            ) : activeCategoryId === 'electrical-installation-support' ? (
              <div className="sintex-consultation-banner">
                <div className="consultation-banner-left">
                  <div className="consultation-icon-box">
                    <IconHeadset className="consultation-headset-icon" />
                  </div>
                  <div className="consultation-divider" aria-hidden="true"></div>
                  <div className="consultation-text-box">
                    <h4 className="consultation-title">
                      Need the right FRP solution for your electrical installation?
                    </h4>
                    <p className="consultation-subtitle">
                      Our team can help you select the best-fit Sintex FRP products for your project.
                    </p>
                  </div>
                </div>
                <div className="consultation-banner-right">
                  <button
                    type="button"
                    className="btn-consultation-action"
                    onClick={() => handleEnquireProduct(activeCategory, 'FRP Project Consultation')}
                    aria-label="Get a Consultation for Sintex FRP products"
                  >
                    <span>Get a Consultation</span>
                    <IconArrowRight className="consultation-btn-arrow" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="sintex-consultation-banner sintex-request-banner">
                <div className="consultation-banner-left">
                  <h4 className="request-banner-heading">Request Product Details</h4>
                </div>
                <div className="consultation-banner-right">
                  <button
                    type="button"
                    className="btn-consultation-action"
                    onClick={() => handleEnquireProduct(activeCategory, 'Industrial FRP & SMC Product Information')}
                    aria-label="Get Product Information for Industrial FRP & SMC Products"
                  >
                    <span>Get Product Information</span>
                    <IconArrowRight className="consultation-btn-arrow" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : activeCategoryId === 'switchgear' ? (
          /* =========================================================================
             SWITCHGEAR SHOWROOM (IndoAsian, C&S, L&T Official Brand Updates)
             ========================================================================= */
          <div className="switchgear-showroom-wrapper">
            <div className="lighting-breadcrumb">
              <span className="breadcrumb-item">
                <a
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault()
                    setActiveCategoryId('lighting')
                  }}
                >
                  Home
                </a>
              </span>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-item">Our Products</span>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-item active">Switchgear</span>
            </div>

            {/* Division Header: Orange Accent Bar + Title & Brand Filter Beside Heading (matching Lighting UI) */}
            <div className="lighting-division-header">
              <div className="lighting-division-title-wrap">
                <span className="lighting-title-accent" aria-hidden="true"></span>
                <h3 className="lighting-division-heading">Switchgear</h3>

                {/* Brand Filter Pills Directly Beside Heading */}
                <div
                  className="lighting-brand-filter-group"
                  role="group"
                  aria-label="Filter switchgear products by brand"
                >
                  {['IndoAsian', 'C&S', 'L&T'].map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      className={`lighting-brand-pill ${selectedBrand === brand ? 'active' : ''}`}
                      onClick={() => setSelectedBrand(selectedBrand === brand ? 'all' : brand)}
                      aria-pressed={selectedBrand === brand}
                      title={selectedBrand === brand ? `Showing ${brand} (click to show all)` : `Filter by ${brand}`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="switchgear-section-subtitle">
              Air circuit breakers (ACB), vacuum circuit breakers (VCB), MCCBs and power protection solutions from verified manufacturers.
            </p>

            {/* Switchgear Product Cards Grid */}
            <div className="switchgear-products-grid">
              {otherCategoryProducts.map((prod) => (
                <div key={prod.id} className="switchgear-product-card">
                  <div className="switchgear-card-img-wrap">
                    <img
                      src={prod.image}
                      alt={prod.fullName || prod.name}
                      className="switchgear-card-img"
                      loading="lazy"
                    />
                    {prod.badge && (
                      <span className="switchgear-card-badge">{prod.badge}</span>
                    )}
                  </div>
                  <div className="switchgear-card-body">
                    <h4 className="switchgear-card-title">{prod.name}</h4>
                    
                    <div className="switchgear-card-brands-row" aria-label="Available brands">
                      <span className="switchgear-brands-label">Available Brands:</span>
                      <div className="switchgear-card-brand-tags">
                        <span className={`switchgear-brand-tag ${selectedBrand === 'IndoAsian' ? 'active' : ''}`}>IndoAsian</span>
                        <span className={`switchgear-brand-tag ${selectedBrand === 'C&S' ? 'active' : ''}`}>C&amp;S</span>
                        <span className={`switchgear-brand-tag ${selectedBrand === 'L&T' ? 'active' : ''}`}>L&amp;T</span>
                      </div>
                    </div>

                    <p className="switchgear-card-desc">
                      {prod.description}
                    </p>

                    <div className="switchgear-card-actions">
                      <button
                        type="button"
                        className="btn-switchgear-details"
                        onClick={() => setDetailProduct(prod)}
                        aria-label={`View details for ${prod.name}`}
                      >
                        <span>View Details</span>
                        <IconArrowRight className="switchgear-btn-arrow" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* =========================================================================
             OTHER CATALOGUE CATEGORIES (DG Sets, Poles, etc.)
             ========================================================================= */
          <div className="lighting-showroom-wrapper">
            <div className="lighting-breadcrumb">
              <span className="breadcrumb-item">
                <a
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault()
                    setActiveCategoryId('lighting')
                  }}
                >
                  Home
                </a>
              </span>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-item">Our Products</span>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-item active">{activeCategory.name}</span>
            </div>

            <div className="lighting-division-header">
              <div className="lighting-division-title-wrap">
                <span className="lighting-title-accent" aria-hidden="true"></span>
                <h3 className="lighting-division-heading">{activeCategory.name}</h3>

                {activeCategory.brands && activeCategory.brands.length > 0 && (
                  <div className="lighting-brand-filter-group">
                    {activeCategory.brands.map((b) => (
                      <button
                        key={b}
                        type="button"
                        className={`lighting-brand-pill ${selectedBrand === b ? 'active' : ''}`}
                        onClick={() => setSelectedBrand(selectedBrand === b ? 'all' : b)}
                        aria-pressed={selectedBrand === b}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="lighting-products-grid">
              {otherCategoryProducts.map((prod) => (
                <div key={prod.id} className="lighting-product-card">
                  <div className="lighting-card-img-wrap">
                    <img
                      src={prod.image}
                      alt={prod.fullName || prod.name}
                      className="lighting-card-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="lighting-card-body">
                    <h4 className="lighting-card-title">{prod.name}</h4>
                    <div className="lighting-card-title-accent" aria-hidden="true"></div>
                    <p className="lighting-card-app">{prod.description}</p>
                    <div className="lighting-card-actions">
                      <button
                        type="button"
                        className="btn-lighting-details"
                        onClick={() => setDetailProduct(prod)}
                        aria-label={`View details for ${prod.name}`}
                      >
                        <span>View Details</span>
                        <IconArrowRight className="btn-details-arrow" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Accessible Product Details Modal */}
      <ProductDetailsModal
        product={detailProduct}
        isOpen={Boolean(detailProduct)}
        onClose={() => setDetailProduct(null)}
        onEnquire={handleEnquireProduct}
      />
    </section>
  )
}
