export type OrderStatus = 'ORDERED' | 'SAMPLE_COLLECTED' | 'IN_PROCESS' | 'COMPLETED' | 'VERIFIED' | 'RELEASED' | 'CANCELLED';
export type SampleStatus = 'PENDING' | 'COLLECTED' | 'RECEIVED' | 'IN_PROCESS' | 'COMPLETED' | 'REJECTED';
export type ResultStatus = 'PENDING' | 'ENTERED' | 'VERIFIED' | 'RELEASED';
export type ReportStatus = 'PENDING' | 'VERIFIED' | 'RELEASED';

export const STATUS_COLORS: Record<string, string> = {
  ORDERED: '#3b82f6',
  SAMPLE_COLLECTED: '#f97316',
  IN_PROCESS: '#8b5cf6',
  COMPLETED: '#14b8a6',
  VERIFIED: '#22c55e',
  RELEASED: '#10b981',
  CANCELLED: '#6b7280',
  PENDING: '#f59e0b',
  COLLECTED: '#f97316',
  RECEIVED: '#0ea5e9',
  REJECTED: '#ef4444',
  ENTERED: '#6366f1',
  CRITICAL: '#ef4444',
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  ORDERED: 'Ordered',
  SAMPLE_COLLECTED: 'Sample Collected',
  IN_PROCESS: 'In Process',
  COMPLETED: 'Completed',
  VERIFIED: 'Verified',
  RELEASED: 'Released',
  CANCELLED: 'Cancelled',
};

export const SAMPLE_STATUS_LABELS: Record<SampleStatus, string> = {
  PENDING: 'Pending',
  COLLECTED: 'Collected',
  RECEIVED: 'Received',
  IN_PROCESS: 'In Process',
  COMPLETED: 'Completed',
  REJECTED: 'Rejected',
};
