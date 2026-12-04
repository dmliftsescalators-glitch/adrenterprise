import React, { useEffect } from 'react'
import Logo from '../components/Logo'
import './PrivacyPolicy.css'

export default function PrivacyPolicy({ onBackToHome }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="privacy-page">
      {/* Top Header Navigation Bar */}
      <header className="privacy-header-bar">
        <div className="privacy-header-container">
          <a
            href="#home"
            className="privacy-brand-link"
            onClick={(e) => {
              e.preventDefault()
              onBackToHome()
            }}
          >
            <Logo />
          </a>

          <div className="privacy-header-actions">
            <button
              type="button"
              className="btn-privacy-back"
              onClick={onBackToHome}
            >
              &larr; Back to Home
            </button>
            <button
              type="button"
              className="btn-privacy-print"
              onClick={handlePrint}
              aria-label="Print Privacy Policy"
            >
              Print Policy
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="privacy-hero-banner">
        <div className="privacy-hero-container">
          <nav className="privacy-breadcrumbs" aria-label="Breadcrumbs">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                onBackToHome()
              }}
            >
              Home
            </a>
            <span className="breadcrumb-separator">/</span>
            <span>Legal</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Privacy Policy</span>
          </nav>

          <div className="privacy-badge">
            <span className="badge-dot"></span>
            <span>OFFICIAL LEGAL POLICY &bull; LAST UPDATED: 19 NOVEMBER 2026</span>
          </div>

          <h1 className="privacy-main-heading">Privacy Policy</h1>

          <p className="privacy-hero-lead">
            Transparent disclosure on how ADR Enterprises collects, protects, and handles personal and business enquiry information.
          </p>
        </div>
      </div>

      {/* Main Content Layout with Sidebar Navigation */}
      <div className="privacy-layout-container">
        {/* Table of Contents Sticky Sidebar (Desktop) */}
        <aside className="privacy-toc-sidebar" aria-label="Table of Contents">
          <div className="toc-card">
            <h3 className="toc-title">Table of Contents</h3>
            <ul className="toc-list">
              <li><a href="#section-1">1. Introduction</a></li>
              <li><a href="#section-2">2. Information We Collect</a></li>
              <li><a href="#section-3">3. How We Use Information</a></li>
              <li><a href="#section-4">4. Enquiries & Quotations</a></li>
              <li><a href="#section-5">5. Sharing Your Information</a></li>
              <li><a href="#section-6">6. Cookies & Analytics</a></li>
              <li><a href="#section-7">7. Data Security</a></li>
              <li><a href="#section-8">8. Data Retention</a></li>
              <li><a href="#section-9">9. Your Privacy Rights</a></li>
              <li><a href="#section-10">10. Third-Party Websites</a></li>
              <li><a href="#section-11">11. Children&apos;s Privacy</a></li>
              <li><a href="#section-12">12. International Transfers</a></li>
              <li><a href="#section-13">13. Policy Updates</a></li>
              <li><a href="#section-14">14. Contact Us</a></li>
            </ul>
          </div>
        </aside>

        {/* Policy Document Body */}
        <main className="privacy-document-content">
          {/* Section 1 */}
          <section id="section-1" className="policy-section">
            <h2 className="policy-heading">1. Introduction</h2>
            <p>Welcome to <strong>ADR Enterprises</strong>.</p>
            <p>
              ADR Enterprises is a supplier and distributor of electrical products and lighting solutions, providing electrical installation, maintenance and infrastructure-related services across commercial, industrial, institutional, and government sectors.
            </p>
            <p>
              We respect the privacy of individuals who visit our website, submit product or service enquiries, or communicate with us.
            </p>
            <p>
              This Privacy Policy explains how ADR Enterprises collects, uses, stores, shares and protects personal information through its website and related business communications.
            </p>
            <p>
              By using our website, you acknowledge that you have been provided with this Privacy Policy. Where consent is required, we will seek it separately.
            </p>
          </section>

          {/* Section 2 */}
          <section id="section-2" className="policy-section">
            <h2 className="policy-heading">2. Information We Collect</h2>
            <p>
              We may collect the following information when you voluntarily provide it through our website, quotation forms, or direct business communications:
            </p>

            <h3 className="policy-subheading">Personal and Contact Information</h3>
            <ul className="policy-list">
              <li>Full name</li>
              <li>Email address</li>
              <li>Phone or mobile number</li>
              <li>Company or organization name</li>
              <li>Business address or project location</li>
              <li>Other contact information you choose to provide</li>
            </ul>

            <h3 className="policy-subheading">Product and Service Enquiries</h3>
            <p>When you submit an enquiry or request a quotation, we may collect:</p>
            <ul className="policy-list">
              <li>Products or services requested</li>
              <li>Product quantities and required specifications</li>
              <li>Project scope and technical requirements</li>
              <li>Project site location</li>
              <li>Technical details submitted by you</li>
              <li>Enquiry messages and project briefs</li>
              <li>Documents or technical attachments you choose to provide</li>
            </ul>

            <h3 className="policy-subheading">Website Usage Information</h3>
            <p>Depending on the technologies enabled on our website, we may collect technical information such as:</p>
            <ul className="policy-list">
              <li>IP address and approximate geographic location</li>
              <li>Browser type, version, and device operating system</li>
              <li>Pages viewed and navigation paths</li>
              <li>Approximate visit time and duration</li>
              <li>Website interaction and session information</li>
              <li>Essential cookies or similar identifiers</li>
            </ul>
            <p>We collect only information reasonably necessary for our stated business purposes.</p>
          </section>

          {/* Section 3 */}
          <section id="section-3" className="policy-section">
            <h2 className="policy-heading">3. How We Use Your Information</h2>
            <p>ADR Enterprises may use personal information to:</p>
            <ol className="policy-ordered-list">
              <li>Respond promptly to customer enquiries and quotation requests.</li>
              <li>Prepare and provide accurate product specifications and commercial quotations.</li>
              <li>Communicate regarding electrical products, availability, and delivery logistics.</li>
              <li>Discuss on-site technical requirements and turnkey project execution.</li>
              <li>Coordinate customer support, warranty assistance, and service requests.</li>
              <li>Maintain accurate and compliant business, taxation, and billing records.</li>
              <li>Improve website performance, user experience, and technical security.</li>
              <li>Comply with applicable legal, statutory, and contractual obligations.</li>
            </ol>
            <p>
              We will not use personal information for unrelated purposes without an appropriate legal basis or required consent.
            </p>
          </section>

          {/* Section 4 */}
          <section id="section-4" className="policy-section">
            <h2 className="policy-heading">4. Product Enquiries and Quotation Requests</h2>
            <p>
              When you select a product or service from our catalogue showroom and submit an enquiry, we may use your contact information and submitted requirements to respond.
            </p>
            <p>This may include contacting you by telephone or email to:</p>
            <ul className="policy-list">
              <li>Clarify product requirements and quantities.</li>
              <li>Discuss brand preferences (e.g. Havells, Crompton, Polycab, Paragon, Grandlay, Greaves Cotton, Sintex, Subham Poles).</li>
              <li>Provide manufacturer availability, datasheets, and lead times.</li>
              <li>Prepare formal B2B commercial quotations.</li>
              <li>Coordinate project-related logistics and installation schedules.</li>
            </ul>
            <p>
              Submitting an enquiry does not automatically subscribe you to unsolicited promotional communications. Where required, separate consent will be obtained for marketing communications.
            </p>
          </section>

          {/* Section 5 */}
          <section id="section-5" className="policy-section">
            <h2 className="policy-heading">5. Sharing Your Information</h2>
            <div className="policy-alert-box">
              <strong>We do not sell personal information.</strong>
            </div>
            <p>
              We may share relevant information with verified service providers, manufacturer partners, or logistical business contacts only when reasonably necessary to:
            </p>
            <ul className="policy-list">
              <li>Respond to an enquiry or technical tender.</li>
              <li>Prepare an authentic manufacturer-backed quotation.</li>
              <li>Coordinate supply chain and manufacturer dispatch.</li>
              <li>Arrange freight delivery, site offloading, or on-site installation.</li>
              <li>Provide requested electrical contracting or maintenance services.</li>
              <li>Operate, host, and maintain website cybersecurity.</li>
              <li>Meet applicable statutory and legal requirements.</li>
            </ul>
            <p>
              Such sharing is strictly limited to the specific information required for the relevant operational purpose and subject to appropriate confidentiality safeguards.
            </p>
          </section>

          {/* Section 6 */}
          <section id="section-6" className="policy-section">
            <h2 className="policy-heading">6. Cookies and Website Analytics</h2>
            <p>Our website may use cookies or similar technologies to support its core functionality.</p>
            <p>Depending on the services enabled, these may include:</p>
            <ul className="policy-list">
              <li><strong>Essential functionality cookies:</strong> Required for page navigation, session persistence, and responsive interactive components.</li>
              <li><strong>Website preference cookies:</strong> Remembering user interface settings such as animation preferences or search filters.</li>
              <li><strong>Security-related technologies:</strong> Safeguarding enquiry forms against spam, abuse, or unauthorized automated requests.</li>
            </ul>
            <p>
              Where required by applicable law, we provide appropriate notice and obtain consent before using non-essential tracking technologies. You may also manage cookies directly through your browser settings.
            </p>
          </section>

          {/* Section 7 */}
          <section id="section-7" className="policy-section">
            <h2 className="policy-heading">7. Data Security</h2>
            <p>
              ADR Enterprises takes reasonable and appropriate technical and organizational measures to protect personal information against unauthorized access, disclosure, alteration, misuse, and accidental loss.
            </p>
            <p>These safeguards include:</p>
            <ul className="policy-list">
              <li>Encrypted HTTPS data transmission across the website.</li>
              <li>Restricted, role-based access to customer quotation records.</li>
              <li>Access controls limited exclusively to authorized engineering and sales personnel.</li>
              <li>Routine security monitoring and technical infrastructure maintenance.</li>
            </ul>
            <p>
              However, no electronic transmission over the internet or storage system can be guaranteed to be 100% impenetrable. We encourage users never to submit passwords, financial credentials, or unnecessary sensitive personal data through general enquiry forms.
            </p>
          </section>

          {/* Section 8 */}
          <section id="section-8" className="policy-section">
            <h2 className="policy-heading">8. Data Retention</h2>
            <p>We retain personal information only for as long as reasonably necessary to:</p>
            <ul className="policy-list">
              <li>Respond comprehensively to project enquiries.</li>
              <li>Manage quotations, contracts, and commercial communications.</li>
              <li>Deliver requested electrical products and infrastructure services.</li>
              <li>Maintain legitimate statutory, taxation, and accounting records.</li>
              <li>Fulfil applicable regulatory obligations under Indian law.</li>
            </ul>
            <p>
              Once information is no longer needed for legitimate business or statutory purposes, it is securely deleted, purged, or anonymized in accordance with applicable standard operating procedures.
            </p>
          </section>

          {/* Section 9 */}
          <section id="section-9" className="policy-section">
            <h2 className="policy-heading">9. Your Privacy Rights</h2>
            <p>Subject to applicable Indian laws and regulations, you may be entitled to request:</p>
            <ul className="policy-list">
              <li>Information regarding how your personal data is processed.</li>
              <li>Access to your relevant personal information held by us.</li>
              <li>Correction or updating of inaccurate, outdated, or incomplete data.</li>
              <li>Erasure of your personal records where applicable under law.</li>
              <li>Withdrawal of consent where processing relies solely on consent.</li>
              <li>Resolution of any privacy-related questions or grievances.</li>
            </ul>
            <p>
              You can contact our designated privacy contact using the information in Section 14 below. We will review and respond to requests in accordance with applicable legal timeframes.
            </p>
            <p>
              Withdrawal of consent will not affect the lawfulness of any processing carried out prior to such withdrawal.
            </p>
          </section>

          {/* Section 10 */}
          <section id="section-10" className="policy-section">
            <h2 className="policy-heading">10. Third-Party Websites</h2>
            <p>
              Our website may contain external links to manufacturer websites, authorized brand portals, or industry partners (e.g. Havells, Crompton, Polycab, Greaves Cotton, Sintex).
            </p>
            <p>
              ADR Enterprises does not control and is not responsible for the privacy practices, cookie policies, or content of external third-party sites. We encourage visitors to review the privacy policies of external websites before submitting personal information.
            </p>
          </section>

          {/* Section 11 */}
          <section id="section-11" className="policy-section">
            <h2 className="policy-heading">11. Children&apos;s Privacy</h2>
            <p>
              Our website is intended strictly for commercial business customers, contractors, engineers, and individuals seeking professional electrical products or services.
            </p>
            <p>
              We do not intentionally or knowingly collect personal information from children under the age of 18. Where we become aware that such information has been received without appropriate legal authorization, we will take immediate steps to delete it.
            </p>
          </section>

          {/* Section 12 */}
          <section id="section-12" className="policy-section">
            <h2 className="policy-heading">12. International Data Transfers</h2>
            <p>
              ADR Enterprises operates primarily within India. If personal data or communications are processed or stored using cloud infrastructure, communication servers, or hosting facilities located outside India, we ensure that appropriate data protection safeguards and contractual standards are maintained in compliance with applicable law.
            </p>
          </section>

          {/* Section 13 */}
          <section id="section-13" className="policy-section">
            <h2 className="policy-heading">13. Changes to This Privacy Policy</h2>
            <p>
              ADR Enterprises reserves the right to update this Privacy Policy periodically to reflect changes in our website capabilities, business operations, or statutory requirements.
            </p>
            <p>
              When updates are made, the revised policy will be posted on this page with an updated &ldquo;Last Updated&rdquo; date at the top. We encourage visitors to review this page periodically to stay informed.
            </p>
          </section>

          {/* Section 14 */}
          <section id="section-14" className="policy-section contact-policy-section">
            <h2 className="policy-heading">14. Contact Us</h2>
            <p>
              If you have any questions regarding this Privacy Policy, wish to exercise your data rights, or want to submit an enquiry, please contact us through any of the channels below:
            </p>

            <div className="policy-contact-card">
              <div className="contact-company-title">ADR Enterprises</div>
              <div className="contact-meta-row">
                <span className="meta-icon" aria-hidden="true">&#x1F4CD;</span>
                <div>
                  <strong>Registered Head Office:</strong><br />
                  4/94 D, 1st Floor, Kanyankulam, Parvathipuram,<br />
                  Nagercoil, Kanniyakumari, Tamil Nadu - 629003, India<br /><br />
                  <strong>Branch Office:</strong><br />
                  NO.40, 4th Cross, 1st Main Rd, Anjanappa Layout, K Narayanapura, Kothanur, Bengaluru – 560077, Karnataka, India
                </div>
              </div>

              <div className="contact-meta-row">
                <span className="meta-icon" aria-hidden="true">&#x2709;</span>
                <div>
                  <strong>Official Emails:</strong><br />
                  <a href="mailto:project.adrenterprise@gmail.com">project.adrenterprise@gmail.com</a><br />
                  <a href="mailto:salesadrenterprises@gmail.com">salesadrenterprises@gmail.com</a>
                </div>
              </div>

              <div className="contact-meta-row">
                <span className="meta-icon" aria-hidden="true">&#x260E;</span>
                <div>
                  <strong>Direct Phone:</strong><br />
                  <a href="tel:+916361105490">+91 6361105490</a>
                </div>
              </div>

              <div className="contact-meta-row">
                <span className="meta-icon" aria-hidden="true">&#x1F5C4;</span>
                <div>
                  <strong>GSTIN & Licensures:</strong><br />
                  GSTIN: <code>33CHMPR3201H1ZI</code><br />
                  Class 1 Licensed Electrical Contractor &bull; Lift License Holder &bull; Class 1 Civil Contractor
                </div>
              </div>

              <div className="contact-meta-row">
                <span className="meta-icon" aria-hidden="true">&#x1F464;</span>
                <div>
                  <strong>Privacy & Grievance Contact:</strong><br />
                  Authorized Privacy & Compliance Officer, ADR Enterprises
                </div>
              </div>
            </div>
          </section>

          {/* Bottom Back Button */}
          <div className="policy-bottom-actions">
            <button
              type="button"
              className="btn-privacy-back bottom"
              onClick={onBackToHome}
            >
              &larr; Back to Main Website
            </button>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="privacy-page-footer">
        <div className="privacy-footer-inner">
          <p>&copy; 2026 ADR Enterprises. All Rights Reserved.</p>
          <p className="footer-subtext">Committed to Quality. Driven by Trust. Powering a Better Tomorrow.</p>
        </div>
      </footer>
    </div>
  )
}
