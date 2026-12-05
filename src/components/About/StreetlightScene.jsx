import React from 'react'
import roadDarkFull from '../../assets/images/about-road-dark-full.jpg'
import roadLitFull from '../../assets/images/about-road-lit-full.jpg'

export default function StreetlightScene({
  isSwitchedOn,
  activeLamps = []
}) {
  const isFullyLit = activeLamps.length >= 7

  return (
    <div className="about-fullscreen-bg" aria-hidden="true">
      {/* 1. Base Layer: Dark Nighttime Road across full section */}
      <img
        src={roadDarkFull}
        alt=""
        className="about-bg-layer about-bg-dark"
        loading="lazy"
        decoding="async"
      />

      {/* 2. Ambient Illuminated Layer: Crossfades in progressively as lights ignite */}
      <img
        src={roadLitFull}
        alt=""
        className={`about-bg-layer about-bg-lit ${isFullyLit ? 'is-lit' : ''}`}
        loading="lazy"
        decoding="async"
        style={{
          opacity: activeLamps.length === 0 ? 0 : Math.min(1, 0.2 + (activeLamps.length / 7) * 0.8)
        }}
      />

      {/* Subtle edge vignette (keeps center clear) */}
      <div className="about-ambient-wash" />
    </div>
  )
}
