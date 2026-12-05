import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { buildEnquiryEmail } from '../templates/enquiryEmail.js'
import { createEnquiryMetadata } from '../utils/enquiryReference.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const outputDir = path.resolve(__dirname, '../../scratch/email-previews')

const SAMPLES = [
  {
    slug: '01-general-contact-enquiry',
    label: '1. General Contact Enquiry',
    data: {
      enquiryType: 'contact_enquiry',
      enquirySource: 'website_contact_form',
      fullName: 'Meera Deshmukh',
      companyName: 'Apex Industrial Consultants',
      email: 'meera.deshmukh@example.com',
      phone: '+91 9845012345',
      phoneNormalized: '+919845012345',
      location: 'Bengaluru, Karnataka',
      productCategory: 'Other Enquiry',
      message:
        'Hello ADR Enterprises team,\n\nWe are reviewing empanelled Class 1 electrical and civil contractors for an upcoming commercial warehouse campus near Devanahalli.\nPlease let us know a convenient time for a capability discussion.',
    },
  },
  {
    slug: '02-product-enquiry',
    label: '2. Product Enquiry (Switchgear)',
    data: {
      enquiryType: 'product_enquiry',
      enquirySource: 'product_catalogue_modal',
      fullName: 'Karthik Reddy',
      companyName: 'Southern Metro Infra Pvt Ltd',
      email: 'karthik.reddy@example.com',
      phone: '+91 9880112233',
      phoneNormalized: '+919880112233',
      location: 'Chennai, Tamil Nadu',
      productCategory: 'Switchgear',
      productName: 'MCCB Molded Case Circuit Breaker',
      productBrand: 'L&T',
      productModel: 'DN2-250D (4P, 250A, 36kA)',
      quantity: '25 Units',
      message:
        'Please share commercial pricing, current stock lead time, and factory test certificates for 25 numbers of 250A 4-pole MCCBs.',
    },
  },
  {
    slug: '03-dg-set-enquiry',
    label: '3. DG Set Enquiry (200 kVA)',
    data: {
      enquiryType: 'product_enquiry',
      enquirySource: 'product_catalogue_modal',
      fullName: 'Suresh Iyer',
      companyName: 'Coastal Cold Chain Logistics',
      email: 'suresh.iyer@example.com',
      phone: '+91 9845123456',
      phoneNormalized: '+919845123456',
      alternatePhone: '+91 9443123456',
      location: 'Mangaluru, Karnataka',
      productCategory: 'DG Sets',
      selectedSegment: 'Commercial & Industrial DG Sets',
      productName: 'Greaves Cotton Commercial & Industrial Diesel Generator Sets',
      productBrand: 'Greaves Cotton',
      productModel: 'GPWII-PIV-200M / GPWII-PIV-200C',
      capacityRating: '200 kVA',
      quantity: '2 Units',
      message:
        'Enquiry regarding 200 kVA silent DG set for cold-storage prime backup.\nPlease share CPCB-IV+ emission compliance datasheet, acoustic canopy dimensions, and delivery schedule to Mangaluru.',
    },
  },
  {
    slug: '04-civil-construction-enquiry',
    label: '4. Civil Construction Enquiry',
    data: {
      enquiryType: 'civil_enquiry',
      enquirySource: 'website_contact_form',
      fullName: 'Prakash Gowda',
      companyName: 'Nandi Estates & Developers',
      email: 'prakash.gowda@example.com',
      phone: '+91 9900112233',
      phoneNormalized: '+919900112233',
      location: 'Bengaluru North',
      projectAddress: 'Survey No. 48, Yelahanka Hobli, Bengaluru',
      selectedService: 'Layout Development & Turnkey Building Construction',
      productCategory: 'Electrical Contracting & Turnkey Projects',
      projectRequirements:
        '14-acre plotted residential layout: RCC box drains, internal asphalt roads, underground UG cable ducts, and commercial clubhouse block.',
      message:
        'We need a consolidated civil + utility layout quotation including UG electrification scope for a 14-acre residential layout.',
    },
  },
  {
    slug: '05-electrical-infrastructure-enquiry',
    label: '5. Electrical Infrastructure Enquiry',
    data: {
      enquiryType: 'electrical_enquiry',
      enquirySource: 'website_contact_form',
      fullName: 'Ananya Rao',
      companyName: 'Kaveri Precision Castings',
      email: 'ananya.rao@example.com',
      phone: '+91 9740112233',
      phoneNormalized: '+919740112233',
      location: 'Peenya Industrial Area, Bengaluru',
      selectedService: 'Transformer Installation & HT Panels',
      productCategory: 'Electrical Contracting & Turnkey Projects',
      projectRequirements:
        '11kV VCB HT panel installation, 630 kVA step-down transformer yard, HT/LT XLPE armoured cable laying, and BESCOM/CEIG statutory liaison.',
      message:
        'Requesting site inspection and turnkey quotation for upgrading our plant load to 630 kVA with new HT metering and APFC panels.',
    },
  },
  {
    slug: '06-quotation-request',
    label: '6. Quotation Request (Slide for Quote)',
    data: {
      enquiryType: 'quotation_request',
      enquirySource: 'navbar_slide_for_quote',
      fullName: 'Vikram Sharma',
      companyName: 'Highland Highway Infrastructure',
      email: 'vikram.sharma@example.com',
      phone: '+91 9811223344',
      phoneNormalized: '+919811223344',
      location: 'Coimbatore, Tamil Nadu',
      productCategory: 'Lighting Products',
      quantity: '150 Sets',
      message:
        'Requesting formal B2B quotation for 120W IP66 LED street light luminaires with 9m galvanized octagonal poles for an industrial access corridor.',
    },
  },
]

