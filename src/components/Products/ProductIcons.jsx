import React from 'react'

/* Lighting Products - Lightbulb */
export function IconBulb({ className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6h8c1.5-1.5 3-3.5 3-6a7 7 0 0 0-7-7z" />
      <path d="M10 12l2-2 2 2" strokeWidth="1.4" />
    </svg>
  )
}

/* Wires & Cables - Cable Reel / Coil */
export function IconCables({ className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <ellipse cx="12" cy="7" rx="8" ry="3.5" />
      <path d="M4 7v10c0 1.93 3.58 3.5 8 3.5s8-1.57 8-3.5V7" />
      <path d="M4 12c0 1.93 3.58 3.5 8 3.5s8-1.57 8-3.5" />
      <ellipse cx="12" cy="7" rx="3.5" ry="1.5" />
    </svg>
  )
}

/* DG Sets - Diesel Generator */
export function IconDGSet({ className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M7 6V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v2" />
      <path d="M7 11h4" />
      <path d="M7 14h4" />
      <circle cx="16" cy="12.5" r="2.5" />
      <path d="M16 11v1.5l1 1" />
    </svg>
  )
}

/* Junction Boxes - Weatherproof Enclosure */
export function IconJunctionBox({ className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="6.5" cy="6.5" r="1.2" fill={color} stroke="none" />
      <circle cx="17.5" cy="6.5" r="1.2" fill={color} stroke="none" />
      <circle cx="6.5" cy="17.5" r="1.2" fill={color} stroke="none" />
      <circle cx="17.5" cy="17.5" r="1.2" fill={color} stroke="none" />
      <rect x="7" y="7" width="10" height="10" rx="1" strokeDasharray="2 2" strokeWidth="1.2" />
    </svg>
  )
}

/* Electrical Accessories - Industrial Socket */
export function IconAccessories({ className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <circle cx="12" cy="12" r="5" strokeWidth="1.4" />
      <circle cx="10" cy="11" r="1" fill={color} stroke="none" />
      <circle cx="14" cy="11" r="1" fill={color} stroke="none" />
      <circle cx="12" cy="14" r="1" fill={color} stroke="none" />
    </svg>
  )
}

/* Poles - Street Lighting Pole */
export function IconPoles({ className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 21V9a4 4 0 0 1 4-4h8a2 2 0 0 1 2 2v1" />
      <path d="M15 8h5v2h-5z" fill={color} stroke="none" />
      <path d="M3 21h6" />
      <path d="M15 13l-1.5 2.5m3-2.5l0 3m3-3l1.5 2.5" strokeWidth="1.3" />
    </svg>
  )
}

/* Switchgear - Breakers & Sliders */
export function IconSwitchgear({ className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="8" y1="3" x2="8" y2="21" />
      <line x1="16" y1="3" x2="16" y2="21" />
      <circle cx="8" cy="10" r="2" fill={color} />
      <circle cx="16" cy="14" r="2" fill={color} />
      <line x1="12" y1="7" x2="12" y2="9" />
      <line x1="12" y1="15" x2="12" y2="17" />
    </svg>
  )
}

/* Electrical Panels - Cabinet with Lightning Bolt */
export function IconElectricalPanels({ className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M13 7l-3 5h4l-2 5" stroke="#FF6500" strokeWidth="1.8" />
      <circle cx="17.5" cy="6" r="0.8" fill={color} />
      <circle cx="17.5" cy="8.5" r="0.8" fill={color} />
    </svg>
  )
}

/* Electrical Enclosures - Moulded SMC Enclosure */
export function IconEnclosures({ className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2.5" />
      <path d="M7 3v2" />
      <path d="M17 3v2" />
      <path d="M7 19v2" />
      <path d="M17 19v2" />
      <circle cx="16" cy="12" r="1.5" fill={color} />
      <path d="M8 8h4" />
      <path d="M8 12h3" />
    </svg>
  )
}

/* Electrical Installation & Support - FRP Ladder & Cable Tray */
export function IconInstallationSupport({ className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 3v18" />
      <path d="M18 3v18" />
      <path d="M6 7h12" />
      <path d="M6 12h12" />
      <path d="M6 17h12" />
    </svg>
  )
}

/* Industrial FRP & SMC Products - Composite Structural Profile / Grating */
export function IconIndustrialComposite({ className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <path d="M3 15h18" />
      <path d="M9 3v18" />
      <path d="M15 3v18" />
    </svg>
  )
}

/* Headset Icon for Consultation Banner */
export function IconHeadset({ className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    </svg>
  )
}

/* Mail Icon */
export function IconMail({ className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )
}

/* Helper selector for Category Icons */
export function CategoryIcon({ iconName, className = '', color = 'currentColor' }) {
  switch (iconName) {
    case 'IconBulb':
      return <IconBulb className={className} color={color} />
    case 'IconCables':
      return <IconCables className={className} color={color} />
    case 'IconDGSet':
      return <IconDGSet className={className} color={color} />
    case 'IconEnclosures':
    case 'IconJunctionBox':
      return <IconEnclosures className={className} color={color} />
    case 'IconInstallationSupport':
      return <IconInstallationSupport className={className} color={color} />
    case 'IconIndustrialComposite':
      return <IconIndustrialComposite className={className} color={color} />
    case 'IconAccessories':
      return <IconAccessories className={className} color={color} />
    case 'IconPoles':
      return <IconPoles className={className} color={color} />
    case 'IconSwitchgear':
      return <IconSwitchgear className={className} color={color} />
    case 'IconElectricalPanels':
      return <IconElectricalPanels className={className} color={color} />
    default:
      return <IconBulb className={className} color={color} />
  }
}

/* UI Utility Icons */
export function IconSearch({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="6" />
      <line x1="13.5" y1="13.5" x2="18" y2="18" />
    </svg>
  )
}

export function IconChevronRight({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7.5 4.5L13 10l-5.5 5.5" />
    </svg>
  )
}

export function IconChevronLeft({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12.5 15.5L7 10l5.5-5.5" />
    </svg>
  )
}

export function IconClose({ className = '' }) {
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
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

export function IconCheck({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="#FF6500"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="4 11 8 15 16 6" />
    </svg>
  )
}

export function IconArrowRight({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="4" y1="10" x2="15" y2="10" />
      <polyline points="10 5 15 10 10 15" />
    </svg>
  )
}
