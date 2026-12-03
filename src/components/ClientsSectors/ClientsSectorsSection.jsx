import React, { useEffect, useRef, useState } from 'react'
import bgCivilImg from '../../assets/images/clients/bg-civil-construction.webp'
import bgElectricalImg from '../../assets/images/clients/bg-electrical-infra.webp'
import cpwdImg from '../../assets/images/clients/cpwd-building.webp'
import nhaiImg from '../../assets/images/clients/nhai-highway.webp'
import centralGovImg from '../../assets/images/clients/central-government.webp'
import stateGovImg from '../../assets/images/clients/state-government.webp'
import defenceEstImg from '../../assets/images/clients/defence-establishments.webp'
import indianArmyImg from '../../assets/images/clients/indian-army.webp'
import indianNavyImg from '../../assets/images/clients/indian-navy.webp'
import indianAirForceImg from '../../assets/images/clients/indian-air-force.webp'
import realEstateImg from '../../assets/images/sectors/real-estate.webp'
import industrialImg from '../../assets/images/sectors/industrial.webp'
import publicInfraImg from '../../assets/images/sectors/public-infrastructure.webp'
import './ClientsSectorsSection.css'

const CLIENT_FEATURES = [
  {
    id: 'cpwd',
    acronym: 'CPWD',
    fullName: 'Central Public Works Department',
    image: cpwdImg,
    alt: 'Indian public institutional sandstone building with colonnades and landscaped grounds'
  },
  {
    id: 'nhai',
    acronym: 'NHAI',
    fullName: 'National Highways Authority of India',
    image: nhaiImg,
    alt: 'Elevated multi-lane Indian national highway with median landscaping and dual-arm street lighting'
  }
]

const GOVERNMENT_DEFENCE_CARDS = [
  {
    id: 'central-government',
    line1: 'Central',
    line2: 'Government',
    image: centralGovImg,
    alt: 'Monumental central government administrative sandstone complex with classical central dome'
  },
  {
    id: 'state-governments',
    line1: 'State',
    line2: 'Governments',
    image: stateGovImg,
    alt: 'Classical granite state legislative assembly building with grand colonnades and landscaped lawns'
  },
  {
    id: 'defence-establishments',
    line1: 'Defence',
    line2: 'Establishments',
    image: defenceEstImg,
    alt: 'Strategic defence radar and satellite communication facility at golden hour'
  },
  {
    id: 'indian-army',
    line1: 'Indian',
    line2: 'Army',
    image: indianArmyImg,
    alt: 'Representative main battle tank operating across arid field terrain'
  },
  {
    id: 'indian-navy',
    line1: 'Indian',
    line2: 'Navy',
    image: indianNavyImg,
    alt: 'Representative naval destroyer warship sailing across open ocean waters'
  },
  {
    id: 'indian-air-force',
    line1: 'Indian',
    line2: 'Air Force',
    image: indianAirForceImg,
    alt: 'Representative supersonic multirole fighter aircraft ascending in clear sky'
  }
]

