import React from 'react'

export default function ElectricalSwitch({ isOn, onToggle }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onToggle()
    }
  }

  return (
    <div className={`switch-station ${isOn ? 'is-active' : 'is-idle'}`}>
      {/* Wall Amber Light Spill (blooms when switched ON) */}
      <div className={`wall-amber-spill ${isOn ? 'spill-active' : ''}`} aria-hidden="true" />

      {/* Main Switch Plate Container */}
      <div className="switch-mount-plate" onClick={onToggle}>
        {/* Subtle screw mounts for industrial realism */}
        <span className="switch-screw screw-top" aria-hidden="true" />
        <span className="switch-screw screw-bottom" aria-hidden="true" />

        {/* Tactile Accessible Switch Button (Toggles both ON and OFF) */}
        <button
          type="button"
          role="switch"
          aria-checked={isOn}
          aria-label={isOn ? 'Switch off streetlights' : 'Switch on streetlights to discover ADR Enterprises'}
          className={`rocker-paddle ${isOn ? 'paddle-on' : 'paddle-off'}`}
          onClick={(e) => {
            e.stopPropagation()
            onToggle()
          }}
          onKeyDown={handleKeyDown}
        >
          {/* Top Half: Power Icon */}
          <div className="paddle-half paddle-top">
            <svg
              className="power-glyph"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 2v10" />
              <path d="M18.4 6.6a9 9 0 1 1-12.8 0" />
            </svg>
          </div>

          {/* Bottom Half: ON / OFF Indicator */}
          <div className="paddle-half paddle-bottom">
            <span className={`paddle-indicator ${isOn ? 'indicator-lit' : ''}`}>
              {isOn ? 'ON' : 'OFF'}
            </span>
          </div>

          {/* Mechanical Bevel & Center Ridge */}
          <div className="rocker-ridge" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
