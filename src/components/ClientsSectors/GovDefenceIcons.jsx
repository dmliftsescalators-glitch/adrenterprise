import React from 'react'

/**
 * Neutral geometric sector icons for Government & Defence cards.
 * Intentionally avoids protected State Emblems, regional State seals, and military insignia.
 */

export function CentralGovNeutralIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M24 6v4" stroke="#FF6500" />
      <path d="M16 18a8 8 0 0 1 16 0" />
      <rect x="13" y="18" width="22" height="4" rx="1" />
      <path d="M11 22h26v15H11z" />
      <path d="M16 22v15M21.3 22v15M26.7 22v15M32 22v15" />
      <path d="M7 37h34" />
      <path d="M5 41h38" stroke="#FF6500" />
    </svg>
  )
}

export function StateGovNeutralIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 14l10-6 10 6" />
      <rect x="15" y="14" width="18" height="26" rx="1" />
      <rect x="7" y="21" width="8" height="19" rx="1" />
      <rect x="33" y="21" width="8" height="19" rx="1" />
      <path d="M21 40v-7a3 3 0 0 1 6 0v7" stroke="#FF6500" />
      <path d="M19 20h3M26 20h3M19 26h3M26 26h3" />
      <path d="M5 40h38" />
    </svg>
  )
}

export function DefenceNeutralIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M24 7l14 5.5v10.5c0 9.6-5.9 16.9-14 20-8.1-3.1-14-10.4-14-20V12.5L24 7z" />
      <rect x="17" y="19" width="14" height="11" rx="1.5" />
      <path d="M17 23h14" />
      <path d="M24 14v5" stroke="#FF6500" />
      <circle cx="24" cy="13" r="1.5" fill="#FF6500" stroke="none" />
    </svg>
  )
}

export function ArmyNeutralIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="16" />
      <path d="M16 28l8-11 8 11" />
      <path d="M18 33l6-7 6 7" stroke="#FF6500" />
      <path d="M12 24h3M33 24h3" />
    </svg>
  )
}

export function NavyNeutralIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="24" cy="12" r="3" stroke="#FF6500" />
      <path d="M24 15v20" />
      <path d="M17 20h14" />
      <path d="M13 28c0 5.5 4.9 9 11 9s11-3.5 11-9" />
      <path d="M8 41c2.5 0 3.5-1.5 5.5-1.5s3 1.5 5.5 1.5 3.5-1.5 5.5-1.5 3 1.5 5.5 1.5 3.5-1.5 5.5-1.5" stroke="#FF6500" />
    </svg>
  )
}

export function AirForceNeutralIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 19l18 6 18-6" />
      <path d="M10 25l14 5 14-5" stroke="#FF6500" />
      <path d="M24 11v26" />
      <path d="M18 37h12" />
    </svg>
  )
}
