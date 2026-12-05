import React, { useState, useRef } from 'react'
import {
  IconTransformer,
  IconHTPanels,
  IconStreetLight,
  IconStreetLightPoles,
  IconLift,
  IconCableLaying,
  IconPoleErection,
  IconBuilding,
  IconLayout,
  IconArrowRight,
  IconReturnBack,
  IconHighlightCheck
} from './ServicesIcons'

export default function ServiceCard({ service }) {
  const [isFlipped, setIsFlipped] = useState(false)
  const detailsBtnRef = useRef(null)
  const backBtnRef = useRef(null)

  const handleFlip = () => {
    setIsFlipped(true)
    // Shift keyboard focus to Back button after flip animation completes
    setTimeout(() => {
      backBtnRef.current?.focus()
    }, 300)
  }

  const handleUnflip = () => {
    setIsFlipped(false)
    // Return keyboard focus to Details button after flipping back
    setTimeout(() => {
      detailsBtnRef.current?.focus()
    }, 300)
  }

  const renderIcon = (type) => {
    switch (type) {
      case 'transformer':
        return <IconTransformer className="card-service-icon" />
      case 'ht-panels':
        return <IconHTPanels className="card-service-icon" />
      case 'cable-laying':
        return <IconCableLaying className="card-service-icon" />
      case 'street-lighting-poles':
        return <IconStreetLightPoles className="card-service-icon" />
      case 'street-lighting':
        return <IconStreetLight className="card-service-icon" />
      case 'pole-erection':
        return <IconPoleErection className="card-service-icon" />
      case 'lift':
        return <IconLift className="card-service-icon" />
      case 'building':
        return <IconBuilding className="card-service-icon" />
      case 'layout':
        return <IconLayout className="card-service-icon" />
      default:
        return <IconTransformer className="card-service-icon" />
    }
  }

  return (
    <div
      className={`service-card-wrapper ${isFlipped ? 'is-flipped' : ''}`}
      role="region"
      aria-label={`${service.title} card`}
    >
      <div className="service-card-inner">
        {/* FRONT FACE */}
        <div
          className="service-card-face service-card-front"
          aria-hidden={isFlipped}
        >
          <div className="card-image-box">
            <img
              src={service.image}
              alt={service.imageAlt}
              className="card-photo"
              loading="lazy"
              decoding="async"
            />
            {/* Navy gradient overlay near the bottom */}
            <div className="card-front-gradient" aria-hidden="true"></div>
          </div>

          <div className="card-front-content">
            <div className="card-front-header">
              <div className="card-icon-pill">
                {renderIcon(service.iconType)}
              </div>
              <h3 className="card-title-front">{service.title}</h3>
            </div>

            <button
              ref={detailsBtnRef}
              type="button"
              className="btn-card-details"
              onClick={handleFlip}
              tabIndex={isFlipped ? -1 : 0}
              aria-label={`View details for ${service.title}`}
            >
              <span>Details</span>
              <IconArrowRight className="btn-details-arrow" />
            </button>
          </div>

          {/* Subtle orange accent along the bottom edge */}
          <div className="card-bottom-accent" aria-hidden="true"></div>
        </div>

        {/* BACK FACE */}
        <div
          className="service-card-face service-card-back"
          aria-hidden={!isFlipped}
        >
          <div className="card-back-header">
            <div className="card-icon-pill back">
              {renderIcon(service.iconType)}
            </div>
            <h3 className="card-title-back">{service.title}</h3>
          </div>

          <p className="card-description-back">{service.description}</p>

          <ul className="card-highlights-list" aria-label="Key Service Highlights">
            {service.highlights.map((highlight, index) => (
              <li key={index} className="card-highlight-item">
                <IconHighlightCheck className="highlight-check-icon" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="card-back-action">
            <button
              ref={backBtnRef}
              type="button"
              className="btn-card-back"
              onClick={handleUnflip}
              tabIndex={isFlipped ? 0 : -1}
              aria-label={`Back to front of ${service.title}`}
            >
              <span>Back</span>
              <IconReturnBack className="btn-back-icon" />
            </button>
          </div>

          {/* Subtle orange accent along the bottom edge */}
          <div className="card-bottom-accent back" aria-hidden="true"></div>
        </div>
      </div>
    </div>
  )
}
