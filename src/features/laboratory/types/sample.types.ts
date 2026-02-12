// ─── Sample Types ──────────────────────────────────────────

export type SampleStatus =
  | 'PENDING'
  | 'COLLECTED'
  | 'RECEIVED'
  | 'IN_PROCESS'
  | 'COMPLETED'
  | 'REJECTED';

export type SampleType = 'BLOOD' | 'URINE' | 'SERUM' | 'PLASMA' | 'CSF' | 'SWAB' | 'TISSUE' | 'OTHER';

export interface Sample {
  id: string;
  barcode: string;
  orderId: string;
  patientId: string;
  patientName: string;
  sampleType: SampleType;
  testName: string;
  testCode: string;
  status: SampleStatus;
  collectedAt?: string;
  receivedAt?: string;
  processedAt?: string;
  rejectionReason?: string;
  collectedBy?: string;
  receivedBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SampleFilters {
  search?: string;
  status?: SampleStatus;
  sampleType?: SampleType;
  dateFrom?: string;
  dateTo?: string;
  page: number;
  pageSize: number;
}
