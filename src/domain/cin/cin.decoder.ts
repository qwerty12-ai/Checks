
import {
  CIN_COMPANY_TYPES,
  CIN_LISTING_STATUSES,
} from './cin.constants'

import type { ValidCin } from './cin.types'

const CIN_STATE_CODES: Record<string, string> = {
  AN: 'Andaman and Nicobar Islands',
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  CG: 'Chhattisgarh',
  CH: 'Chandigarh',
  DD: 'Daman and Diu',
  DH: 'Dadra and Nagar Haveli',
  DL: 'Delhi',
  GA: 'Goa',
  GJ: 'Gujarat',
  HR: 'Haryana',
  HP: 'Himachal Pradesh',
  JK: 'Jammu and Kashmir',
  JH: 'Jharkhand',
  KA: 'Karnataka',
  KL: 'Kerala',
  LD: 'Lakshadweep',
  LA: 'Ladakh',
  MP: 'Madhya Pradesh',
  MH: 'Maharashtra',
  MN: 'Manipur',
  ML: 'Meghalaya',
  MZ: 'Mizoram',
  NL: 'Nagaland',
  OD: 'Odisha',
  OR: 'Odisha',
  PB: 'Punjab',
  PY: 'Puducherry',
  RJ: 'Rajasthan',
  SK: 'Sikkim',
  TN: 'Tamil Nadu',
  TR: 'Tripura',
  TS: 'Telangana',
  TG: 'Telangana',
  UK: 'Uttarakhand',
  UL: 'Uttarakhand',
  UP: 'Uttar Pradesh',
  WB: 'West Bengal',
}

export interface DecodedCin {
  listingStatus: string
  industryCode: string
  stateCode: string
  stateName: string | null
  incorporationYear: number
  companyTypeCode: string
  companyType: string | null
  registrationNumber: string
}

export function decodeCin(cin: ValidCin): DecodedCin {
  const value = cin.normalized

  const listingStatusCode = value.slice(
    0,
    1,
  ) as keyof typeof CIN_LISTING_STATUSES

  const stateCode = value.slice(6, 8)
  const companyTypeCode = value.slice(12, 15)

  return {
    listingStatus: CIN_LISTING_STATUSES[listingStatusCode],
    industryCode: value.slice(1, 6),
    stateCode,
    stateName: CIN_STATE_CODES[stateCode] ?? null,
    incorporationYear: Number(value.slice(8, 12)),
    companyTypeCode,
    companyType:
      CIN_COMPANY_TYPES[
        companyTypeCode as keyof typeof CIN_COMPANY_TYPES
      ] ?? null,
    registrationNumber: value.slice(15, 21),
  }
}
