export type LegalDocumentType =
  | 'terms_of_service'
  | 'privacy_policy'
  | 'consumer_health_biometric_policy'

export interface LegalDocumentDescriptor {
  type: LegalDocumentType
  version: string
  effectiveDate: string
}

export const LEGAL_DOCUMENTS: Record<LegalDocumentType, LegalDocumentDescriptor> = {
  terms_of_service: {
    type: 'terms_of_service',
    version: 'tos-2026.12.04',
    effectiveDate: '2026-12-04',
  },
  privacy_policy: {
    type: 'privacy_policy',
    version: 'privacy-2026.12.04',
    effectiveDate: '2026-12-04',
  },
  consumer_health_biometric_policy: {
    type: 'consumer_health_biometric_policy',
    version: 'chd-bipa-2026.12.04',
    effectiveDate: '2026-12-04',
  },
}

export const MA_HEALTH_CLUB_STATUTORY_NOTICE =
  'CONSUMER’S RIGHT OF CANCELLATION (M.G.L. c. 93, §§ 81–82): You may cancel a qualifying training contract without any penalty or further obligation by delivering written or electronic notice (via your Stripe customer portal or email to scott@forge-athletic.app) within three (3) business days from the date of agreement, receiving a full refund within 15 days. Statutory pro-rata cancellation and refund rights also apply in the event of medically documented disability or death.'
