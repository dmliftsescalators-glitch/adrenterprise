import React from 'react'

/* Transformer Icon */
export function IconTransformer({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FF6500"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="8" width="16" height="12" rx="2" />
      <path d="M4 12h16" />
      <path d="M8 8V4m4 4V4m4 4V4" />
      <path d="M7 4h2m2 0h2m2 0h2" />
      <path d="M12 12v8" />
    </svg>
  )
}

/* HT Panels & Switchgear Icon */
export function IconHTPanels({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FF6500"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M12 3v18" />
      <circle cx="7.5" cy="7.5" r="1.5" fill="#FF6500" />
      <circle cx="16.5" cy="7.5" r="1.5" fill="#FF6500" />
      <path d="M6 13h3m-3 3h3" />
      <path d="M15 13h3m-3 3h3" />
    </svg>
  )
}

/* Street Lighting Icon */
export function IconStreetLight({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FF6500"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 21V9a4 4 0 0 1 4-4h7a2 2 0 0 1 2 2v2" />
      <path d="M15 9h6v3h-6z" fill="#FF6500" stroke="none" />
      <path d="M15 14l-2 3m4-3l-1 4m4-4l1 3" />
      <path d="M4 21h4" />
    </svg>
  )
}

/* Combined Street Lighting & Pole Erection Icon */
export function IconStreetLightPoles({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FF6500"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Structural Pole Mast */}
      <path d="M12 21V4" />
      {/* Base Flange Foundation */}
      <path d="M7 21h10" />
      <path d="M9 18.5h6" />
      {/* Dual Curved Luminaire Arms */}
      <path d="M12 6.5C9.5 6.5 7 5.5 5 4" />
      <path d="M12 6.5C14.5 6.5 17 5.5 19 4" />
      {/* Luminaire Heads */}
      <rect x="3.5" y="3" width="3.5" height="2" rx="0.5" fill="#FF6500" stroke="none" />
      <rect x="17" y="3" width="3.5" height="2" rx="0.5" fill="#FF6500" stroke="none" />
      {/* Downward Illumination Beams */}
      <path d="M4.5 7.5L3.5 10m3-2.5l1 2.5" strokeWidth="1.3" />
      <path d="M17.5 7.5l-1 2.5m3-2.5l1 2.5" strokeWidth="1.3" />
    </svg>
  )
}

/* Passenger Elevator / Lift Icon */
export function IconLift({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FF6500"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <path d="M12 2v20" />
      <path d="M8 8l2-2 2 2" />
      <path d="M8 16l2 2 2-2" />
    </svg>
  )
}

/* Cable Laying & Trenching Icon */
export function IconCableLaying({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FF6500"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="10" cy="11" r="7" />
      <circle cx="10" cy="11" r="2.8" />
      <path d="M10 4v3.5m0 7v3.5m-7-7h3.5m7 0h3.5" />
      <path d="M17 11h2.5a2.5 2.5 0 0 1 2.5 2.5V19" />
      <path d="M20 21h3" />
    </svg>
  )
}

/* Pole Erection & High Mast Tower Icon */
export function IconPoleErection({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FF6500"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22V3" />
      <path d="M10 3h4" />
      <path d="M7 22h10" />
      <path d="M9 18h6" />
      <path d="M12 5l-5 4m5-4l5 4" />
      <circle cx="7" cy="9.5" r="1.5" fill="#FF6500" />
      <circle cx="17" cy="9.5" r="1.5" fill="#FF6500" />
      <path d="M5 22l3.5-4m10.5 4l-3.5-4" />
    </svg>
  )
}

/* Arrow Right for "Details →" button */
export function IconArrowRight({ className = '' }) {
  return (
    <svg
      className={className}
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
  )
}

/* Curved Back Return Icon for "Back ↶" button */
export function IconReturnBack({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11" />
    </svg>
  )
}

/* Checkmark Icon for Highlights */
export function IconHighlightCheck({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="7" fill="rgba(255, 101, 0, 0.15)" />
      <path
        d="M5 8.2l2 2 4-4"
        stroke="#FF6500"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* Building Construction Icon */
export function IconBuilding({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FF6500"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
    </svg>
  )
}

/* Layout Development Icon */
export function IconLayout({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FF6500"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6l9-4 9 4v12l-9 4-9-4V6z" />
      <path d="M12 2v20" />
      <path d="M3 12h18" />
    </svg>
  )
}

