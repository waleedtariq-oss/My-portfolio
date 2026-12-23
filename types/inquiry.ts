export const INQUIRY_TYPES = [
  'distributor',
  'wholesaler',
  'manufacturer',
  'international-supplier',
  'other',
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export const INQUIRY_TYPE_OPTIONS: ReadonlyArray<{ value: InquiryType; label: string }> = [
  { value: 'distributor', label: 'Distributor' },
  { value: 'wholesaler', label: 'Wholesaler' },
  { value: 'manufacturer', label: 'Manufacturer' },
  { value: 'international-supplier', label: 'International supplier' },
  { value: 'other', label: 'Other' },
];

export const INQUIRY_TYPE_LABELS: Record<InquiryType, string> = {
  distributor: 'Distributor',
  wholesaler: 'Wholesaler',
  manufacturer: 'Manufacturer',
  'international-supplier': 'International supplier',
  other: 'Other',
};

export const INQUIRY_FIELDS = [
  'fullName',
  'companyName',
  'email',
  'phone',
  'inquiryType',
  'message',
] as const;

export type InquiryField = (typeof INQUIRY_FIELDS)[number];

export type InquiryFieldErrors = Partial<Record<InquiryField, string>>;

export interface InquiryPayload {
  fullName: string;
  companyName: string;
  email: string;
  phone?: string;
  inquiryType: InquiryType;
  message: string;
  website: string;
  formToken: string;
}

export type InquiryErrorCode =
  | 'VALIDATION_ERROR'
  | 'SUBMISSION_REJECTED'
  | 'RATE_LIMITED'
  | 'DELIVERY_FAILED'
  | 'METHOD_NOT_ALLOWED';

export interface InquirySuccessResponse {
  ok: true;
  message: string;
}

export interface InquiryErrorResponse {
  ok: false;
  code: InquiryErrorCode;
  message: string;
  fieldErrors?: InquiryFieldErrors;
}

export type InquiryResponse = InquirySuccessResponse | InquiryErrorResponse;
