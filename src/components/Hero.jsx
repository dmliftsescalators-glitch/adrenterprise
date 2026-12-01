import React from 'react'
import heroCombinedWebp from '../assets/images/hero-combined-bg.webp'
import heroCombinedBg from '../assets/images/hero-combined-bg.jpg'
import heroMobileWebp from '../assets/images/hero-combined-mobile.webp'
import heroMobileBg from '../assets/images/hero-combined-mobile.jpg'
import './Hero.css'

export default function Hero() {
  const handleNavigate = (e, targetId) => {
    e.preventDefault()

    // Notify services section to activate the matching division
    if (targetId === 'construction') {
      window.dispatchEvent(new CustomEvent('switch-services-tab', { detail: 'civil' }))
    } else if (targetId === 'services') {
      window.dispatchEvent(new CustomEvent('switch-services-tab', { detail: 'electrical' }))
    }

    // Smooth scroll to the target section
    const targetElement =
      document.getElementById(targetId) || document.getElementById('services')

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
      try {
        window.history.pushState(null, '', `#${targetId}`)
      } catch (err) {}
    }
  }

  return (
    <section className="hero-section" id="home">
      {/* Background Media & Cinematic Overlays */}
      <div className="hero-bg-container" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet={heroMobileWebp} type="image/webp" />
          <source media="(max-width: 767px)" srcSet={heroMobileBg} type="image/jpeg" />
          <source srcSet={heroCombinedWebp} type="image/webp" />
          <source srcSet={heroCombinedBg} type="image/jpeg" />
          <img
            src={heroCombinedBg}
            alt="ADR Enterprises Civil Construction, Layout Development and Electrical Infrastructure"
            className="hero-bg-img"
            decoding="sync"
            fetchPriority="high"
          />
        </picture>

        {/* Cinematic directional gradient overlays preserving scene visibility */}
        <div className="hero-overlay-sky-contrast" aria-hidden="true"></div>
        <div className="hero-overlay-ambient" aria-hidden="true"></div>
        <div className="hero-overlay-edge-vignette" aria-hidden="true"></div>
      </div>

      {/* Hero Content Wrapper — Positioned Safely in the Upper-Left Sky Region */}
      <div className="hero-content-wrapper">
        <div className="hero-text-block">
          {/* Main Hero Heading */}
          <h1 className="hero-heading">
            <span className="hero-heading-line line-white">BUILDING SPACES.</span>
            <span className="hero-heading-line line-copper">POWERING PROGRESS.</span>
          </h1>

          {/* Supporting Text */}
          <p className="hero-supporting-text">
            Civil Construction • Layout Development • Electrical Infrastructure
          </p>

          {/* Hero Action Buttons */}
          <div className="hero-buttons-group">
            <a
              href="#construction"
              className="hero-btn hero-btn-civil"
              onClick={(e) => handleNavigate(e, 'construction')}
              aria-label="Explore Civil Works and Layout Development"
            >
              <span>Explore Civil Works</span>
              <svg
                className="hero-btn-arrow"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M4.167 10h11.666m0 0l-4.166-4.167m4.166 4.167l-4.166 4.167"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <a
              href="#services"
              className="hero-btn hero-btn-electrical"
              onClick={(e) => handleNavigate(e, 'services')}
              aria-label="Explore Electrical Infrastructure Offerings"
            >
              <span>Explore Electrical Works</span>
              <svg
                className="hero-btn-arrow"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M4.167 10h11.666m0 0l-4.166-4.167m4.166 4.167l-4.166 4.167"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
