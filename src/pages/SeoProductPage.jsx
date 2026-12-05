import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer/Footer'
import ProductDetailsModal from '../components/Products/ProductDetailsModal'
import { productCategories, dgSetsCategories } from '../data/productsData'
import { SEO_PAGES, getSeoPageByPath } from '../seo/pageRegistry'
import './SeoLandingPage.css'

export default function SeoProductPage({ page, onNavigate, onOpenPrivacy }) {
  const [detailProduct, setDetailProduct] = useState(null)

  const handleLinkClick = (e, targetPath) => {
    if (typeof onNavigate === 'function') {
      e.preventDefault()
      onNavigate(targetPath)
    }
  }

  const category = page.categoryId
    ? productCategories.find((c) => c.id === page.categoryId)
    : null

  const detailItem =
    page.kind === 'product-detail' && page.productId
      ? dgSetsCategories.find((d) => d.id === page.productId) || null
      : null

  const categoryPages = SEO_PAGES.filter((p) => p.kind === 'product-category')
  const relatedPages = (page.relatedPaths || [])
    .map((p) => getSeoPageByPath(p))
    .filter(Boolean)

  return (
    <div className="seo-page-shell">
      <Navbar onNavigate={onNavigate} isSubpage />

      <main>
        <section className="seo-page-hero">
          <div className="seo-page-container">
            <nav className="seo-breadcrumbs" aria-label="Breadcrumb">
              {page.breadcrumbs.map((b, idx) => {
                const isLast = idx === page.breadcrumbs.length - 1
                return (
                  <React.Fragment key={b.path}>
                    {idx > 0 && <span className="seo-breadcrumb-sep" aria-hidden="true">/</span>}
                    {isLast ? (
                      <span aria-current="page">{b.name}</span>
                    ) : (
                      <a href={b.path} onClick={(e) => handleLinkClick(e, b.path)}>
                        {b.name}
                      </a>
                    )}
                  </React.Fragment>
                )
              })}
            </nav>

            <span className="seo-page-eyebrow">{page.eyebrow}</span>
            <h1 className="seo-page-title">{page.h1}</h1>
            <p className="seo-page-lead">{page.description}</p>

            <div className="seo-hero-actions">
              <a
                href="/#contact"
                className="seo-btn-primary"
                onClick={(e) => handleLinkClick(e, '/#contact')}
              >
                Request Product Quotation
              </a>
              <a
                href="/#products"
                className="seo-btn-secondary"
                onClick={(e) => handleLinkClick(e, '/#products')}
              >
                Browse Interactive Catalogue
              </a>
            </div>
          </div>
        </section>

        <section className="seo-page-main">
          <div className="seo-page-container">
            {page.kind === 'product-index' && (
              <div>
                <h2 className="seo-section-heading">10 Verified Product Categories</h2>
                <div className="seo-cards-grid">
                  {categoryPages.map((catPage) => {
                    const catData = productCategories.find(
                      (c) => c.id === catPage.categoryId
                    )
                    const previewImg =
                      catData?.products?.[0]?.image || '/images/adr-official-logo.png'
                    return (
                      <article key={catPage.id} className="seo-item-card">
                        <img
                          src={previewImg}
                          alt={catData?.name || catPage.h1}
                          className="seo-item-card-img"
                          loading="lazy"
                        />
                        <div className="seo-item-card-body">
                          <span className="seo-item-card-brand">
                            {catData?.products?.length || 0} Products
                          </span>
                          <h3 className="seo-item-card-title">
                            {catData?.name || catPage.h1}
                          </h3>
                          <p className="seo-item-card-desc">
                            {catData?.description || catPage.description}
                          </p>
                          <a
                            href={catPage.path}
                            className="seo-item-card-link"
                            onClick={(e) => handleLinkClick(e, catPage.path)}
                          >
                            Explore {catData?.name || 'Category'} →
                          </a>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>
            )}

            {page.kind === 'product-category' && category && (
              <div>
                <h2 className="seo-section-heading">
                  {category.name} ({category.products?.length || 0} Offerings)
                </h2>
                <p className="seo-copy">{category.description}</p>
                <div className="seo-cards-grid">
                  {(category.products || []).map((prod) => {
                    const dgSegmentPage =
                      category.id === 'dg-sets'
                        ? SEO_PAGES.find((p) => p.productId === prod.id)
                        : null
                    return (
                      <article key={prod.id} className="seo-item-card">
                        <img
                          src={prod.image}
                          alt={prod.fullName || prod.name}
                          className="seo-item-card-img"
                          loading="lazy"
                        />
                        <div className="seo-item-card-body">
                          {prod.brand && (
                            <span className="seo-item-card-brand">{prod.brand}</span>
                          )}
                          <h3 className="seo-item-card-title">{prod.name}</h3>
                          <p className="seo-item-card-desc">
                            {prod.description || prod.typicalApplication || prod.fullName}
                          </p>
                          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <button
                              type="button"
                              className="seo-item-card-link"
                              onClick={() => setDetailProduct(prod)}
                            >
                              View Specifications →
                            </button>
                            {dgSegmentPage && (
                              <a
                                href={dgSegmentPage.path}
                                className="seo-item-card-link"
                                onClick={(e) => handleLinkClick(e, dgSegmentPage.path)}
                              >
                                Full Segment Page →
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>
            )}

            {page.kind === 'product-detail' && detailItem && (
              <div>
                <div className="seo-overview-grid">
                  <div className="seo-card-panel">
                    <h2 className="seo-section-heading">{detailItem.fullName}</h2>
                    <p className="seo-copy">{detailItem.description}</p>
                    <p className="seo-copy">
                      <strong>Typical Application:</strong> {detailItem.typicalApplication}
                    </p>
                    {Array.isArray(detailItem.ratings) && (
                      <p className="seo-copy">
                        <strong>Available Capacities:</strong> {detailItem.ratings.join(', ')}
                      </p>
                    )}
                    <button
                      type="button"
                      className="seo-btn-primary"
                      onClick={() => setDetailProduct(detailItem)}
                    >
                      Open Interactive Datasheet &amp; Enquire
                    </button>
                  </div>

                  <div>
                    <img
                      src={detailItem.image}
                      alt={detailItem.fullName}
                      className="seo-feature-img"
                    />
                  </div>
                </div>

                {Array.isArray(detailItem.specifications) && (
                  <div className="seo-card-panel">
                    <h2 className="seo-section-heading">
                      Technical Specifications ({detailItem.defaultRating} Representative Model)
                    </h2>
                    <table className="seo-specs-table">
                      <tbody>
                        {detailItem.specifications.map((spec) => (
                          <tr key={spec.label}>
                            <th>{spec.label}</th>
                            <td>{spec.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {relatedPages.length > 0 && (
              <div className="seo-related-box">
                <h2 className="seo-section-heading">Related Categories &amp; Services</h2>
                <div className="seo-related-links">
                  {relatedPages.map((rel) => (
                    <a
                      key={rel.id}
                      href={rel.path}
                      className="seo-related-pill"
                      onClick={(e) => handleLinkClick(e, rel.path)}
                    >
                      {rel.breadcrumbs[rel.breadcrumbs.length - 1]?.name || rel.h1}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {detailProduct && (
        <ProductDetailsModal
          product={detailProduct}
          onClose={() => setDetailProduct(null)}
          onEnquire={() => {
            setDetailProduct(null)
            if (typeof onNavigate === 'function') {
              onNavigate('/#contact')
            } else {
              window.location.href = '/#contact'
            }
          }}
        />
      )}

      <Footer onOpenPrivacy={onOpenPrivacy} onNavigate={onNavigate} />
    </div>
  )
}
