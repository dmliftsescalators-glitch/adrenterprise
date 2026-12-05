import dotenv from 'dotenv'
import { getMailConfig, getMissingMailVars } from '../config/mail.config.js'
import {
  resetMailTransporterCache,
  sendEnquiryNotification,
} from '../services/email.service.js'
import { createEnquiryMetadata } from '../utils/enquiryReference.js'

dotenv.config({ path: '.env.local', quiet: true })
dotenv.config({ quiet: true })

async function main() {
  const missing = getMissingMailVars()
  if (missing.length > 0) {
    console.error('Cannot send test email: missing environment variables:', missing.join(', '))
    console.error('Configure your private local .env file and verify with npm run mail:verify first.')
    process.exitCode = 1
    return
  }

  const cfg = getMailConfig()
  const metadata = createEnquiryMetadata()

  const fictionalTestEnquiry = {
    ...metadata,
    enquiryType: 'product_enquiry',
    enquirySource: 'private_cli_mail_test',
    fullName: 'Aarav Kulkarni (Fictional Test Customer)',
    companyName: 'Test Infrastructure Works (Sample)',
    email: 'aarav.kulkarni@example.com',
    phone: '+91 9876543210',
    phoneNormalized: '+919876543210',
    location: 'Bengaluru (Sample)',
    productCategory: 'DG Sets',
    productName: 'Greaves Silent Diesel Generator',
    productBrand: 'Greaves Cotton',
    capacityRating: '100 kVA',
    quantity: '1 Unit',
    message:
      'TEST EMAIL: Fictional test enquiry sent via npm run mail:test to verify SMTP delivery and Reply-To formatting.',
  }

  console.log('Sending clearly marked [TEST] email to ENQUIRY_RECEIVER_EMAIL:', cfg.to)

  try {
    const result = await sendEnquiryNotification(fictionalTestEnquiry, { isTestEmail: true })
    if (result.success) {
      console.log('SMTP accepted test email:', {
        reference: fictionalTestEnquiry.reference,
        deliveryStatus: result.deliveryStatus,
        messageId: result.messageId,
        acceptedCount: result.acceptedCount,
        rejectedCount: result.rejectedCount,
      })
      console.log('Important: Manually check the target inbox (and Spam/Junk) to confirm actual arrival.')
    } else {
      console.error('Test email delivery failed:', {
        reference: fictionalTestEnquiry.reference,
        deliveryStatus: result.deliveryStatus,
        message: result.message,
      })
      process.exitCode = 1
    }
  } finally {
    resetMailTransporterCache()
  }
}

main()