const ADDITIONAL_SECTORS = [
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
      { threshold: 0.06 }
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
      {/* Top Cinematic Heading Banner */}
      <div className="clients-hero-banner">
        <div className="clients-banner-bg-left" aria-hidden="true">
          <img src={bgCivilImg} alt="" className="clients-banner-img" loading="lazy" />
        </div>
        <div className="clients-banner-bg-right" aria-hidden="true">
          <img src={bgElectricalImg} alt="" className="clients-banner-img" loading="lazy" />
        </div>
        <div className="clients-banner-center-wash" aria-hidden="true"></div>
        <span className="clients-banner-corner-tl" aria-hidden="true"></span>
        <span className="clients-banner-corner-br" aria-hidden="true"></span>

        <header className="clients-header">
          <h2 id="clients-sectors-heading" className="clients-title">
            <span className="clients-title-navy">Our Clients &amp;</span>
            <span className="clients-title-orange">Sectors We Serve</span>
          </h2>
          <div className="clients-subtitle-row">
            <span className="clients-subtitle-line" aria-hidden="true"></span>
            <p className="clients-subtitle">Civil &bull; Electrical &bull; Infrastructure</p>
            <span className="clients-subtitle-line" aria-hidden="true"></span>
          </div>
        </header>
      </div>

      <div className="clients-container">
        {/* Client Organizations Ribbon + Two Side-by-Side Feature Cards */}
        <div className="clients-ribbon-row clients-ribbon-row--clients">
          <div className="clients-ribbon">
            <span className="clients-ribbon-accent clients-ribbon-accent--left" aria-hidden="true"></span>
            <h3 className="clients-ribbon-text">Client Organizations</h3>
            <span className="clients-ribbon-accent clients-ribbon-accent--right" aria-hidden="true"></span>
          </div>
        </div>

        <div className="client-features-grid" role="list" aria-label="Featured Client Organizations">
          {CLIENT_FEATURES.map((org, idx) => (
            <article
              key={org.id}
              className="client-feature-card"
              style={{ '--stagger-idx': idx }}
              role="listitem"
            >
              <div className="client-feature-media">
                <img
                  src={org.image}
                  alt={org.alt}
                  className="client-feature-img"
                  loading="lazy"
                />
                <div className="client-feature-fade" aria-hidden="true"></div>
              </div>
              <div className="client-feature-content">
                <h4 className="client-feature-acronym">{org.acronym}</h4>
                <span className="client-feature-rule" aria-hidden="true"></span>
                <p className="client-feature-fullname">{org.fullName}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Government & Defence Ribbon with Flanked Lines + Six Image Cards */}
        <div className="clients-ribbon-row clients-ribbon-row--gov">
          <span className="clients-ribbon-wing" aria-hidden="true"></span>
          <div className="clients-ribbon">
            <span className="clients-ribbon-accent clients-ribbon-accent--left" aria-hidden="true"></span>
            <h3 className="clients-ribbon-text">Government &amp; Defence</h3>
            <span className="clients-ribbon-accent clients-ribbon-accent--right" aria-hidden="true"></span>
          </div>
          <span className="clients-ribbon-wing" aria-hidden="true"></span>
        </div>

        <div className="gov-defence-grid" role="list" aria-label="Government and Defence Sectors">
          {GOVERNMENT_DEFENCE_CARDS.map((card, idx) => (
            <article
              key={card.id}
              className="gov-defence-card"
              style={{ '--stagger-idx': idx }}
              role="listitem"
            >
              <div className="gov-defence-img-box">
                <img
                  src={card.image}
                  alt={card.alt}
                  className="gov-defence-img"
                  loading="lazy"
                />
              </div>
              <div className="gov-defence-title-bar">
                <h4 className="gov-defence-card-title">
                  <span>{card.line1}</span>
                  <span>{card.line2}</span>
                </h4>
              </div>
            </article>
          ))}
        </div>

        {/* Compact Continuation: Real Estate, Industrial & Public Infrastructure Sectors */}
        <div className="additional-sectors-wrap" aria-label="Additional Sectors We Serve">
          <div className="additional-sectors-header">
            <span className="additional-sectors-line" aria-hidden="true"></span>
            <h3 className="additional-sectors-heading">Core Infrastructure &amp; Industry Sectors</h3>
            <span className="additional-sectors-line" aria-hidden="true"></span>
          </div>
          <div className="additional-sectors-grid">
            {ADDITIONAL_SECTORS.map((sector, idx) => (
              <article
                key={sector.id}
                className="additional-sector-card"
                style={{ '--stagger-idx': idx }}
              >
                <div className="additional-sector-img-wrap">
                  <img
                    src={sector.image}
                    alt={sector.alt}
                    className="additional-sector-img"
                    loading="lazy"
                  />
                </div>
                <div className="additional-sector-body">
                  <h4 className="additional-sector-title">{sector.title}</h4>
                  <span className="additional-sector-accent" aria-hidden="true"></span>
                  <p className="additional-sector-desc">{sector.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
