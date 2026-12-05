import { SITE_URL, DEFAULT_OG_IMAGE } from './pageRegistry.js'

export const ORG_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'ADR Enterprises',
    legalName: 'ADR Enterprises',
    url: `${SITE_URL}/`,
    logo: DEFAULT_OG_IMAGE,
    description:
      'ADR Enterprises provides electrical contracting, building construction, layout development, transformer installation, cable laying and industrial electrical products.',
    taxID: '33CHMPR3201H1ZI',
    telephone: '+91-6361105490',
    email: 'project.adrenterprise@gmail.com',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+91-6361105490',
        email: 'project.adrenterprise@gmail.com',
        contactType: 'customer service',
      },
      {
        '@type': 'ContactPoint',
        telephone: '+91-6361105490',
        email: 'salesadrenterprises@gmail.com',
        contactType: 'sales',
      },
    ],
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: '4/94 D, 1st Floor, Kanyankulam, Parvathipuram',
        addressLocality: 'Nagercoil',
        addressRegion: 'Tamil Nadu',
        postalCode: '629003',
        addressCountry: 'IN',
      },
      {
        '@type': 'PostalAddress',
        streetAddress:
          'NO.40, 4th Cross, 1st Main Rd, Anjanappa Layout, K Narayanapura, Kothanur',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        postalCode: '560077',
        addressCountry: 'IN',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Bengaluru' },
      { '@type': 'State', name: 'Karnataka' },
      { '@type': 'City', name: 'Nagercoil' },
      { '@type': 'State', name: 'Tamil Nadu' },
    ],
    knowsAbout: [
      'Class 1 Electrical Contracting',
      'Class 1 Civil Contracting',
      'Building Construction',
      'Layout Development',
      'Transformer Installation',
      'HT Panels and Switchgear',
      'HT and LT Cable Laying',
      'Street Lighting and Pole Erection',
      'Industrial LED Lighting Products',
      'Armoured Power and Control Cables',
      'Diesel Generator Sets',
      'SMC Electrical Enclosures',
      'FRP Cable Trays and Industrial FRP Products',
      'Electrical Accessories and Panels',
    ],
  }
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: 'ADR Enterprises',
    publisher: { '@id': ORG_ID },
  }
}

export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': LOCAL_BUSINESS_ID,
    name: 'ADR Enterprises',
    url: `${SITE_URL}/`,
    image: DEFAULT_OG_IMAGE,
    telephone: '+91-6361105490',
    email: 'project.adrenterprise@gmail.com',
    description:
      'Class 1 Electrical and Civil Contractors providing building construction, layout development, transformer installation, HT/LT cable laying and industrial electrical products.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '4/94 D, 1st Floor, Kanyankulam, Parvathipuram',
      addressLocality: 'Nagercoil',
      addressRegion: 'Tamil Nadu',
      postalCode: '629003',
      addressCountry: 'IN',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    areaServed: [
      { '@type': 'State', name: 'Karnataka' },
      { '@type': 'State', name: 'Tamil Nadu' },
    ],
    parentOrganization: { '@id': ORG_ID },
  }
}

export function buildBreadcrumbSchema(breadcrumbs = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((b, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: b.name,
      item: `${SITE_URL}${b.path}`,
    })),
  }
}

export function buildServiceSchema(page) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.h1,
    description: page.description,
    serviceType: page.serviceType || page.h1,
    url: page.canonicalUrl,
    provider: { '@id': ORG_ID },
    areaServed: [
      { '@type': 'City', name: 'Bengaluru' },
      { '@type': 'State', name: 'Karnataka' },
      { '@type': 'City', name: 'Nagercoil' },
      { '@type': 'State', name: 'Tamil Nadu' },
    ],
  }
}

export function buildCollectionPageSchema(page, items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: page.h1,
    description: page.description,
    url: page.canonicalUrl,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        ...(item.url ? { url: item.url } : {}),
      })),
    },
  }
}

export function buildProductSchema(page, product) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.fullName || product.name,
    description: product.description || page.description,
    image: product.image?.startsWith('http')
      ? product.image
      : `${SITE_URL}${product.image || ''}`,
    url: page.canonicalUrl,
    category: product.category || 'DG Sets',
    brand: {
      '@type': 'Brand',
      name: product.brand || 'Greaves Cotton',
    },
  }

  if (Array.isArray(product.specifications) && product.specifications.length > 0) {
    schema.additionalProperty = product.specifications.map((spec) => ({
      '@type': 'PropertyValue',
      name: spec.label,
      value: String(spec.value),
    }))
  }

  return schema
}
