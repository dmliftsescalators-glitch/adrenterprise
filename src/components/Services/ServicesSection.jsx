import React, { useState, useEffect } from 'react'
import ServiceCard from './ServiceCard'
import { servicesData, civilServicesData } from './servicesData'
import './Services.css'

export default function ServicesSection() {
  const [activeDivision, setActiveDivision] = useState('electrical')

  useEffect(() => {
    // Check initial hash
    if (
      window.location.hash === '#construction' ||
      window.location.hash === '#civil-construction'
    ) {
      setActiveDivision('civil')
    }

    const handleSwitchTab = (e) => {
      if (e.detail === 'civil' || e.detail === 'electrical') {
        setActiveDivision(e.detail)
      }
    }

    const handleHash = () => {
      if (
        window.location.hash === '#construction' ||
        window.location.hash === '#civil-construction'
      ) {
        setActiveDivision('civil')
      } else if (window.location.hash === '#services') {
        setActiveDivision('electrical')
      }
    }

    window.addEventListener('switch-services-tab', handleSwitchTab)
    window.addEventListener('hashchange', handleHash)
    return () => {
      window.removeEventListener('switch-services-tab', handleSwitchTab)
      window.removeEventListener('hashchange', handleHash)
    }
  }, [])

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('adr-service-context', {
        detail: { division: activeDivision },
      })
    )
  }, [activeDivision])

  const currentServices = activeDivision === 'civil' ? civilServicesData : servicesData

  return (
    <section className="services-section" id="services">
      {/* Anchor target for Civil Construction navigation */}
      <div id="construction" className="services-anchor-target" aria-hidden="true"></div>

      <div className="services-container">
        {/* Section Header */}
        <div className="services-header">
          <div className="services-badge">
            <span className="services-badge-line" aria-hidden="true"></span>
            <span className="services-badge-text">
              {activeDivision === 'civil' ? 'CIVIL & INFRASTRUCTURE' : 'ELECTRICAL SERVICES'}
            </span>
            <span className="services-badge-line" aria-hidden="true"></span>
          </div>

          <h2 className="services-title">
            {activeDivision === 'civil'
              ? 'Civil Construction & Layout Development'
              : 'Comprehensive Electrical Services'}
          </h2>

          <p className="services-description">
            {activeDivision === 'civil'
              ? 'Class 1 licensed civil engineering, turnkey commercial & residential building construction, and plotted township layout infrastructure.'
              : 'Class 1 licensed electrical contracting for industrial, commercial and infrastructure projects—covering transformers, HT panels, cable laying and street lighting.'}
          </p>
          <a
            href={activeDivision === 'civil' ? '/services/civil-construction/' : '/services/electrical-contracting/'}
            style={{
              display: 'inline-block',
              marginTop: '0.6rem',
              fontSize: '0.88rem',
              fontWeight: 600,
              color: '#FF6500',
              textDecoration: 'none',
            }}
          >
            {activeDivision === 'civil'
              ? 'Explore Civil Construction Page →'
              : 'Explore Electrical Contracting Page →'}
          </a>

          {/* Division Switcher Pills */}
          <div className="services-division-pills" role="tablist" aria-label="Services Divisions">
            <button
              type="button"
              role="tab"
              aria-selected={activeDivision === 'electrical'}
              className={`services-pill-btn ${activeDivision === 'electrical' ? 'active' : ''}`}
              onClick={() => setActiveDivision('electrical')}
            >
              <span>Electrical Infrastructure</span>
              <span className="pill-count">4</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeDivision === 'civil'}
              className={`services-pill-btn ${activeDivision === 'civil' ? 'active' : ''}`}
              onClick={() => setActiveDivision('civil')}
            >
              <span>Civil Construction &amp; Layout</span>
              <span className="pill-count">2</span>
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className={`services-grid ${activeDivision === 'civil' ? 'services-grid-civil' : ''}`}>
          {currentServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
