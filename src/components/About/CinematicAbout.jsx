import React, { useState, useEffect, useRef } from 'react'
import StreetlightScene from './StreetlightScene'
import ElectricalSwitch from './ElectricalSwitch'
import {
  IconAwardBadge,
  IconElevator,
  IconHardhat,
  IconPackage,
  IconCrossedTools,
  IconHandshake
} from './AboutIcons'
import './CinematicAbout.css'

export default function CinematicAbout() {
  const [stage, setStage] = useState('idle')
  const [isSwitchedOn, setIsSwitchedOn] = useState(false)
  const [activeLamps, setActiveLamps] = useState([])
  const [revealedItems, setRevealedItems] = useState({})
  const timersRef = useRef([])

  const clearAllTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t))
    timersRef.current = []
  }

  // Clean up timers on unmount
  useEffect(() => {
    return () => clearAllTimers()
  }, [])

  // Skip Animation immediately shows fully illuminated scene
  const skipToComplete = () => {
    clearAllTimers()
    setIsSwitchedOn(true)
    setStage('complete')
    setActiveLamps([1, 2, 3, 4, 5, 6, 7])
    setRevealedItems({
      eyebrow: true,
      headline: true,
      p1: true,
      p2: true,
      p3: true,
      p4: true,
      p5: true,
      credsHeader: true,
      cred1: true,
      cred2: true,
      cred3: true,
      strengthsHeader: true,
      strength1: true,
      strength2: true,
      strength3: true
    })
  }

  // Turn OFF function (resets switch, extinguishes streetlights, and completely hides about content)
  const turnOff = () => {
    clearAllTimers()
    setIsSwitchedOn(false)
    setStage('idle')
    setActiveLamps([])
    setRevealedItems({})
  }

  // Turn ON sequence with choreographed streetlight and content reveals
  const turnOn = () => {
    clearAllTimers()
    setIsSwitchedOn(true)
    setStage('switching')

    const schedule = (fn, delay) => {
      const id = setTimeout(fn, delay)
      timersRef.current.push(id)
    }

    // 1. Streetlight ignition sequence (200ms - 1420ms)
    schedule(() => {
      setStage('lighting')
      setActiveLamps([1])
    }, 200)

    schedule(() => setActiveLamps((prev) => [...prev, 2]), 420)
    schedule(() => setActiveLamps((prev) => [...prev, 3]), 640)
    schedule(() => setActiveLamps((prev) => [...prev, 4]), 850)
    schedule(() => setActiveLamps((prev) => [...prev, 5]), 1050)
    schedule(() => setActiveLamps((prev) => [...prev, 6]), 1240)
    schedule(() => setActiveLamps((prev) => [...prev, 7]), 1420)

    // 2. About Us text reveal (1600ms - 2600ms)
    schedule(() => {
      setStage('aboutReveal')
      setRevealedItems((prev) => ({ ...prev, eyebrow: true }))
    }, 1600)

    schedule(() => {
      setRevealedItems((prev) => ({ ...prev, headline: true }))
    }, 1800)

    schedule(() => {
      setRevealedItems((prev) => ({ ...prev, p1: true }))
    }, 2000)

    schedule(() => {
      setRevealedItems((prev) => ({ ...prev, p2: true }))
    }, 2150)

    schedule(() => {
      setRevealedItems((prev) => ({ ...prev, p3: true }))
    }, 2300)

    schedule(() => {
      setRevealedItems((prev) => ({ ...prev, p4: true }))
    }, 2450)

    schedule(() => {
      setRevealedItems((prev) => ({ ...prev, p5: true }))
    }, 2600)

    // 3. Our Credentials reveal (2800ms - 3650ms)
    schedule(() => {
      setStage('credentialsReveal')
      setRevealedItems((prev) => ({ ...prev, credsHeader: true }))
    }, 2800)

    schedule(() => {
      setRevealedItems((prev) => ({ ...prev, cred1: true }))
    }, 3050)

    schedule(() => {
      setRevealedItems((prev) => ({ ...prev, cred2: true }))
    }, 3300)

    schedule(() => {
      setRevealedItems((prev) => ({ ...prev, cred3: true }))
    }, 3550)

    // 4. Our Strengths reveal (3800ms - 4550ms)
    schedule(() => {
      setStage('strengthsReveal')
      setRevealedItems((prev) => ({ ...prev, strengthsHeader: true }))
    }, 3800)

    schedule(() => {
      setRevealedItems((prev) => ({ ...prev, strength1: true }))
    }, 4050)

    schedule(() => {
      setRevealedItems((prev) => ({ ...prev, strength2: true }))
    }, 4300)

    schedule(() => {
      setRevealedItems((prev) => ({ ...prev, strength3: true }))
    }, 4550)

    // 5. Complete state reached (4800ms)
    schedule(() => {
      setStage('complete')
    }, 4800)
  }

  // True two-way toggle: if OFF -> turn ON, if ON -> turn OFF (disappear content)
  const handleToggle = () => {
    if (!isSwitchedOn) {
      turnOn()
    } else {
      turnOff()
    }
  }

  const isIdle = stage === 'idle' || !isSwitchedOn

  return (
    <section className="cinematic-about-section" id="about">
      {/* 1. Stationary Full-Screen Nighttime Road Background & Dynamic Lighting */}
      <StreetlightScene
        isSwitchedOn={isSwitchedOn}
        activeLamps={activeLamps}
      />

      {/* 2. Main CSS Grid Layout: Left Switch Station & Overlaid Right Content Area */}
      <div className="about-grid-container">
        {/* Left Visual Area: Anchored Electrical Switch */}
        <div className="about-left-column">
          <div className="about-switch-anchor">
            <ElectricalSwitch
              isOn={isSwitchedOn}
              onToggle={handleToggle}
            />

            {/* Clean Responsive Instruction Badge below switch */}
            <div 
              className="about-switch-instruction"
              onClick={handleToggle}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  handleToggle()
                }
              }}
            >
              <span className="instruction-pulse-dot" aria-hidden="true" />
              <span className="instruction-text">
                {isSwitchedOn ? (
                  <>Click switch to <strong>Turn OFF</strong></>
                ) : (
                  <>Click switch to <strong>Turn ON</strong></>
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Right Content Area: Structured Corporate Information Over Themed Background */}
        <div 
          className={`about-right-column ${isIdle ? 'is-idle' : ''}`} 
          aria-live="polite"
        >
          <div className="about-content-inner">
            {/* Section Eyebrow Label */}
            <div
              className={`content-reveal-block eyebrow-block ${
                revealedItems.eyebrow ? 'is-revealed' : ''
              }`}
            >
              <span className="vertical-accent-bar" aria-hidden="true" />
              <span className="eyebrow-heading">ABOUT ADR ENTERPRISES</span>
            </div>

            {/* Main Section Headline */}
            <h2
              className={`content-reveal-block headline-block ${
                revealedItems.headline ? 'is-revealed' : ''
              }`}
            >
              Building Foundations. <br className="title-break" />
              <span className="text-orange">Powering Progress.</span>
            </h2>

            {/* Narrative Paragraphs */}
            <div className="narrative-group">
              <p
                className={`content-reveal-block narrative-p ${
                  revealedItems.p1 ? 'is-revealed' : ''
                }`}
              >
                ADR Enterprises is engaged in <strong>Civil Construction, Layout Development, and Electrical Infrastructure</strong>, delivering solutions that support infrastructure development across various sectors.
              </p>
              <p
                className={`content-reveal-block narrative-p ${
                  revealedItems.p2 ? 'is-revealed' : ''
                }`}
              >
                Our civil division focuses on <strong>Building Construction and Layout Development</strong>, contributing to the development of buildings, planned layouts, and essential infrastructure.
              </p>
              <p
                className={`content-reveal-block narrative-p ${
                  revealedItems.p3 ? 'is-revealed' : ''
                }`}
              >
                Our electrical division undertakes <strong>Transformer Installation, HT Electrical Panels and Equipment, Cable Laying, Street Lighting, and Electrical Infrastructure Works</strong>, supporting reliable power distribution and connectivity.
              </p>
              <p
                className={`content-reveal-block narrative-p ${
                  revealedItems.p4 ? 'is-revealed' : ''
                }`}
              >
                With a focus on <strong>quality, safety, and reliable execution</strong>, ADR Enterprises brings civil and electrical capabilities together to support the development of modern infrastructure.
              </p>
              <div
                className={`content-reveal-block narrative-conclusion ${
                  revealedItems.p5 ? 'is-revealed' : ''
                }`}
              >
                <strong>From building strong foundations to powering essential infrastructure, we are committed to contributing to every stage of development.</strong>
              </div>
            </div>

            {/* Our Credentials Group */}
            <div className="credentials-section-group">
              <div
                className={`content-reveal-block subhead-block ${
                  revealedItems.credsHeader ? 'is-revealed' : ''
                }`}
              >
                <span className="vertical-accent-bar" aria-hidden="true" />
                <h3 className="section-subhead">OUR CREDENTIALS</h3>
              </div>

              <div className="cards-grid credentials-grid">
                {/* Credential 1 */}
                <div
                  className={`cinematic-card ${
                    revealedItems.cred1 ? 'is-revealed' : ''
                  }`}
                >
                  <div className="card-icon-wrap">
                    <IconAwardBadge className="card-svg-icon" />
                  </div>
                  <div className="card-text-wrap">
                    <span className="card-title-line">CLASS 1 LICENSED ELECTRICAL CONTRACTORS IN CENTRAL AND STATE</span>
                  </div>
                </div>

                {/* Credential 2 */}
                <div
                  className={`cinematic-card ${
                    revealedItems.cred2 ? 'is-revealed' : ''
                  }`}
                >
                  <div className="card-icon-wrap">
                    <IconElevator className="card-svg-icon" />
                  </div>
                  <div className="card-text-wrap">
                    <span className="card-title-line">Holding Lift</span>
                    <span className="card-title-line">License in Karnataka</span>
                  </div>
                </div>

                {/* Credential 3 */}
                <div
                  className={`cinematic-card ${
                    revealedItems.cred3 ? 'is-revealed' : ''
                  }`}
                >
                  <div className="card-icon-wrap">
                    <IconHardhat className="card-svg-icon" />
                  </div>
                  <div className="card-text-wrap">
                    <span className="card-title-line">CLASS 1 CIVIL CONTRACTOR</span>
                    <span className="card-title-line">in Karnataka State</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Our Strengths Group */}
            <div className="strengths-section-group">
              <div
                className={`content-reveal-block subhead-block ${
                  revealedItems.strengthsHeader ? 'is-revealed' : ''
                }`}
              >
                <span className="vertical-accent-bar" aria-hidden="true" />
                <h3 className="section-subhead">OUR STRENGTHS</h3>
              </div>

              <div className="cards-grid strengths-grid">
                {/* Strength 1 */}
                <div
                  className={`cinematic-card ${
                    revealedItems.strength1 ? 'is-revealed' : ''
                  }`}
                >
                  <div className="card-icon-wrap">
                    <IconPackage className="card-svg-icon" />
                  </div>
                  <div className="card-text-wrap">
                    <span className="card-title-line">Reliable</span>
                    <span className="card-title-line">Product Supply</span>
                  </div>
                </div>

                {/* Strength 2 */}
                <div
                  className={`cinematic-card ${
                    revealedItems.strength2 ? 'is-revealed' : ''
                  }`}
                >
                  <div className="card-icon-wrap">
                    <IconCrossedTools className="card-svg-icon" />
                  </div>
                  <div className="card-text-wrap">
                    <span className="card-title-line">Professional</span>
                    <span className="card-title-line">Electrical Services</span>
                  </div>
                </div>

                {/* Strength 3 */}
                <div
                  className={`cinematic-card ${
                    revealedItems.strength3 ? 'is-revealed' : ''
                  }`}
                >
                  <div className="card-icon-wrap">
                    <IconHandshake className="card-svg-icon" />
                  </div>
                  <div className="card-text-wrap">
                    <span className="card-title-line">Trusted</span>
                    <span className="card-title-line">Industry Partnerships</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
