import havellsLogo from '../../assets/brands/havells.svg'
import cromptonLogo from '../../assets/brands/crompton.svg'
import polycabLogo from '../../assets/brands/polycab.png'
import paragonLogo from '../../assets/brands/paragon.svg'
import grandlayLogo from '../../assets/brands/grandlay.svg'
import greavesLogo from '../../assets/brands/greaves.svg'
import subhamLogo from '../../assets/brands/subham.svg'
import ramcoLogo from '../../assets/brands/ramco.webp'
import priyaLogo from '../../assets/brands/priyacement.svg'

/**
 * VERIFIED PARTNERS & COLLABORATING COMPANIES
 * ADR Enterprises Supply Network
 */
export const verifiedBrands = [
  {
    id: 'havells',
    name: 'Havells',
    category: 'Street Lights & Lighting Products',
    relationship: 'Partnering Brand',
    logo: havellsLogo,
    accentColor: '#E31E24',
    catalogueProducts: [
      'LED Street Lights & High Mast Fixtures',
      'Commercial LED Luminaires & Downlights',
      'Industrial Floodlights & Bay Lights',
      'High-Efficiency Lighting Control Gear'
    ],
    catalogueSource: 'ADR Enterprises Catalogue — Partnering with Industry-Leading Brands & Sales Division: Havells Street Lights & All Lighting Products'
  },
  {
    id: 'crompton',
    name: 'Crompton',
    category: 'Street Lights & Lighting Products',
    relationship: 'Partnering Brand',
    logo: cromptonLogo,
    accentColor: '#062B59',
    catalogueProducts: [
      'Municipal & Highway LED Street Lights',
      'Industrial Area Luminaires & Battens',
      'High-Mast Flood Lighting Systems',
      'Commercial Lighting & Infrastructure Gear'
    ],
    catalogueSource: 'ADR Enterprises Catalogue — Partnering with Industry-Leading Brands & Sales Division: Crompton Street Lights & All Lighting Products'
  },
  {
    id: 'paragon',
    name: 'Paragon Cables',
    category: 'Power & Control Cables',
    relationship: 'Partnering Brand',
    logo: paragonLogo,
    accentColor: '#062B59',
    catalogueProducts: [
      'Industrial Armoured Power Cables',
      'Submersible Flat Cables',
      'Multicore Copper Control Cables',
      'Flexible PVC Insulated Wires'
    ],
    catalogueSource: 'ADR Enterprises Catalogue — Partnering with Industry-Leading Brands: PARAGON — CABLES'
  },
  {
    id: 'grandlay',
    name: 'Grandlay',
    category: 'Wires & Cables',
    relationship: 'Partnering Brand',
    logo: grandlayLogo,
    accentColor: '#0F823B',
    catalogueProducts: [
      'Heavy-Duty Armoured Industrial Cables',
      'Multi-Strand House & Commercial Wires',
      'Weather-Resistant Overhead Conductors',
      'Flexible Copper Industrial Cables'
    ],
    catalogueSource: 'ADR Enterprises Catalogue — Partnering with Industry-Leading Brands: GRANDLAY WIRES & CABLES'
  },
  {
    id: 'polycab',
    name: 'Polycab',
    category: 'Wires & Industrial Cables',
    relationship: 'Partnering Brand',
    logo: polycabLogo,
    accentColor: '#E31B23',
    catalogueProducts: [
      'LT & HT Power Cables (Armoured / Unarmoured)',
      'Industrial Multi-Core Copper & Aluminium Cables',
      'Flexible Instrumentation & Control Cables',
      'Building Wires & High-Voltage Conduits'
    ],
    catalogueSource: 'ADR Enterprises Catalogue — Partnering with Industry-Leading Brands: POLYCAB (IDEAS. CONNECTED.)'
  },
  {
    id: 'greaves',
    name: 'Greaves Cottons',
    category: 'DG Sets & Power Generation',
    relationship: 'Partnering Brand',
    logo: greavesLogo,
    accentColor: '#0A2240',
    catalogueProducts: [
      'Industrial Diesel Generator Sets',
      'Emergency Standby Power Backup Systems',
      'High-Reliability Heavy Equipment DG Sets',
      'Turnkey DG Set Integration & Commissioning'
    ],
    catalogueSource: 'ADR Enterprises Catalogue — Partnering with Industry-Leading Brands: GREAVES SINCE 1859 COTTONS'
  },
  {
    id: 'subham',
    name: 'Subham Poles',
    category: 'Octagonal & GI Tubular Poles',
    relationship: 'Partnering Brand',
    logo: subhamLogo,
    accentColor: '#FF6500',
    catalogueProducts: [
      'Galvanized Octagonal Street Light Poles (3m to 12m)',
      'GI Swaged & Tubular Street Light Poles',
      'High Mast Lighting Towers with Lowering Gear',
      'Decorative Street & Garden Lighting Poles'
    ],
    catalogueSource: 'ADR Enterprises Catalogue — Partnering with Industry-Leading Brands: Subham POLES'
  },
  {
    id: 'ramco-cement',
    name: 'Ramco Cement',
    category: 'Industrial & Infrastructure Client',
    relationship: 'Collaborating Company',
    logo: ramcoLogo,
    accentColor: '#003B80',
    catalogueProducts: [
      'Substation Civil & Structural Foundations',
      'Heavy Industrial Infrastructure Concrete',
      'Electrical Infrastructure Civil Works',
      'Power Plant & Distribution Room Foundations'
    ],
    catalogueSource: 'ADR Enterprises Supply Network — Collaborating Companies: The Ramco Cements Limited'
  },
  {
    id: 'priya-cement',
    name: 'Priya Cement',
    category: 'Industrial & Infrastructure Client',
    relationship: 'Collaborating Company',
    logo: priyaLogo,
    accentColor: '#ED1C24',
    catalogueProducts: [
      'Commercial & Industrial Construction Foundations',
      'High-Grade Electrical Switchyard Concrete Works',
      'Reinforced Substation Pad Mounts',
      'Transformer Yard Boundary Enclosures'
    ],
    catalogueSource: 'ADR Enterprises Supply Network — Collaborating Companies: Priya Cement (Rain Cements Ltd)'
  }
]

// Staggered order for Row 1 and Row 2
export const carouselRowOne = [
  verifiedBrands[0], // Havells
  verifiedBrands[1], // Crompton
  verifiedBrands[2], // Paragon Cables
  verifiedBrands[3], // Grandlay
  verifiedBrands[4], // Polycab
  verifiedBrands[5], // Greaves Cottons
  verifiedBrands[6], // Subham Poles
  verifiedBrands[7], // Ramco Cement
  verifiedBrands[8]  // Priya Cement
]

export const carouselRowTwo = [
  verifiedBrands[4], // Polycab
  verifiedBrands[7], // Ramco Cement
  verifiedBrands[6], // Subham Poles
  verifiedBrands[3], // Grandlay
  verifiedBrands[0], // Havells
  verifiedBrands[8], // Priya Cement
  verifiedBrands[5], // Greaves Cottons
  verifiedBrands[1], // Crompton
  verifiedBrands[2]  // Paragon Cables
]
