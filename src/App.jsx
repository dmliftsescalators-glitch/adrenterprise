import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutSection from './components/About/AboutSection'
import ServicesSection from './components/Services/ServicesSection'
import ProductsSection from './components/Products/ProductsSection'
import PartnershipsSection from './components/Partnerships/PartnershipsSection'
import ClientsSectorsSection from './components/ClientsSectors/ClientsSectorsSection'
import ContactSection from './components/Contact/ContactSection'
import Footer from './components/Footer/Footer'
import PrivacyPolicy from './pages/PrivacyPolicy'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  useEffect(() => {
    // Check initial hash
    if (window.location.hash === '#privacy-policy') {
      setCurrentPage('privacy')
    }

    // Listen to hash change events
    const handleHashChange = () => {
      if (window.location.hash === '#privacy-policy') {
        setCurrentPage('privacy')
      } else if (currentPage === 'privacy') {
        setCurrentPage('home')
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [currentPage])

  const openPrivacyPolicy = () => {
    setCurrentPage('privacy')
    window.location.hash = '#privacy-policy'
  }

  const backToHome = () => {
    setCurrentPage('home')
    window.location.hash = '#home'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (currentPage === 'privacy') {
    return <PrivacyPolicy onBackToHome={backToHome} />
  }

  return (
    <main>
      <Navbar />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <ProductsSection />
      <PartnershipsSection />
      <ClientsSectorsSection />
      <ContactSection />
      <Footer onOpenPrivacy={openPrivacyPolicy} />
    </main>
  )
}

export default App
