import React, { useState, useEffect, useRef } from 'react'
import Logo from './Logo'
import SlideCommit from './common/SlideCommit/SlideCommit'
import './Navbar.css'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'services', label: 'Our Services', href: '#services' },
  { id: 'products', label: 'Our Products', href: '#products' },
  { id: 'partnerships', label: 'Our Partnerships', href: '#partnerships' },
  { id: 'clients', label: 'Our Clients', href: '#clients' },
  { id: 'contact', label: 'Contact', href: '#contact' }
]

export default function Navbar({ onNavigate, isSubpage = false }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const headerRef = useRef(null)

  useEffect(() => {
    const headerEl = headerRef.current
    if (!headerEl) return

    const syncHeaderHeight = () => {
      const h = Math.ceil(headerEl.getBoundingClientRect().height)
      if (h > 0) {
        document.documentElement.style.setProperty('--header-height', `${h}px`)
      }
    }

    syncHeaderHeight()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncHeaderHeight) : null
    if (ro) ro.observe(headerEl)
    window.addEventListener('resize', syncHeaderHeight)

    return () => {
      if (ro) ro.disconnect()
      window.removeEventListener('resize', syncHeaderHeight)
    }
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  const handleNavClick = (e, targetId) => {
    e.preventDefault()
    closeMobileMenu()
    setActiveSection(targetId)
    if (isSubpage && typeof onNavigate === 'function') {
      onNavigate(targetId === 'home' ? '/' : `/#${targetId}`)
      return
    }
    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      try { window.history.pushState(null, '', '#home') } catch (err) {}
      return
    }
    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      try { window.history.pushState(null, '', `#${targetId}`) } catch (err) {}
    }
  }

  // Active section scroll spy
  useEffect(() => {
    const sectionIds = ['home', 'about', 'services', 'products', 'partnerships', 'clients', 'contact']
    const handleScroll = () => {
      const headerHeight = headerRef.current
        ? Math.ceil(headerRef.current.getBoundingClientRect().height)
        : 140
      const scrollY = window.scrollY + headerHeight + 32
      let current = 'home'

      for (let i = 0; i < sectionIds.length; i++) {
        const id = sectionIds[i]
        const el = document.getElementById(id)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollY >= top && scrollY < top + height) {
            current = id
            break
          }
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isOverDarkSection = activeSection === 'home' || activeSection === 'about'

  return (
    <header ref={headerRef} className={`navbar-header ${isOverDarkSection ? 'over-dark' : 'over-light'}`}>
      <div className="navbar-inner">
        {/* Left: Standalone ADR Enterprises Logo (Outside Navigation Pill) */}
        <a
          href="#home"
          className="nav-brand-link"
          onClick={(e) => handleNavClick(e, 'home')}
          aria-label="ADR Enterprises Home"
        >
          <Logo />
        </a>

        {/* Right: Dark Navy Rounded Navigation Pill */}
        <nav className="navbar" aria-label="Main Navigation">
          {/* Desktop Navigation Links */}
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="nav-item">
                <a
                  href={item.href}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <span className="active-indicator" aria-hidden="true"></span>
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Right CTA: Slide for Quote */}
          <div className="nav-actions">
            <SlideCommit
              label="Slide for Quote"
              doneLabel="Opening..."
              onConfirm={() => {
                return new Promise((resolve) => {
                  window.dispatchEvent(
                    new CustomEvent('adr-prepare-enquiry', {
                      detail: {
                        enquiryType: 'quotation_request',
                        enquirySource: 'navbar_slide_for_quote',
                      },
                    })
                  )
                  const el = document.getElementById('contact')
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  } else if (isSubpage && typeof onNavigate === 'function') {
                    onNavigate('/#contact')
                  }
                  setTimeout(resolve, 600)
                })
              }}
              trackColor="rgba(3, 29, 66, 0.95)"
              handleColor="#FF6500"
              successColor="#16A34A"
              width={185}
              height={42}
              radius={21}
              speed={55}
              className="nav-slide-btn"
            />
          </div>

          {/* Mobile Menu Hamburger Toggle */}
          <button
            type="button"
            className={`nav-hamburger ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={toggleMobileMenu}
            aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </nav>

        {/* Mobile Dropdown Drawer */}
        <div
          id="mobile-nav-drawer"
          className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}
          aria-hidden={!isMobileMenuOpen}
        >
          <ul className="mobile-nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-nav-action">
            <SlideCommit
              label="Slide for Quote"
              doneLabel="Opening..."
              onConfirm={() => {
                return new Promise((resolve) => {
                  closeMobileMenu()
                  window.dispatchEvent(
                    new CustomEvent('adr-prepare-enquiry', {
                      detail: {
                        enquiryType: 'quotation_request',
                        enquirySource: 'navbar_slide_for_quote',
                      },
                    })
                  )
                  const el = document.getElementById('contact')
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  } else if (isSubpage && typeof onNavigate === 'function') {
                    onNavigate('/#contact')
                  }
                  setTimeout(resolve, 600)
                })
              }}
              trackColor="#062B59"
              handleColor="#FF6500"
              successColor="#16A34A"
              width={260}
              height={50}
              radius={25}
              speed={55}
              className="mobile-slide-btn"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
