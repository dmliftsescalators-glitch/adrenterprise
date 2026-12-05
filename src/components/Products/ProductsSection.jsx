import React, { useState, useMemo, useRef, useEffect } from 'react'
import {
  productCategories,
  lightingDivisions,
  cableDivisions,
  dgSetsCategories
} from '../../data/productsData'
import { SEO_PAGES } from '../../seo/pageRegistry'
import ProductDetailsModal from './ProductDetailsModal'
import {
  CategoryIcon,
  IconChevronRight,
  IconArrowRight,
  IconCheck
} from './ProductIcons'
import indoasianLogo from '../../assets/brands/indoasian.webp'
import csLogo from '../../assets/brands/cs-electric.svg'
import ltLogo from '../../assets/brands/larsen-toubro.svg'
import './Products.css'

const switchgearBrandsList = [
  {
    id: 'IndoAsian',
    name: 'IndoAsian',
    logo: indoasianLogo,
    tagline: 'Makes Sense'
  },
  {
    id: 'C&S',
    name: 'C&S',
    logo: csLogo,
    tagline: 'C&S Electric'
  },
  {
    id: 'L&T',
    name: 'L&T',
    logo: ltLogo,
    tagline: 'Larsen & Toubro'
  }
]

const dgSubcategoryTabs = [
  { id: 'all', name: 'All Segments' },
  { id: 'dg-sets-small-capacity', name: 'Small Capacity' },
  { id: 'dg-sets-commercial-industrial', name: 'Commercial' },
  { id: 'dg-sets-heavy-duty', name: 'Heavy Duty' },
  { id: 'dg-sets-mega-capacity', name: 'Mega Capacity' }
]

const CONTACT_CATEGORY_MAP = {
  'Electrical Accessories': 'Electrical Accessories & Components'
}

