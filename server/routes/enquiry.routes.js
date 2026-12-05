import { Router } from 'express'
import { getHealth, submitEnquiry } from '../controllers/enquiry.controller.js'
import { enquiryLimiters } from '../middleware/rateLimiter.js'
import { validateEnquiry } from '../middleware/validation.js'

const router = Router()

router.get('/health', getHealth)
router.post('/enquiries', ...enquiryLimiters, validateEnquiry, submitEnquiry)

export default router
