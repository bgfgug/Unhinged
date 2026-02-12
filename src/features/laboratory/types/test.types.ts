// ─── Test Catalog Types ────────────────────────────────────

export interface TestCategory {
  id: string;
  name: string;
  description?: string;
  testCount: number;
  createdAt: string;
}

export interface LabTest {
  id: string;
  name: string;
  code: string;
  categoryId: string;
  categoryName: string;
  sampleType: string;
  price: number;
  turnaroundTime: string;
  parameters: TestParameter[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TestParameter {
  id: string;
  name: string;
  unit: string;
  referenceMin?: number;
  referenceMax?: number;
  referenceRange: string;
  criticalMin?: number;
  criticalMax?: number;
  dataType: 'numeric' | 'text' | 'select';
  options?: string[]; // for select type
}

export interface TestFilters {
  search?: string;
  categoryId?: string;
  isActive?: boolean;
  page: number;
  pageSize: number;
}
