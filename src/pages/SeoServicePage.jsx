import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer/Footer'
import { servicesData, civilServicesData } from '../components/Services/servicesData'
import { getSeoPageByPath } from '../seo/pageRegistry'
import './SeoLandingPage.css'

export default function SeoServicePage({ page, onNavigate, onOpenPrivacy }) {
  const isCivil = page.division === 'civil'
  const sourceList = isCivil ? civilServicesData : servicesData
  const matchedService =
    sourceList.find((s) => s.id === page.serviceKey) || null

  const relatedPages = (page.relatedPaths || [])
    .map((p) => getSeoPageByPath(p))
    .filter(Boolean)

  const handleLinkClick = (e, targetPath) => {
    if (typeof onNavigate === 'function') {
      e.preventDefault()
      onNavigate(targetPath)
    }
  }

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
                Request a Quotation
              </a>
              <a
                href={isCivil ? '/#construction' : '/#services'}
                className="seo-btn-secondary"
                onClick={(e) =>
                  handleLinkClick(e, isCivil ? '/#construction' : '/#services')
                }
              >
                View on Homepage
              </a>
            </div>
          </div>
        </section>

        <section className="seo-page-main">
          <div className="seo-page-container">
            {matchedService ? (
              <div className="seo-overview-grid">
                <div className="seo-card-panel">
                  <h2 className="seo-section-heading">Service Scope &amp; Capabilities</h2>
                  <p className="seo-copy">{matchedService.description}</p>
                  <p className="seo-copy">
                    {isCivil
                      ? 'Executed by ADR Enterprises — Class 1 Civil Contractor in Karnataka State, serving commercial, industrial, residential, and plotted layout infrastructure projects.'
                      : 'Executed by ADR Enterprises — Class 1 Licensed Electrical Contractors (Central & State) with Karnataka Lift License, serving industrial, commercial, and infrastructure networks.'}
                  </p>
                  <ul className="seo-highlights-list">
                    {(matchedService.highlights || []).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <img
                    src={matchedService.image}
                    alt={matchedService.imageAlt}
                    className="seo-feature-img"
                  />
                </div>
              </div>
            ) : (
              <div>
                <h2 className="seo-section-heading">
                  {isCivil
                    ? 'Civil Construction & Layout Offerings'
                    : 'Electrical Contracting & Turnkey Offerings'}
                </h2>
                <p className="seo-copy">
                  {isCivil
                    ? 'ADR Enterprises holds Class 1 Civil Contractor credentials in Karnataka State, delivering turnkey RCC buildings and integrated township layout infrastructure.'
                    : 'ADR Enterprises holds Class 1 Electrical Contractor licenses (Central & State) and a Lift License in Karnataka, delivering end-to-end electrical infrastructure.'}
                </p>

                <div className="seo-cards-grid">
                  {sourceList.map((srv) => (
                    <article key={srv.id} className="seo-item-card">
                      <img
                        src={srv.image}
                        alt={srv.imageAlt}
                        className="seo-item-card-img"
                        loading="lazy"
                      />
                      <div className="seo-item-card-body">
                        <h3 className="seo-item-card-title">{srv.title}</h3>
                        <p className="seo-item-card-desc">{srv.description}</p>
                        <ul className="seo-highlights-list">
                          {(srv.highlights || []).map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            <div className="seo-card-panel" style={{ marginTop: '2rem' }}>
              <h2 className="seo-section-heading">Verified Offices &amp; Service Areas</h2>
              <p className="seo-copy">
                <strong>Head Office:</strong> 4/94 D, 1st Floor, Kanyankulam, Parvathipuram, Nagercoil, Tamil Nadu – 629003
              </p>
              <p className="seo-copy" style={{ marginBottom: 0 }}>
                <strong>Branch Office:</strong> NO.40, 4th Cross, 1st Main Rd, Anjanappa Layout, K Narayanapura, Kothanur, Bengaluru, Karnataka – 560077
              </p>
            </div>

            {relatedPages.length > 0 && (
              <div className="seo-related-box">
                <h2 className="seo-section-heading">Related Services &amp; Products</h2>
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

      <Footer onOpenPrivacy={onOpenPrivacy} onNavigate={onNavigate} />
    </div>
  )
}
