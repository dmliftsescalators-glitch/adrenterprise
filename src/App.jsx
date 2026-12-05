import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { getSeoPageByPath, getSeoPageById } from './seo/pageRegistry'

const AboutSection = lazy(() => import('./components/About/AboutSection'))
const ServicesSection = lazy(() => import('./components/Services/ServicesSection'))
const ProductsSection = lazy(() => import('./components/Products/ProductsSection'))
const PartnershipsSection = lazy(() => import('./components/Partnerships/PartnershipsSection'))
const ClientsSectorsSection = lazy(() => import('./components/ClientsSectors/ClientsSectorsSection'))
const ContactSection = lazy(() => import('./components/Contact/ContactSection'))
const Footer = lazy(() => import('./components/Footer/Footer'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const SeoServicePage = lazy(() => import('./pages/SeoServicePage'))
const SeoProductPage = lazy(() => import('./pages/SeoProductPage'))

function syncHeadMetadata(page) {
  if (!page || typeof document === 'undefined') return
  document.title = page.title
  const descEl = document.querySelector('meta[name="description"]')
  if (descEl) descEl.setAttribute('content', page.description)
  const canonEl = document.querySelector('link[rel="canonical"]')
  if (canonEl) canonEl.setAttribute('href', page.canonicalUrl)
}

function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  )
  const [currentPage, setCurrentPage] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#privacy-policy'
      ? 'privacy'
      : 'route'
  )

  const activeSeoPage = getSeoPageByPath(pathname) || getSeoPageById('home')

  useEffect(() => {
    if (currentPage !== 'privacy') {
      syncHeadMetadata(activeSeoPage)
    }
  }, [activeSeoPage, currentPage])

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#privacy-policy') {
        setCurrentPage('privacy')
      } else if (currentPage === 'privacy') {
        setCurrentPage('route')
      }
    }

    const handlePopState = () => {
      setPathname(window.location.pathname)
      if (window.location.hash === '#privacy-policy') {
        setCurrentPage('privacy')
      } else {
        setCurrentPage('route')
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      window.removeEventListener('popstate', handlePopState)
    }
  }, [currentPage])

  const navigateTo = useCallback((targetPath) => {
    if (!targetPath) return
    const [rawPath, hashPart] = targetPath.split('#')
    const cleanPath = rawPath || '/'
    setCurrentPage('route')
    setPathname(cleanPath)

    try {
      window.history.pushState(null, '', hashPart ? `${cleanPath}#${hashPart}` : cleanPath)
    } catch (err) { }

    if (hashPart) {
      setTimeout(() => {
        if (hashPart === 'construction') {
          window.dispatchEvent(new CustomEvent('switch-services-tab', { detail: 'civil' }))
        }
        const el = document.getElementById(hashPart)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      }, 60)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [])

  const openPrivacyPolicy = () => {
    setCurrentPage('privacy')
    window.location.hash = '#privacy-policy'
  }

  const backToHome = () => {
    setCurrentPage('route')
    setPathname('/')
    try {
      window.history.pushState(null, '', '/#home')
    } catch (err) { }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (currentPage === 'privacy') {
    return (
      <Suspense fallback={null}>
        <PrivacyPolicy onBackToHome={backToHome} />
      </Suspense>
    )
  }

  if (activeSeoPage && activeSeoPage.kind === 'service') {
    return (
      <Suspense fallback={null}>
        <SeoServicePage
          page={activeSeoPage}
          onNavigate={navigateTo}
          onOpenPrivacy={openPrivacyPolicy}
        />
      </Suspense>
    )
  }

  if (
    activeSeoPage &&
    (activeSeoPage.kind === 'product-index' ||
      activeSeoPage.kind === 'product-category' ||
      activeSeoPage.kind === 'product-detail')
  ) {
    return (
      <Suspense fallback={null}>
        <SeoProductPage
          page={activeSeoPage}
          onNavigate={navigateTo}
          onOpenPrivacy={openPrivacyPolicy}
        />
      </Suspense>
    )
  }

  return (
    <main>
      <Navbar />
      <Hero />
      <Suspense fallback={null}>
        <AboutSection />
        <ServicesSection />
        <ProductsSection />
        <PartnershipsSection />
        <ClientsSectorsSection />
        <ContactSection />
        <Footer onOpenPrivacy={openPrivacyPolicy} />
      </Suspense>
    </main>
  )
}

export default App
