import React, { useEffect, useRef, useState } from 'react'
import centralGovImg from '../../assets/images/sectors/central-government.webp'
import stateGovImg from '../../assets/images/sectors/state-government.webp'
import defenceImg from '../../assets/images/sectors/defence.webp'
import realEstateImg from '../../assets/images/sectors/real-estate.webp'
import industrialImg from '../../assets/images/sectors/industrial.webp'
import publicInfraImg from '../../assets/images/sectors/public-infrastructure.webp'
import './ClientsSectorsSection.css'

const CLIENT_ORGANIZATIONS = [
  {
    id: 'puravankara',
    name: 'Puravankara',
    fullName: ''
  },
  {
    id: 'godrej',
    name: 'Godrej',
    fullName: ''
  },
  {
    id: 'cpwd',
    name: 'CPWD',
    fullName: 'Central Public Works Department'
  }
]

const SECTORS = [
  {
    id: 'central-government',
    title: 'Central Government',
    description: 'Infrastructure and civil works for central government projects.',
    image: centralGovImg,
    alt: 'Central government institutional sandstone building and landscaped lawns'
  },
  {
    id: 'state-government',
    title: 'State Government',
    description: 'Civil and infrastructure development for state departments.',
    image: stateGovImg,
    alt: 'Modern state government administrative building facade and courtyard'
  },
  {
    id: 'defence',
    title: 'Defence',
    description: 'Construction and electrical infrastructure for defence-sector applications.',
    secondaryText: 'Army • Navy • Air Force',
    image: defenceImg,
    alt: 'Defence sector modular facility with perimeter security lighting'
  },
  {
    id: 'real-estate',
    title: 'Real Estate',
    description: 'Civil construction and layout development for residential and commercial projects.',
    image: realEstateImg,
    alt: 'Modern building construction and landscaped real estate layout development'
  },
  {
    id: 'industrial',
    title: 'Industrial',
    description: 'Civil, structural and electrical infrastructure for industrial facilities.',
    image: industrialImg,
    alt: 'Industrial manufacturing facility with electrical substation and steel sheds'
  },
  {
    id: 'public-infrastructure',
    title: 'Public Infrastructure',
    description: 'Development of roads, utilities and essential infrastructure.',
    image: publicInfraImg,
    alt: 'Four-lane highway development with LED street lighting, culverts and transmission towers'
  }
]

export default function ClientsSectorsSection() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.08 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="clients"
      ref={sectionRef}
      className={`clients-section ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="clients-sectors-heading"
    >
      <div className="clients-container">
        {/* Main Section Heading */}
        <header className="clients-header">
          <h2 id="clients-sectors-heading" className="clients-title">
            Our Clients &amp; Sectors We Serve
          </h2>
          <p className="clients-subtitle">
            Supporting infrastructure across government, defence, real estate and industry
          </p>
          <span className="clients-header-underline" aria-hidden="true"></span>
        </header>

        {/* Client Organizations Preview Panel (Pending Verification) */}
        <div className="client-orgs-panel">
          <div className="client-orgs-header">
            <div className="client-orgs-title-group">
              <h3 className="client-orgs-heading">
                Client Organizations &mdash; Pending Verification
              </h3>
              <span className="client-orgs-underline" aria-hidden="true"></span>
            </div>
            <p className="client-orgs-disclaimer">
              Illustrative placement &bull; Confirm actual client relationships before publishing
            </p>
          </div>

          <div className="client-orgs-grid" role="list" aria-label="Client organizations pending verification">
            {CLIENT_ORGANIZATIONS.map((org) => (
              <div key={org.id} className="client-org-card" role="listitem">
                <span className="client-org-name">{org.name}</span>
                {org.fullName && (
                  <span className="client-org-fullname">{org.fullName}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sectors We Serve Area */}
        <div className="sectors-area">
          <div className="sectors-header">
            <h3 className="sectors-heading">Sectors We Serve</h3>
            <span className="sectors-underline" aria-hidden="true"></span>
          </div>

          <div className="sectors-grid">
            {SECTORS.map((sector, idx) => (
              <article
                key={sector.id}
                className="sector-card"
                style={{ '--stagger-idx': idx }}
              >
                <div className="sector-card-img-wrap">
                  <img
                    src={sector.image}
                    alt={sector.alt}
                    className="sector-card-img"
                    loading="lazy"
                  />
                </div>
                <div className="sector-card-body">
                  <h4 className="sector-card-title">{sector.title}</h4>
                  <span className="sector-card-accent" aria-hidden="true"></span>
                  <p className="sector-card-desc">{sector.description}</p>
                  {sector.secondaryText && (
                    <p className="sector-card-meta">{sector.secondaryText}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
