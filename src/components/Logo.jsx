import React from 'react'

export default function Logo({ className = '' }) {
  return (
    <div className={`logo-container ${className}`}>
      <img
        src="/images/adr-official-logo.svg"
        alt="ADR Enterprises Logo"
        className="logo-img"
      />
    </div>
  )
}