export default function ProductsSection() {
  const [activeCategoryId, setActiveCategoryId] = useState('lighting')
  const [activeLightingTab, setActiveLightingTab] = useState('street-lights')
  const [activeCableTab, setActiveCableTab] = useState('lt-armoured')
  const [activeDgTab, setActiveDgTab] = useState('all')
  const [selectedBrand, setSelectedBrand] = useState('all')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [detailProduct, setDetailProduct] = useState(null)
  const mobileDropdownRef = useRef(null)
  const mobileTriggerRef = useRef(null)
  const mobileOptionRefs = useRef([])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleOutsideClick = (e) => {
      if (mobileDropdownRef.current && !mobileDropdownRef.current.contains(e.target)) {
        setMobileMenuOpen(false)
      }
    }
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false)
        mobileTriggerRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('touchstart', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('touchstart', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [mobileMenuOpen])

  const activeCategory = useMemo(() => {
    return (
      productCategories.find((cat) => cat.id === activeCategoryId) ||
      productCategories[0]
    )
  }, [activeCategoryId])

  const activeLightingDivision = useMemo(() => {
    return (
      lightingDivisions.find((div) => div.id === activeLightingTab) ||
      lightingDivisions[0]
    )
  }, [activeLightingTab])

  const activeCableDivision = useMemo(() => {
    return (
      cableDivisions.find((div) => div.id === activeCableTab) ||
      cableDivisions[0]
    )
  }, [activeCableTab])

  const visibleProducts = useMemo(() => {
    let items = []
    if (activeCategoryId === 'lighting') {
      items = (activeCategory.products || []).filter(
        (p) => p.divisionId === activeLightingTab
      )
    } else if (activeCategoryId === 'cables') {
      items = (activeCategory.products || []).filter(
        (p) => p.divisionId === activeCableTab
      )
    } else if (activeCategoryId === 'dg-sets') {
      items =
        activeDgTab === 'all'
          ? dgSetsCategories
          : dgSetsCategories.filter((seg) => seg.id === activeDgTab)
    } else {
      items = activeCategory.products || []
    }

    if (selectedBrand !== 'all') {
      items = items.filter(
        (p) =>
          (p.availableBrands && p.availableBrands.includes(selectedBrand)) ||
          p.brand === selectedBrand
      )
    }
    return items
  }, [
    activeCategory,
    activeCategoryId,
    activeLightingTab,
    activeCableTab,
    activeDgTab,
    selectedBrand
  ])

  const totalCategoryCountText = useMemo(() => {
    if (activeCategoryId === 'dg-sets') {
      return '4 Segments'
    }
    const count = activeCategory.products ? activeCategory.products.length : 0
    return `${count} ${count === 1 ? 'Product' : 'Products'}`
  }, [activeCategory, activeCategoryId])

  const brandFilterOptions = useMemo(() => {
    if (activeCategoryId === 'lighting') return activeLightingDivision.brands
    if (activeCategoryId === 'cables') return activeCableDivision.brands
    return null
  }, [activeCategoryId, activeLightingDivision, activeCableDivision])

  const handleSelectCategory = (catId) => {
    setActiveCategoryId(catId)
    setSelectedBrand('all')
    setMobileMenuOpen(false)
    if (catId === 'lighting') setActiveLightingTab('street-lights')
    if (catId === 'cables') setActiveCableTab('lt-armoured')
    if (catId === 'dg-sets') setActiveDgTab('all')
  }

  const handleMobileTriggerKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      if (!mobileMenuOpen) {
        e.preventDefault()
        setMobileMenuOpen(true)
        const currentIndex = productCategories.findIndex((c) => c.id === activeCategoryId)
        requestAnimationFrame(() => {
          mobileOptionRefs.current[currentIndex >= 0 ? currentIndex : 0]?.focus()
        })
      }
    }
  }

  const handleMobileOptionKeyDown = (e, index) => {
    const lastIndex = productCategories.length - 1
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      mobileOptionRefs.current[index < lastIndex ? index + 1 : 0]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      mobileOptionRefs.current[index > 0 ? index - 1 : lastIndex]?.focus()
    } else if (e.key === 'Home') {
      e.preventDefault()
      mobileOptionRefs.current[0]?.focus()
    } else if (e.key === 'End') {
      e.preventDefault()
      mobileOptionRefs.current[lastIndex]?.focus()
    }
  }

  const handleEnquireProduct = (prod, selectedRating, activeSpecifications) => {
    setDetailProduct(null)
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    const rawCategory = prod?.category || activeCategory.name || 'Lighting Products'
    const mappedCategory = CONTACT_CATEGORY_MAP[rawCategory] || rawCategory
    const productName = prod?.fullName || prod?.name || ''
    const productBrand =
      prod?.availableBrands?.join(' / ') || prod?.brand || ''
    const specsList = activeSpecifications || prod?.specifications || []
    const modelSpec = Array.isArray(specsList)
      ? specsList.find((s) => /model/i.test(String(s?.label || '')))
      : null
    const productModel = prod?.model || modelSpec?.value || ''
    const selectedSegment =
      prod?.divisionName || (rawCategory === 'DG Sets' ? prod?.name : '')
    const capacityRating = selectedRating || ''

    const detailsParts = [
      `Enquiry regarding: ${productName || mappedCategory}`,
      selectedSegment ? `Segment: ${selectedSegment}` : null,
      capacityRating ? `Selected Capacity: ${capacityRating}` : null,
      productBrand ? `Brand: ${productBrand}` : null,
      productModel ? `Model: ${productModel}` : null,
    ].filter(Boolean)

    const messageText = `${detailsParts.join(' | ')}. Please share technical specifications, pricing, and delivery availability.`

    window.dispatchEvent(
      new CustomEvent('adr-prepare-enquiry', {
        detail: {
          enquiryType: 'product_enquiry',
          enquirySource: 'product_catalogue_modal',
          productCategory: mappedCategory,
          productName,
          productBrand,
          productModel,
          capacityRating,
          projectRequirements: selectedSegment ? `Segment: ${selectedSegment}` : '',
          message: messageText,
        },
      })
    )

    setTimeout(() => {
      const messageEl = document.getElementById('contact-message')
      if (messageEl) {
        messageEl.focus({ preventScroll: true })
      }
    }, 450)
  }

  const getGridColumnModifier = () => {
    const count = visibleProducts.length
    if (count === 1) return 'cols-1-compact'
    if (count === 2) return 'cols-2'
    if (count === 3) return 'cols-3'
    return 'cols-4'
  }

  const getShortDescription = (prod) => {
    const raw = prod.typicalApplication || prod.description || ''
    if (!raw) return ''
    const firstSentence = raw.split('. ')[0]
    return firstSentence.endsWith('.') ? firstSentence : `${firstSentence}.`
  }

  return (
    <section className="products-section" id="products">
      <div className="products-container">
        {/* Top Section Header (Clean accent bar + Title & Subtitle matching reference) */}
        <div className="products-header">
          <div className="products-header-accent" aria-hidden="true"></div>
          <div className="products-header-text">
            <h2 className="products-title">Our Products</h2>
            <p className="products-description">
              Explore our complete electrical &amp; industrial product range
            </p>
          </div>
        </div>

        {/* Mobile Category Selector (Below 768px only) */}
        <div className="mobile-cat-selector-wrap" ref={mobileDropdownRef}>
          <span id="mobile-category-label" className="mobile-cat-label">PRODUCT CATEGORY</span>
          <button
            ref={mobileTriggerRef}
            type="button"
            className={`mobile-cat-trigger ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            onKeyDown={handleMobileTriggerKeyDown}
            aria-expanded={mobileMenuOpen}
            aria-haspopup="listbox"
            aria-labelledby="mobile-category-label mobile-category-selected-value"
            aria-controls="mobile-category-drawer"
          >
            <span className="mobile-cat-trigger-left">
              <span className="mobile-cat-trigger-icon-wrap">
                <CategoryIcon
                  iconName={activeCategory.icon}
                  className="mobile-cat-trigger-icon"
                  color="#FF6500"
                />
              </span>
              <span className="mobile-cat-trigger-divider" aria-hidden="true"></span>
              <span id="mobile-category-selected-value" className="mobile-cat-trigger-name">
                {activeCategory.name}
              </span>
            </span>
            <IconChevronRight
              className={`mobile-cat-trigger-chevron ${mobileMenuOpen ? 'rotated' : ''}`}
            />
          </button>

          {mobileMenuOpen && (
            <div
              id="mobile-category-drawer"
              className="mobile-cat-drawer"
              role="listbox"
              aria-labelledby="mobile-category-label"
            >
              {productCategories.map((cat, idx) => {
                const isActive = activeCategoryId === cat.id
                return (
                  <button
                    key={cat.id}
                    ref={(el) => {
                      mobileOptionRefs.current[idx] = el
                    }}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    className={`mobile-cat-option ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      handleSelectCategory(cat.id)
                      mobileTriggerRef.current?.focus()
                    }}
                    onKeyDown={(e) => handleMobileOptionKeyDown(e, idx)}
                  >
                    <span className="mobile-cat-option-icon-wrap">
                      <CategoryIcon
                        iconName={cat.icon}
                        className="mobile-cat-option-icon"
                        color={isActive ? '#FF984F' : '#FF6500'}
                      />
                    </span>
                    <span className="mobile-cat-option-label">{cat.name}</span>
                    {isActive && <IconCheck className="mobile-cat-option-check" />}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Two-Column Main Layout: Left Sidebar + Right Dynamic Product Display */}
        <div className="products-layout">
          {/* LEFT SIDEBAR: Sticky 10 Categories */}
          <aside className="products-sidebar" aria-label="Product Categories">
            <h3 className="sidebar-heading">PRODUCT CATEGORIES</h3>
            <nav className="sidebar-nav-list">
              {productCategories.map((cat) => {
                const isActive = activeCategoryId === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`sidebar-cat-btn ${isActive ? 'active' : ''}`}
                    onClick={() => handleSelectCategory(cat.id)}
                    aria-pressed={isActive}
                  >
                    <span className="sidebar-cat-icon-wrap">
                      <CategoryIcon
                        iconName={cat.icon}
                        className="sidebar-cat-icon"
                        color={isActive ? '#FF984F' : '#FF6500'}
                      />
                    </span>
                    <span className="sidebar-cat-label">{cat.name}</span>
                    <IconChevronRight className="sidebar-cat-chevron" />
                  </button>
                )
              })}
            </nav>
          </aside>

          {/* RIGHT SIDE: Dynamic Product Display */}
          <div className="products-display-panel">
            {/* Right Panel Header */}
            <div className="display-panel-header">
              <div className="display-header-main">
                <h3 className="display-category-title">{activeCategory.name}</h3>
                <p className="display-category-desc">{activeCategory.description}</p>
                {(() => {
                  const catSeo = SEO_PAGES.find(
                    (p) => p.kind === 'product-category' && p.categoryId === activeCategory.id
                  )
                  return catSeo ? (
                    <a
                      href={catSeo.path}
                      style={{
                        display: 'inline-block',
                        marginTop: '0.45rem',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: '#FF6500',
                        textDecoration: 'none',
                      }}
                    >
                      View {activeCategory.name} Page →
                    </a>
                  ) : null
                })()}
              </div>
              <div className="display-count-badge" aria-label={`Total items: ${totalCategoryCountText}`}>
                {totalCategoryCountText}
              </div>
            </div>

            {/* Subcategory Navigation Tabs (Only for categories with divisions) */}
            {(activeCategoryId === 'lighting' ||
              activeCategoryId === 'cables' ||
              activeCategoryId === 'dg-sets' ||
              brandFilterOptions) && (
                <div className="display-controls-bar">
                  {activeCategoryId === 'lighting' && (
                    <div
                      className="subcategory-tabs-list"
                      role="tablist"
                      aria-label="Lighting subcategories"
                    >
                      {lightingDivisions.map((div) => {
                        const isTabActive = activeLightingTab === div.id
                        return (
                          <button
                            key={div.id}
                            type="button"
                            role="tab"
                            aria-selected={isTabActive}
                            className={`subcategory-tab-btn ${isTabActive ? 'active' : ''}`}
                            onClick={() => {
                              setActiveLightingTab(div.id)
                              setSelectedBrand('all')
                            }}
                          >
                            {div.name}
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {activeCategoryId === 'cables' && (
                    <div
                      className="subcategory-tabs-list"
                      role="tablist"
                      aria-label="Wires and cables subcategories"
                    >
                      {cableDivisions.map((div) => {
                        const isTabActive = activeCableTab === div.id
                        return (
                          <button
                            key={div.id}
                            type="button"
                            role="tab"
                            aria-selected={isTabActive}
                            className={`subcategory-tab-btn ${isTabActive ? 'active' : ''}`}
                            onClick={() => {
                              setActiveCableTab(div.id)
                              setSelectedBrand('all')
                            }}
                          >
                            {div.name}
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {activeCategoryId === 'dg-sets' && (
                    <div
                      className="subcategory-tabs-list"
                      role="tablist"
                      aria-label="DG Sets capacity segments"
                    >
                      {dgSubcategoryTabs.map((tab) => {
                        const isTabActive = activeDgTab === tab.id
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isTabActive}
                            className={`subcategory-tab-btn ${isTabActive ? 'active' : ''}`}
                            onClick={() => setActiveDgTab(tab.id)}
                          >
                            {tab.name}
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {/* Brand Filter Chips when verified partner brands exist */}
                  {brandFilterOptions && (
                    <div
                      className="brand-filter-pills"
                      role="group"
                      aria-label="Filter by verified brand"
                    >
                      <button
                        type="button"
                        className={`brand-filter-chip ${selectedBrand === 'all' ? 'active' : ''}`}
                        onClick={() => setSelectedBrand('all')}
                      >
                        All Brands
                      </button>
                      {brandFilterOptions.map((brand) => (
                        <button
                          key={brand}
                          type="button"
                          className={`brand-filter-chip ${selectedBrand === brand ? 'active' : ''}`}
                          onClick={() =>
                            setSelectedBrand(selectedBrand === brand ? 'all' : brand)
                          }
                          aria-pressed={selectedBrand === brand}
                        >
                          {brand}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

            {/* Official Switchgear Brands Banner (IndoAsian, C&S, L&T) */}
            {activeCategoryId === 'switchgear' && (
              <div className="switchgear-partners-section">
                <div className="switchgear-partners-top">
                  <span className="switchgear-partners-heading">Verified Switchgear Brands</span>
                  {selectedBrand !== 'all' && (
                    <button
                      type="button"
                      className="brand-filter-chip active"
                      onClick={() => setSelectedBrand('all')}
                    >
                      Show All Brands
                    </button>
                  )}
                </div>
                <div className="switchgear-partners-strip" aria-label="Official Switchgear Brands">
                  {switchgearBrandsList.map((b) => {
                    const isBrandActive = selectedBrand === b.id
                    return (
                      <button
                        key={b.id}
                        type="button"
                        className={`switchgear-partner-card ${isBrandActive ? 'active' : ''}`}
                        onClick={() =>
                          setSelectedBrand(isBrandActive ? 'all' : b.id)
                        }
                        aria-pressed={isBrandActive}
                      >
                        <span className="switchgear-partner-logo-wrap">
                          <img
                            src={b.logo}
                            alt={`${b.name} Logo`}
                            className="switchgear-partner-logo"
                          />
                        </span>
                        <span className="switchgear-partner-meta">
                          <strong>{b.name}</strong>
                          <small>{b.tagline}</small>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Category Brand Metadata Strip for DG Sets & Sintex */}
            {activeCategoryId === 'dg-sets' && (
              <div className="category-meta-line">
                <span className="meta-pill-brand">Authorized Brand: Greaves Cotton Generators</span>
                <span className="meta-pill-hint">Select any kVA rating badge for full technical datasheet</span>
              </div>
            )}

            {['electrical-enclosures', 'electrical-installation-support', 'industrial-frp-smc'].includes(
              activeCategoryId
            ) && (
                <div className="category-meta-line">
                  <span className="meta-pill-brand meta-pill-sintex">
                    {activeCategory.subtitle || 'Sintex FRP & SMC Range'}
                  </span>
                </div>
              )}

            {/* Dynamic Product Cards Grid */}
            <div
              className={`display-products-grid ${getGridColumnModifier()}`}
              key={`${activeCategoryId}-${activeLightingTab}-${activeCableTab}-${activeDgTab}-${selectedBrand}`}
            >
              {visibleProducts.map((prod) => (
                <article key={prod.id} className="product-card">
                  {/* Product Photo Box */}
                  <div className="product-card-img-box">
                    <img
                      src={prod.image}
                      alt={prod.fullName || prod.name}
                      className="product-card-img"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* Product Info & Action */}
                  <div className="product-card-body">
                    <h4 className="product-card-title">{prod.name}</h4>

                    {/* Switchgear Brand Tags */}
                    {activeCategoryId === 'switchgear' && prod.availableBrands && (
                      <div className="card-brand-tags">
                        {prod.availableBrands.map((b) => (
                          <span
                            key={b}
                            className={`card-brand-tag ${selectedBrand === b ? 'active' : ''
                              }`}
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    )}

                    <p className="product-card-desc">{getShortDescription(prod)}</p>

                    {/* DG Sets kVA Rating Quick Pills */}
                    {prod.ratings && prod.ratings.length > 0 && (
                      <div
                        className="card-dg-ratings"
                        aria-label={`${prod.name} capacity ratings`}
                      >
                        {prod.ratings.map((rating) => (
                          <button
                            key={rating}
                            type="button"
                            className="card-dg-rating-pill"
                            onClick={() =>
                              setDetailProduct({
                                ...prod,
                                selectedRating: rating
                              })
                            }
                            title={`View Greaves Cotton ${rating} specifications`}
                          >
                            {rating}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Bottom View Details Button */}
                    <div className="product-card-footer">
                      <button
                        type="button"
                        className="btn-product-details"
                        onClick={() => setDetailProduct(prod)}
                        aria-label={`View details for ${prod.name}`}
                      >
                        <span>View Details</span>
                        <IconChevronRight className="btn-product-details-chevron btn-details-icon-desktop" />
                        <IconArrowRight className="btn-product-details-arrow btn-details-icon-mobile" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Modal */}
      <ProductDetailsModal
        product={detailProduct}
        isOpen={Boolean(detailProduct)}
        onClose={() => setDetailProduct(null)}
        onEnquire={handleEnquireProduct}
      />
    </section>
  )
}
