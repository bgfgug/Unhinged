import apiClient from '@/shared/lib/apiClient';
import type { AuditEntry, AuditFilters } from '../types/audit.types';
import type { PaginatedResponse } from '@/shared/types';

export const auditKeys = {
  all: ['audit'] as const,
  lists: () => [...auditKeys.all, 'list'] as const,
  list: (filters: AuditFilters) => [...auditKeys.lists(), filters] as const,
};

export const auditApi = {
  getAll: (filters: AuditFilters): Promise<PaginatedResponse<AuditEntry>> =>
    apiClient.get('/audit', { params: filters }),
};
