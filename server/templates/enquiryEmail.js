const ENQUIRY_TYPE_LABELS = {
  general_enquiry: 'General Website Enquiry',
  contact_enquiry: 'Contact Us Enquiry',
  product_enquiry: 'Product Enquiry',
  quotation_request: 'Quotation Request',
  civil_enquiry: 'Civil Construction & Layout Enquiry',
  electrical_enquiry: 'Electrical Infrastructure Enquiry',
  service_enquiry: 'Service Enquiry',
}

const ENQUIRY_SOURCE_LABELS = {
  website_contact_form: 'Website — Contact Us Form',
  product_catalogue_modal: 'Website — Product Catalogue',
  navbar_slide_for_quote: 'Website — Slide for Quote',
  footer_slide_cta: 'Website — Footer Enquiry CTA',
  brand_partnership_modal: 'Website — Brand Partnership Modal',
  services_section: 'Website — Services Section',
  hero_section: 'Website — Hero Navigation',
  private_cli_mail_test: 'Private CLI — Mail Test',
  api_client: 'API Client',
}

const PURE_SERVICE_CATEGORIES = new Set([
  'Electrical Contracting & Turnkey Projects',
  'Other Enquiry',
])

const EMAIL_CHECK_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function sanitizeSubjectToken(value) {
  return String(value ?? '')
    .replace(/[\r\n\u0000-\u001F\u007F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function formatReadableType(enquiryType, isDgSet) {
  if (isDgSet) return 'DG Set Enquiry'
  return ENQUIRY_TYPE_LABELS[enquiryType] || 'Website Enquiry'
}

function formatReadableSource(enquirySource) {
  if (!enquirySource) return 'Website — Contact Form'
  return ENQUIRY_SOURCE_LABELS[enquirySource] || sanitizeSubjectToken(enquirySource)
}

function deriveIstParts(enquiry) {
  if (enquiry.submittedDateIst && enquiry.submittedTimeIst) {
    return {
      dateStr: enquiry.submittedDateIst,
      timeStr: enquiry.submittedTimeIst,
    }
  }
  const parsed = enquiry.submittedAtUtc ? new Date(enquiry.submittedAtUtc) : new Date()
  const validDate = Number.isNaN(parsed.getTime()) ? new Date() : parsed
  const dateStr = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(validDate)
  const timeStr = `${new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
    .format(validDate)
    .replace(/\bam\b/i, 'AM')
    .replace(/\bpm\b/i, 'PM')} IST`

  return { dateStr, timeStr }
}

function buildDynamicSubject(enquiry, { isTestEmail = false, isDgSet = false } = {}) {
  const ref = sanitizeSubjectToken(enquiry.reference || 'ADR-ENQ')
  if (isTestEmail) {
    return `[TEST] ADR Enterprises Website Enquiry | ${ref}`
  }

  if (isDgSet) {
    const cap = sanitizeSubjectToken(enquiry.capacityRating || enquiry.productName || 'DG Sets')
    return `New DG Set Enquiry | ${cap} | ${ref}`
  }

  switch (enquiry.enquiryType) {
    case 'product_enquiry': {
      const target = sanitizeSubjectToken(
        enquiry.productName || enquiry.productBrand || enquiry.productCategory || 'Products'
      )
      return `New Product Enquiry | ${target} | ${ref}`
    }
    case 'quotation_request': {
      return `New Quotation Request | ADR Enterprises | ${ref}`
    }
    case 'civil_enquiry': {
      const svc = sanitizeSubjectToken(
        enquiry.selectedService || 'Building Construction & Layout'
      )
      return `New Civil Construction Enquiry | ${svc} | ${ref}`
    }
    case 'electrical_enquiry': {
      const svc = sanitizeSubjectToken(
        enquiry.selectedService || enquiry.productCategory || 'Electrical Infrastructure'
      )
      return `New Electrical Enquiry | ${svc} | ${ref}`
    }
    case 'service_enquiry': {
      const svc = sanitizeSubjectToken(
        enquiry.selectedService || enquiry.productCategory || 'Project Services'
      )
      return `New Service Enquiry | ${svc} | ${ref}`
    }
    case 'contact_enquiry':
    case 'general_enquiry':
    default:
      return `New Website Enquiry | ADR Enterprises | ${ref}`
  }
}

function extractProductSegment(enquiry) {
  if (enquiry.selectedSegment) return enquiry.selectedSegment
  if (enquiry.projectRequirements && /^Segment:\s*/i.test(enquiry.projectRequirements)) {
    const firstLine = enquiry.projectRequirements.split('\n')[0]
    return firstLine.replace(/^Segment:\s*/i, '').trim()
  }
  return ''
}

function renderSectionHeader(numberLabel, titleText) {
  return `
    <tr>
      <td style="padding: 18px 24px 8px 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
          <tr>
            <td style="border-bottom: 2px solid #F2F5F8; padding-bottom: 6px;">
              <span style="display: inline-block; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #F47B20; margin-right: 8px;">${escapeHtml(numberLabel)}</span>
              <span style="font-size: 15px; font-weight: 700; color: #08294D;">${escapeHtml(titleText)}</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>`
}

function renderKeyValueTable(rows) {
  const rowHtml = rows
    .map((row, idx) => {
      const bg = idx % 2 === 0 ? '#FFFFFF' : '#F8FAFC'
      let valHtml = escapeHtml(row.value)
      if (row.type === 'email') {
        const href = `mailto:${encodeURIComponent(row.value)}`
        valHtml = `<a href="${href}" style="color: #08294D; font-weight: 600; text-decoration: underline; word-break: break-word;">${escapeHtml(row.value)}</a>`
      } else if (row.type === 'tel') {
        const telClean = String(row.telHref || row.value).replace(/[^\d+]/g, '')
        valHtml = `<a href="tel:${escapeHtml(telClean)}" style="color: #08294D; font-weight: 600; text-decoration: none;">${escapeHtml(row.value)}</a>`
      } else if (row.highlight) {
        valHtml = `<span style="display: inline-block; background-color: #FCF5EC; color: #08294D; border: 1px solid #F47B20; border-radius: 4px; padding: 2px 8px; font-weight: 700;">${escapeHtml(row.value)}</span>`
      }
      return `
        <tr>
          <td width="38%" valign="top" style="padding: 8px 12px; background-color: ${bg}; border-bottom: 1px solid #E2E8F0; font-size: 13px; font-weight: 700; color: #08294D; width: 38%;">
            ${escapeHtml(row.label)}
          </td>
          <td width="62%" valign="top" style="padding: 8px 12px; background-color: ${bg}; border-bottom: 1px solid #E2E8F0; font-size: 13px; color: #1E293B; word-break: break-word; overflow-wrap: anywhere;">
            ${valHtml}
          </td>
        </tr>`
    })
    .join('\n')

  return `
    <tr>
      <td style="padding: 4px 24px 8px 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; border: 1px solid #E2E8F0; border-radius: 6px;">
          ${rowHtml}
        </table>
      </td>
    </tr>`
}

/**
 * Generates branded responsive HTML and plain-text email notification payloads
 * using the verified ADR Enterprises palette and conditional enquiry sections.
 */
export function buildEnquiryEmail(enquiry, { isTestEmail = false } = {}) {
  const {
    reference = '',
    enquiryType = 'contact_enquiry',
    enquirySource = 'website_contact_form',
    fullName = '',
    companyName = '',
    email = '',
    phoneNormalized = '',
    phone = '',
    alternatePhone = '',
    location = '',
    projectAddress = '',
    selectedService = '',
    productCategory = '',
    productName = '',
    manufacturer = '',
    productBrand = '',
    productModel = '',
    technicalSpecifications = '',
    capacityRating = '',
    quantity = '',
    projectRequirements = '',
    message = '',
  } = enquiry

  const { dateStr: istDate, timeStr: istTime } = deriveIstParts(enquiry)
  const isDgSet =
    productCategory === 'DG Sets' ||
    /DG Sets?/i.test(productName) ||
    (/\bkVA\b/i.test(capacityRating) && /DG|Generator/i.test(`${productCategory} ${productName} ${message}`))

  const subject = buildDynamicSubject(enquiry, { isTestEmail, isDgSet })
  const readableType = formatReadableType(enquiryType, isDgSet)
  const readableSource = formatReadableSource(enquirySource)
  const hasValidEmail = EMAIL_CHECK_RE.test(String(email || '').trim())
  const displayPhone = phoneNormalized || phone
  const productSegment = extractProductSegment(enquiry)

  // Section 01 — Customer Information (only populated fields)
  const customerRows = [
    fullName ? { label: 'Full Name', value: fullName } : null,
    companyName ? { label: 'Company Name', value: companyName } : null,
    email ? { label: 'Email Address', value: email, type: hasValidEmail ? 'email' : 'text' } : null,
    displayPhone
      ? { label: 'Mobile Number', value: displayPhone, type: 'tel', telHref: phoneNormalized || phone }
      : null,
    alternatePhone
      ? { label: 'Alternate Contact', value: alternatePhone, type: 'tel', telHref: alternatePhone }
      : null,
    location ? { label: 'Location', value: location } : null,
    projectAddress ? { label: 'Project Address', value: projectAddress } : null,
  ].filter(Boolean)

  // Section 02 — Product Requirements (only when enquiry relates to products)
  const hasExplicitProductFields = Boolean(
    productName ||
      productBrand ||
      manufacturer ||
      productModel ||
      capacityRating ||
      technicalSpecifications ||
      quantity ||
      productSegment
  )
  const isProductCategorySelected =
    Boolean(productCategory) && !PURE_SERVICE_CATEGORIES.has(productCategory)
  const showProductSection =
    enquiryType === 'product_enquiry' ||
    isDgSet ||
    hasExplicitProductFields ||
    (enquiryType === 'quotation_request' && isProductCategorySelected) ||
    (enquiryType === 'contact_enquiry' && isProductCategorySelected)

  const productRows = showProductSection
    ? [
        productCategory ? { label: 'Product Category', value: productCategory } : null,
        productSegment
          ? { label: isDgSet ? 'Generator Segment' : 'Product Subcategory', value: productSegment }
          : null,
        productName ? { label: 'Product Name', value: productName } : null,
        manufacturer ? { label: 'Manufacturer', value: manufacturer } : null,
        productBrand ? { label: 'Brand', value: productBrand } : null,
        productModel ? { label: 'Model', value: productModel } : null,
        capacityRating
          ? {
              label: isDgSet ? 'Selected Capacity (kVA)' : 'Selected Specification',
              value: capacityRating,
              highlight: true,
            }
          : null,
        technicalSpecifications
          ? { label: 'Technical Specifications', value: technicalSpecifications }
          : null,
        quantity ? { label: 'Quantity', value: quantity } : null,
      ].filter(Boolean)
    : []

  // Section 03 — Service & Project Requirements (only when service or non-segment project fields exist)
  const nonSegmentProjectReq =
    projectRequirements && !/^Segment:\s*/i.test(projectRequirements.trim())
      ? projectRequirements.trim()
      : ''
  const isServiceType =
    enquiryType === 'civil_enquiry' ||
    enquiryType === 'electrical_enquiry' ||
    enquiryType === 'service_enquiry' ||
    productCategory === 'Electrical Contracting & Turnkey Projects'

  const serviceLabel =
    selectedService ||
    (enquiryType === 'civil_enquiry'
      ? 'Civil Construction & Layout Development'
      : enquiryType === 'electrical_enquiry' ||
          productCategory === 'Electrical Contracting & Turnkey Projects'
        ? productCategory || 'Electrical Infrastructure Solutions'
        : '')

  const showServiceSection = Boolean(isServiceType || selectedService || nonSegmentProjectReq)
  const serviceRows = showServiceSection
    ? [
        serviceLabel ? { label: 'Selected Service', value: serviceLabel, highlight: true } : null,
        enquiryType === 'civil_enquiry'
          ? { label: 'Division', value: 'Civil Construction & Layout Development' }
          : enquiryType === 'electrical_enquiry'
            ? { label: 'Division', value: 'Electrical Infrastructure Services' }
            : null,
        projectAddress ? { label: 'Project Site Address', value: projectAddress } : null,
        nonSegmentProjectReq ? { label: 'Project Requirements', value: nonSegmentProjectReq } : null,
      ].filter(Boolean)
    : []

  // Build Plain-Text Version (complete parity with HTML sections)
  const textSections = []
  if (isTestEmail) {
    textSections.push('*** TEST EMAIL — FICTIONAL ENQUIRY FOR SMTP VERIFICATION ***')
  }
  textSections.push(
    [
      'ADR ENTERPRISES',
      'Civil • Electrical • Infrastructure',
      'New Customer Enquiry — Official Website Notification',
      '====================================================',
      `Enquiry Reference: ${reference}`,
      `Enquiry Type:      ${readableType}`,
      `Source:            ${readableSource}`,
      `Submitted On:      ${istDate}`,
      `Submitted Time:    ${istTime}`,
    ].join('\n')
  )

  if (customerRows.length > 0) {
    textSections.push(
      [
        'SECTION 01 — CUSTOMER INFORMATION',
        '---------------------------------',
        ...customerRows.map((r) => `${r.label}: ${r.value}`),
      ].join('\n')
    )
  }

  if (productRows.length > 0) {
    textSections.push(
      [
        'SECTION 02 — PRODUCT REQUIREMENTS',
        '---------------------------------',
        ...productRows.map((r) => `${r.label}: ${r.value}`),
      ].join('\n')
    )
  }

  if (serviceRows.length > 0) {
    textSections.push(
      [
        'SECTION 03 — SERVICE & PROJECT REQUIREMENTS',
        '-------------------------------------------',
        ...serviceRows.map((r) => `${r.label}: ${r.value}`),
      ].join('\n')
    )
  }

  textSections.push(
    [
      'CUSTOMER MESSAGE',
      '----------------',
      message || '(No additional message provided)',
    ].join('\n')
  )

  textSections.push(
    [
      'SUBMISSION & FOOTER',
      '-------------------',
      `Reference:      ${reference}`,
      `Submitted On:   ${istDate}`,
      `Submitted Time: ${istTime}`,
      `Source:         ${readableSource}`,
      hasValidEmail ? `Reply-To:       ${email}` : null,
      '',
      'ADR ENTERPRISES | Civil • Electrical • Infrastructure',
      'This is an automated enquiry notification generated by the official ADR Enterprises website.',
    ]
      .filter((line) => line !== null)
      .join('\n')
  )

  const text = textSections.join('\n\n')

  // Build HTML Version (Table-based, 100% inline styles, max 620px fluid width)
  const testBannerHtml = isTestEmail
    ? `
      <tr>
        <td style="background-color: #FEF3C7; color: #92400E; padding: 10px 24px; font-size: 12px; font-weight: 700; text-align: center; border-bottom: 1px solid #FDE68A;">
          TEST EMAIL &mdash; Fictional verification enquiry (no real customer action required)
        </td>
      </tr>`
    : ''

  let sectionIndex = 1
  const customerSectionHtml =
    customerRows.length > 0
      ? renderSectionHeader(`0${sectionIndex++}`, 'Customer Information') + renderKeyValueTable(customerRows)
      : ''
  const productSectionHtml =
    productRows.length > 0
      ? renderSectionHeader(`0${sectionIndex++}`, 'Product Requirements') + renderKeyValueTable(productRows)
      : ''
  const serviceSectionHtml =
    serviceRows.length > 0
      ? renderSectionHeader(`0${sectionIndex++}`, 'Service & Project Requirements') +
        renderKeyValueTable(serviceRows)
      : ''

  const replyHref = hasValidEmail
    ? `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`
    : ''
  const telHrefClean = displayPhone ? `tel:${displayPhone.replace(/[^\d+]/g, '')}` : ''

  const actionButtonsHtml =
    hasValidEmail || telHrefClean
      ? `
      <tr>
        <td style="padding: 8px 24px 18px 24px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
            <tr>
              ${
                hasValidEmail
                  ? `<td style="background-color: #F47B20; border-radius: 6px;">
                      <a href="${escapeHtml(replyHref)}" style="display: inline-block; padding: 10px 18px; font-size: 13px; font-weight: 700; color: #FFFFFF; text-decoration: none;">Reply to Customer</a>
                    </td>`
                  : ''
              }
              ${
                hasValidEmail && telHrefClean ? '<td width="10" style="width: 10px;"></td>' : ''
              }
              ${
                telHrefClean
                  ? `<td style="background-color: #F2F5F8; border: 1px solid #CBD5E1; border-radius: 6px;">
                      <a href="${escapeHtml(telHrefClean)}" style="display: inline-block; padding: 9px 14px; font-size: 13px; font-weight: 600; color: #08294D; text-decoration: none;">Call ${escapeHtml(displayPhone)}</a>
                    </td>`
                  : ''
              }
            </tr>
          </table>
        </td>
      </tr>`
      : ''

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #F2F5F8; font-family: Arial, 'Helvetica Neue', Helvetica, sans-serif; color: #1E293B; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F2F5F8; border-collapse: collapse;">
      <tr>
        <td align="center" style="padding: 18px 10px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 620px; width: 100%; background-color: #FFFFFF; border-collapse: collapse; border: 1px solid #DCE4EE; border-radius: 8px; overflow: hidden;">
            ${testBannerHtml}

            <!-- Header -->
            <tr>
              <td style="background-color: #08294D; padding: 20px 24px 18px 24px; border-bottom: 4px solid #F47B20;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
                  <tr>
                    <td>
                      <div style="font-size: 18px; font-weight: 800; letter-spacing: 0.04em; color: #FFFFFF; margin: 0;">ADR ENTERPRISES</div>
                      <div style="font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: #F47B20; margin-top: 3px;">Civil &bull; Electrical &bull; Infrastructure</div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding-top: 12px;">
                      <div style="font-size: 17px; font-weight: 700; color: #FFFFFF; margin: 0;">New Customer Enquiry</div>
                      <div style="font-size: 13px; color: #CBD5E1; margin-top: 3px; line-height: 1.4;">A new enquiry has been submitted through your official website.</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Compact Enquiry Summary -->
            <tr>
              <td style="padding: 16px 24px 6px 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F2F5F8; border-collapse: collapse; border: 1px solid #DCE4EE; border-radius: 6px;">
                  <tr>
                    <td width="50%" valign="top" style="padding: 10px 12px; font-size: 12px; color: #64748B; border-bottom: 1px solid #DCE4EE;">
                      <div style="font-weight: 700; text-transform: uppercase; font-size: 10px; letter-spacing: 0.05em;">Enquiry Reference</div>
                      <div style="font-size: 13px; font-weight: 800; color: #08294D; margin-top: 2px;">${escapeHtml(reference)}</div>
                    </td>
                    <td width="50%" valign="top" style="padding: 10px 12px; font-size: 12px; color: #64748B; border-bottom: 1px solid #DCE4EE;">
                      <div style="font-weight: 700; text-transform: uppercase; font-size: 10px; letter-spacing: 0.05em;">Enquiry Type</div>
                      <div style="font-size: 13px; font-weight: 700; color: #08294D; margin-top: 2px;">${escapeHtml(readableType)}</div>
                    </td>
                  </tr>
                  <tr>
                    <td width="50%" valign="top" style="padding: 9px 12px; font-size: 12px; color: #64748B;">
                      <span style="font-weight: 700; color: #08294D;">Source:</span> ${escapeHtml(readableSource)}
                    </td>
                    <td width="50%" valign="top" style="padding: 9px 12px; font-size: 12px; color: #64748B;">
                      <span style="font-weight: 700; color: #08294D;">Received:</span> ${escapeHtml(istDate)}, ${escapeHtml(istTime)}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            ${customerSectionHtml}
            ${productSectionHtml}
            ${serviceSectionHtml}

            <!-- Customer Message -->
            <tr>
              <td style="padding: 16px 24px 12px 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #FCF5EC; border-collapse: collapse; border-left: 4px solid #F47B20; border-radius: 4px;">
                  <tr>
                    <td style="padding: 12px 16px;">
                      <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #08294D; margin-bottom: 6px;">Customer Message &amp; Requirements</div>
                      <div style="font-size: 14px; line-height: 1.55; color: #1E293B; white-space: pre-wrap; word-break: break-word; overflow-wrap: anywhere;">${escapeHtml(message)}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            ${actionButtonsHtml}

            <!-- Submission Metadata -->
            <tr>
              <td style="padding: 0 24px 16px 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F8FAFC; border-collapse: collapse; border: 1px solid #E2E8F0; border-radius: 6px;">
                  <tr>
                    <td style="padding: 10px 14px; font-size: 12px; color: #64748B; line-height: 1.5;">
                      <strong style="color: #08294D;">Submitted On:</strong> ${escapeHtml(istDate)} &nbsp;&bull;&nbsp;
                      <strong style="color: #08294D;">Submitted Time:</strong> ${escapeHtml(istTime)}<br />
                      <strong style="color: #08294D;">Reference:</strong> ${escapeHtml(reference)} &nbsp;&bull;&nbsp;
                      <strong style="color: #08294D;">Source:</strong> ${escapeHtml(readableSource)}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Corporate Footer -->
            <tr>
              <td style="background-color: #08294D; padding: 14px 24px; text-align: center;">
                <div style="font-size: 13px; font-weight: 700; color: #FFFFFF; letter-spacing: 0.04em;">ADR ENTERPRISES</div>
                <div style="font-size: 11px; font-weight: 600; color: #F47B20; margin-top: 2px;">Civil &bull; Electrical &bull; Infrastructure</div>
                <div style="font-size: 11px; color: #CBD5E1; margin-top: 6px; line-height: 1.45;">
                  This is an automated enquiry notification generated by the official ADR Enterprises website.<br />
                  Nagercoil, TN &bull; Bengaluru, KA &bull; +91 6361105490
                </div>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`

  return { subject, text, html }
}
