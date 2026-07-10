import { BOOKING_URL, CONTACT_EMAIL } from '@/lib/constants'

/**
 * Shared Hive CTA targets. Cloud waitlist opens an email; Enterprise inquiries
 * route to the booking page (per task 5 copy overrides).
 */
export const WAITLIST_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Hive waitlist')}`
export const ENTERPRISE_HREF = BOOKING_URL
