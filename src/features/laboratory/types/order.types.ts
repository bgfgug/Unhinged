// ─── Order Types ───────────────────────────────────────────

export type OrderStatus =
  | 'ORDERED'
  | 'SAMPLE_COLLECTED'
  | 'IN_PROCESS'
  | 'COMPLETED'
  | 'VERIFIED'
  | 'RELEASED'
  | 'CANCELLED';

export type OrderPriority = 'ROUTINE' | 'URGENT' | 'STAT';

export interface Order {
  id: string;
  orderId: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  tests: OrderTest[];
  status: OrderStatus;
  priority: OrderPriority;
  clinicalNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderTest {
  testId: string;
  testName: string;
  testCode: string;
  categoryId: string;
  categoryName: string;
}

export interface OrderFilters {
  search?: string;
  status?: OrderStatus;
  priority?: OrderPriority;
  doctorId?: string;
  dateFrom?: string;
  dateTo?: string;
  page: number;
  pageSize: number;
}

export interface CreateOrderPayload {
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  testIds: string[];
  priority: OrderPriority;
  clinicalNotes?: string;
}
