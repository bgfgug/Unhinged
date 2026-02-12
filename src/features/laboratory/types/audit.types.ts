// ─── Audit Types ───────────────────────────────────────────

export type AuditAction =
  | 'RESULT_ENTERED'
  | 'RESULT_MODIFIED'
  | 'REPORT_VERIFIED'
  | 'REPORT_RELEASED'
  | 'SAMPLE_COLLECTED'
  | 'SAMPLE_RECEIVED'
  | 'SAMPLE_REJECTED'
  | 'ORDER_CREATED'
  | 'ORDER_CANCELLED'
  | 'CRITICAL_ACKNOWLEDGED';

export interface AuditEntry {
  id: string;
  entityType: string;
  entityId: string;
  action: AuditAction;
  userId: string;
  userName: string;
  oldValue?: string;
  newValue?: string;
  timestamp: string;
  ipAddress?: string;
}

export interface AuditFilters {
  entityType?: string;
  entityId?: string;
  action?: AuditAction;
  userId?: string;
  dateFrom?: string;
  dateTo?: string;
  page: number;
  pageSize: number;
}
