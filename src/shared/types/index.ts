// ─── Pagination ────────────────────────────────────────────
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
}

// ─── API Response Wrappers ─────────────────────────────────
export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}

// ─── User & Roles ──────────────────────────────────────────
export type UserRole = 'reception' | 'technician' | 'pathologist' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  roles: UserRole[];
  isActive: boolean;
  createdAt: string;
}

// ─── Common ────────────────────────────────────────────────
export interface SelectOption {
  label: string;
  value: string;
}

export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  column: string;
  direction: SortDirection;
}
