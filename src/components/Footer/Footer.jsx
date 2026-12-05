import React from 'react'
import SlideCommit from '../common/SlideCommit/SlideCommit'
import streetLightingImg from '../../assets/images/service-street-lighting.jpg'
import cableLayingImg from '../../assets/images/service-cable-laying.jpg'
import civilConstructionImg from '../../assets/images/service-building-construction.jpg'
import layoutDevImg from '../../assets/images/service-layout-development.jpg'
import './Footer.css'

export default function Footer({ onOpenPrivacy }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePrivacyClick = (e) => {
    e.preventDefault()
    if (typeof onOpenPrivacy === 'function') {
      onOpenPrivacy()
    } else {
      window.location.hash = '#privacy-policy'
    }
  }

  const handleTermsClick = (e) => {
    e.preventDefault()
    if (typeof onOpenPrivacy === 'function') {
      onOpenPrivacy()
    } else {
      window.location.hash = '#privacy-policy'
    }
  }

  return (
    <footer className="adr-footer">
      {/* =========================================================================
          1. PRE-FOOTER CTA SECTION (Warm Ivory Background & 3 Showcase Cards)
          ========================================================================= */}
      <section className="footer-pre-cta">
        <div className="pre-cta-container">
          {/* Left: Heading, Subtitle & Action Button */}
          <div className="pre-cta-content">
            <div className="pre-cta-title-wrap">
              <span className="pre-cta-accent-bar" aria-hidden="true"></span>
              <h2 className="pre-cta-title">
                Powering What<br />
                Comes <span className="title-orange">Next.</span>
              </h2>
            </div>

            <p className="pre-cta-subtitle">
              Electrical products and infrastructure solutions for every project.
            </p>

            <div className="pre-cta-slide-wrap">
              <SlideCommit
                label="Slide for Let's Talk"
                doneLabel="Connecting..."
                onConfirm={() => {
                  return new Promise((resolve) => {
                    window.dispatchEvent(
                      new CustomEvent('adr-prepare-enquiry', {
                        detail: {
                          enquiryType: 'general_enquiry',
                          enquirySource: 'footer_slide_cta',
                        },
                      })
                    )
                    const el = document.getElementById('contact')
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }
                    setTimeout(resolve, 600)
                  })
                }}
                trackColor="#062B59"
                handleColor="#FF6500"
                successColor="#16A34A"
                width={260}
                height={52}
                radius={26}
                speed={55}
                className="pre-cta-slide-btn"
              />
            </div>
          </div>

          {/* Right: 5 Showcase Photography Cards */}
          <div className="pre-cta-gallery">
            <div className="pre-cta-card">
              <img
                src={streetLightingImg}
                alt="Modern Street Lighting along roadway"
                loading="lazy"
              />
            </div>
            <div className="pre-cta-card">
              <img
                src="/images/products/panels/ht-lt-panel.jpg"
                alt="HT LT Electrical Panels and Switchgear"
                loading="lazy"
              />
            </div>
            <div className="pre-cta-card">
              <img
                src={cableLayingImg}
                alt="Heavy Duty Electrical Cable Reels and Coils"
                loading="lazy"
              />
            </div>
            <div className="pre-cta-card">
              <img
                src={civilConstructionImg}
                alt="Civil Construction and Building Infrastructure"
                loading="lazy"
              />
            </div>
            <div className="pre-cta-card">
              <img
                src={layoutDevImg}
                alt="Layout Development and Residential Infrastructure"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. MAIN FOOTER (Deep Navy Background with Wave Top Edge & Tech Traces)
          ========================================================================= */}
      <section className="footer-main-section">
        {/* Organic Curved Wave Transition from Warm Ivory to Deep Navy */}
        <div className="footer-wave-wrap" aria-hidden="true">
          <svg
            className="footer-wave-svg"
            viewBox="0 0 1440 60"
            preserveAspectRatio="none"
          >
            <path
              d="M 0,60 C 50,60 100,0 180,0 L 1440,0 L 1440,60 L 0,60 Z"
              fill="#011E40"
            />
          </svg>
        </div>

        {/* Subtle Circuit Tech Graphic (Right background) */}
        <div className="footer-circuit-layer" aria-hidden="true">
          <svg
            className="footer-circuit-svg"
            viewBox="0 0 460 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 50,220 L 120,220 L 160,180 L 320,180 L 360,140 L 440,140"
              stroke="#2E6DB4"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M 160,180 L 160,120 L 220,60 L 380,60 L 410,30 L 450,30"
              stroke="#2E6DB4"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M 280,240 L 340,240 L 380,200 L 440,200"
              stroke="#2E6DB4"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="50" cy="220" r="4" fill="#011E40" stroke="#FF6500" strokeWidth="1.5" />
            <circle cx="160" cy="180" r="3.5" fill="#2E6DB4" />
            <circle cx="360" cy="140" r="3.5" fill="#2E6DB4" />
            <circle cx="440" cy="140" r="4" fill="#011E40" stroke="#2E6DB4" strokeWidth="1.5" />
            <circle cx="220" cy="60" r="3.5" fill="#2E6DB4" />
            <circle cx="380" cy="60" r="3.5" fill="#2E6DB4" />
            <circle cx="450" cy="30" r="4" fill="#011E40" stroke="#FF6500" strokeWidth="1.5" />
            <circle cx="280" cy="240" r="3.5" fill="#2E6DB4" />
            <circle cx="440" cy="200" r="4" fill="#011E40" stroke="#2E6DB4" strokeWidth="1.5" />
          </svg>
        </div>

        {/* 3 Main Grid Columns with Vertical Separator Lines */}
        <div className="footer-main-container">
          {/* Column 1: Brand Logo & Mission */}
          <div className="footer-col footer-col-brand">
            <div className="footer-brand-logo">
              <img
                src="/images/adr-official-logo.png"
                alt="ADR Enterprises Logo"
                className="footer-logo-img"
                loading="lazy"
              />
            </div>

            <div className="footer-brand-divider" aria-hidden="true"></div>

            <p className="footer-brand-text">
              A trusted partner for reliable electrical products and end-to-end infrastructure solutions across diverse projects.
            </p>
          </div>

          {/* Vertical Divider 1 */}
          <div className="footer-vertical-line" aria-hidden="true"></div>

          {/* Column 2: Navigation Links (2 Sub-Columns) */}
          <div className="footer-col footer-col-nav">
            <div className="footer-nav-subcol">
              <a
                href="#home"
                className="footer-nav-link"
                onClick={(e) => {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                  try { window.history.pushState(null, '', '#home') } catch (err) {}
                }}
              >
                Home
              </a>
              <a
                href="#about"
                className="footer-nav-link"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  try { window.history.pushState(null, '', '#about') } catch (err) {}
                }}
              >
                About Us
              </a>
              <a
                href="#services"
                className="footer-nav-link"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  try { window.history.pushState(null, '', '#services') } catch (err) {}
                }}
              >
                Our Services
              </a>
            </div>

            <div className="footer-nav-subcol">
              <a
                href="#products"
                className="footer-nav-link"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  try { window.history.pushState(null, '', '#products') } catch (err) {}
                }}
              >
                Our Products
              </a>
              <a
                href="#partnerships"
                className="footer-nav-link"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('partnerships')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  try { window.history.pushState(null, '', '#partnerships') } catch (err) {}
                }}
              >
                Our Partnerships
              </a>
              <a
                href="#contact"
                className="footer-nav-link"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  try { window.history.pushState(null, '', '#contact') } catch (err) {}
                }}
              >
                Contact
              </a>
            </div>
          </div>

          {/* Vertical Divider 2 */}
          <div className="footer-vertical-line" aria-hidden="true"></div>

          {/* Column 3: Contact ADR Enterprises */}
          <div className="footer-col footer-col-contact">
            <h3 className="footer-contact-title">Contact ADR Enterprises</h3>

            <div className="footer-contact-list">
              {/* Head Office Location */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=ADR+Enterprises+Parvathipuram+Nagercoil+Kanniyakumari+Tamil+Nadu+629003"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-row footer-contact-interactive"
                title="Get directions to Head Office in Google Maps"
              >
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="contact-label">
                  <span className="footer-office-type">Head Office</span>
                  Parvathipuram, Nagercoil, Tamil Nadu &ndash; 629003
                </span>
              </a>

              {/* Branch Office Location */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=No.+40,+4th+Cross,+1st+Main+Rd,+Anjanappa+Layout,+K+Narayanapura,+Kothanur,+Bengaluru+-+560077"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-row footer-contact-interactive"
                title="Get directions to Branch Office in Google Maps"
              >
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="contact-label">
                  <span className="footer-office-type">Branch Office</span>
                  NO.40, 4th Cross, 1st Main Rd, Anjanappa Layout, K Narayanapura, Kothanur, Bengaluru &ndash; 560077
                </span>
              </a>

              {/* Emails */}
              <a
                href="mailto:project.adrenterprise@gmail.com"
                className="footer-contact-row footer-contact-interactive"
                title="Send Project Email"
              >
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span className="contact-label">project.adrenterprise@gmail.com</span>
              </a>

              <a
                href="mailto:salesadrenterprises@gmail.com"
                className="footer-contact-row footer-contact-interactive"
                title="Send Sales Email"
              >
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span className="contact-label">salesadrenterprises@gmail.com</span>
              </a>

              {/* Phone */}
              <a
                href="tel:+916361105490"
                className="footer-contact-row footer-contact-interactive"
                title="Call ADR Enterprises"
              >
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="contact-label">+91 6361105490</span>
              </a>
            </div>
          </div>
        </div>

        {/* =========================================================================
            3. SUB-FOOTER BOTTOM BAR (Orange Separator Line & Back to Top)
            ========================================================================= */}
        <div className="footer-bottom-bar">
          <div className="footer-bottom-container">
            {/* Left: Copyright */}
            <p className="footer-copyright">
              &copy; 2026 ADR Enterprises
            </p>

            {/* Right: Legal Links & Circular Back to Top Button */}
            <div className="footer-bottom-actions">
              <a
                href="#privacy-policy"
                onClick={handlePrivacyClick}
                className="footer-legal-link"
              >
                Privacy Policy
              </a>
              <span className="footer-legal-dot" aria-hidden="true">&bull;</span>
              <a
                href="#privacy-policy"
                onClick={handleTermsClick}
                className="footer-legal-link"
              >
                Terms of Use
              </a>

              <button
                type="button"
                className="footer-btn-top"
                onClick={scrollToTop}
                aria-label="Scroll to top of page"
                title="Back to Top"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="19" x2="12" y2="5" />
                  <polyline points="5 12 12 5 19 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
    </footer>
  )
}
