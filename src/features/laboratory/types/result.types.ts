// ─── Result Types ──────────────────────────────────────────

export type ResultStatus = 'PENDING' | 'ENTERED' | 'VERIFIED' | 'RELEASED';
export type ResultSource = 'MANUAL' | 'MACHINE';

export interface ResultParameter {
  parameterId: string;
  parameterName: string;
  value: string;
  unit: string;
  referenceMin?: number;
  referenceMax?: number;
  referenceRange: string;
  isCritical: boolean;
  isAbnormal: boolean;
  source: ResultSource;
  machineName?: string;
  importedAt?: string;
}

export interface Result {
  id: string;
  orderId: string;
  testId: string;
  testName: string;
  testCode: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  sampleBarcode: string;
  status: ResultStatus;
  parameters: ResultParameter[];
  enteredBy?: string;
  verifiedBy?: string;
  enteredAt?: string;
  verifiedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DraftResult {
  orderId: string;
  testId: string;
  parameters: Record<string, string>; // parameterId → value
  lastSaved: string;
  isDirty: boolean;
}

export interface CriticalResult {
  id: string;
  orderId: string;
  testName: string;
  parameterName: string;
  value: string;
  referenceRange: string;
  patientName: string;
  acknowledgedAt?: string;
  acknowledgedBy?: string;
}

export interface ResultFilters {
  search?: string;
  status?: ResultStatus;
  dateFrom?: string;
  dateTo?: string;
  page: number;
  pageSize: number;
}
