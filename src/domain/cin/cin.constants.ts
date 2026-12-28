/**
 * CIN structural constants.
 *
 * Reference:
 * Government of India, Annual Survey of Industries
 * Instruction Manual 2024-25.
 */

export const CIN_LENGTH = 21

export const CIN_SEGMENTS = {
  listingStatus: { start: 0, end: 1, length: 1 },
  industryCode: { start: 1, end: 6, length: 5 },
  stateCode: { start: 6, end: 8, length: 2 },
  incorporationYear: { start: 8, end: 12, length: 4 },
  companyType: { start: 12, end: 15, length: 3 },
  registrationNumber: { start: 15, end: 21, length: 6 },
} as const

export const CIN_LISTING_STATUSES = {
  L: 'Listed',
  U: 'Unlisted',
} as const

export const CIN_COMPANY_TYPES = {
  GOI: 'Union Government company',
  SGC: 'State Government company',
  PLC: 'Public limited Indian non-government company',
  OPC: 'One Person Company',
  PTC: 'Private limited Indian non-government company',
  FLC: 'Public limited foreign company incorporated in India',
  FTC: 'Private limited foreign company incorporated in India',
  ULL: 'Unlimited liability public company',
  ULT: 'Unlimited liability private company',
  GAP: 'Guarantee and association public',
  GAT: 'Guarantee and association private',
  NPL: 'Section 25 company',
} as const

export const CIN_PATTERNS = {
  numeric: /^\d+$/,
  alphabetic: /^[A-Z]+$/,
} as const
