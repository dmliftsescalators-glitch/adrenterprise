import React from 'react'

/* ==========================================================================
   ADR ENTERPRISES — Bespoke SVG Vector Icons for About Us
   ========================================================================== */

/* 1. Award Rosette Badge / Seal Icon for "CLASS 1 LICENSED ELECTRICAL CONTRACTORS IN CENTRAL AND STATE" */
export function IconAwardBadge({ className = '' }) {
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
      <circle cx="12" cy="8" r="6" />
      <path d="M12 5.5v5M9.5 8h5" />
      <path d="m8.2 13.5-2.2 7 6-2.5 6 2.5-2.2-7" />
    </svg>
  )
}

/* 2. Elevator / Lift Cabin Icon for "Holding Lift License in Karnataka" */
export function IconElevator({ className = '' }) {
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
      {/* Elevator Frame */}
      <rect x="5" y="3" width="14" height="18" rx="2" />
      {/* People inside cabin */}
      <circle cx="9.5" cy="8" r="1.3" />
      <path d="M7.5 13.5v-2a2 2 0 0 1 4 0v2" />
      <circle cx="14.5" cy="8" r="1.3" />
      <path d="M12.5 13.5v-2a2 2 0 0 1 4 0v2" />
      {/* Up Arrow left */}
      <path d="M2.5 9.5 4 8l1.5 1.5M4 8v5" />
      {/* Down Arrow right */}
      <path d="M21.5 12.5 20 14l-1.5-1.5M20 9v5" />
    </svg>
  )
}

/* 3. Safety Hardhat / Civil Helmet Icon for "CLASS 1 Civil Contractor in Karnataka State" */
export function IconHardhat({ className = '' }) {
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
      <path d="M4 14a8 8 0 0 1 16 0" />
      <path d="M2 15h20a1 1 0 0 1 1 1v1H1v-1a1 1 0 0 1 1-1z" />
      <path d="M10 6v8m4-8v8" />
    </svg>
  )
}

/* 4. 3D Isometric Box Icon for "Reliable Product Supply" */
export function IconPackage({ className = '' }) {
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
      <path d="M16.5 9.4 7.55 4.24a1.78 1.78 0 0 0-1.78 0l-3.3 1.9A1.78 1.78 0 0 0 1.5 7.7v8.6a1.78 1.78 0 0 0 .97 1.56l3.3 1.9a1.78 1.78 0 0 0 1.78 0l8.95-5.16a1.78 1.78 0 0 0 .97-1.56V9.4z" />
      <polyline points="1.5 7.7 10.5 12.8 19.5 7.7" />
      <polyline points="10.5 12.8 10.5 23" />
      <line x1="15" y1="5.1" x2="6" y2="10.2" />
    </svg>
  )
}

/* 5. Crossed Electrical Tools Icon (Wrench & Screwdriver) for "Professional Electrical Services" */
export function IconCrossedTools({ className = '' }) {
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
      {/* Wrench */}
      <path d="m14.7 6.3 3 3-8 8H6.7v-3l8-8z" />
      <path d="M17.5 3.5a3 3 0 0 0-4.2 4.2" />
      {/* Screwdriver */}
      <path d="m4.5 19.5 5-5" />
      <path d="m16 8 3.5-3.5a1.5 1.5 0 0 1 2.1 2.1L18.1 10.1" />
      <path d="m9.5 14.5 4 4" />
    </svg>
  )
}

/* 6. Handshake / Partnership Icon for "Trusted Industry Partnerships" */
export function IconHandshake({ className = '' }) {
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
      <path d="m11 17 2 2a1 1 0 0 0 1.4 0l4.3-4.3a1 1 0 0 0 0-1.4L16 11l-3 3" />
      <path d="m18 10 3-3a1 1 0 0 0 0-1.4l-2.6-2.6a1 1 0 0 0-1.4 0L14 6" />
      <path d="m2 14 6-6a1 1 0 0 1 1.4 0l2.6 2.6a1 1 0 0 1 0 1.4l-4 4" />
      <path d="m7 19 2 2a1 1 0 0 0 1.4 0l4.6-4.6" />
      <path d="M2 18h4" />
    </svg>
  )
}