fs.mkdirSync(outputDir, { recursive: true })

const links = []
for (const sample of SAMPLES) {
  const meta = createEnquiryMetadata()
  const payload = { ...meta, ...sample.data }
  const { subject, html, text } = buildEnquiryEmail(payload)

  const htmlFile = `${sample.slug}.html`
  const txtFile = `${sample.slug}.txt`
  fs.writeFileSync(path.join(outputDir, htmlFile), html, 'utf8')
  fs.writeFileSync(path.join(outputDir, txtFile), `Subject: ${subject}\n\n${text}`, 'utf8')

  links.push({ ...sample, subject, htmlFile, txtFile })
}

const indexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>ADR Enterprises — Email Template Previews</title>
    <style>
      body { font-family: Arial, sans-serif; background: #F2F5F8; color: #08294D; margin: 0; padding: 24px; }
      .wrap { max-width: 760px; margin: 0 auto; background: #FFFFFF; border-radius: 10px; border: 1px solid #DCE4EE; padding: 24px; }
      h1 { margin: 0 0 6px; font-size: 20px; }
      p { color: #64748B; font-size: 13px; margin: 0 0 18px; }
      ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
      li { border: 1px solid #E2E8F0; border-radius: 6px; padding: 12px 14px; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
      .sub { font-size: 12px; color: #64748B; margin-top: 3px; }
      a { color: #FFFFFF; background: #08294D; padding: 6px 12px; border-radius: 5px; text-decoration: none; font-size: 12px; font-weight: 700; }
      a.txt { background: #F47B20; }
    </style>
  </head>
  <body>
    <div class="wrap">
      <h1>ADR Enterprises — Local Email Template Previews</h1>
      <p>Development-only local preview artifacts generated with fictional enquiry data (no SMTP credentials required, no emails sent).</p>
      <ul>
        ${links
          .map(
            (l) => `<li>
              <div>
                <strong>${l.label}</strong>
                <div class="sub">Subject: ${l.subject}</div>
              </div>
              <div>
                <a href="${l.htmlFile}" target="_blank">View HTML</a>
                <a class="txt" href="${l.txtFile}" target="_blank">View Text</a>
              </div>
            </li>`
          )
          .join('\n')}
      </ul>
    </div>
  </body>
</html>`

fs.writeFileSync(path.join(outputDir, 'index.html'), indexHtml, 'utf8')
console.log(`Generated ${links.length} HTML + TXT email previews in ${outputDir}`)
for (const l of links) {
  console.log(` - ${l.label}: ${l.htmlFile} | Subject="${l.subject}"`)
}
