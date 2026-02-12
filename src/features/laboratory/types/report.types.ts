// ─── Report Types ──────────────────────────────────────────

export type ReportStatus = 'PENDING' | 'VERIFIED' | 'RELEASED';

export interface Report {
  id: string;
  orderId: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  tests: string[];
  status: ReportStatus;
  verifiedBy?: string;
  verifiedAt?: string;
  releasedBy?: string;
  releasedAt?: string;
  pdfUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReportFilters {
  search?: string;
  status?: ReportStatus;
  dateFrom?: string;
  dateTo?: string;
  page: number;
  pageSize: number;
}
