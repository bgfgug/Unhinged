// ─── Dashboard Types ───────────────────────────────────────

export interface DashboardStats {
  ordersToday: number;
  pendingSamples: number;
  pendingVerification: number;
  criticalResults: number;
  ordersChange: number;      // % change from yesterday
  samplesChange: number;
  verificationChange: number;
  criticalChange: number;
}

export interface QueueItem {
  id: string;
  label: string;          // patient name or order ID
  sublabel: string;       // test name or sample type
  status: string;
  priority?: string;
  timestamp: string;
}

export interface WorkloadDataPoint {
  date: string;
  orders: number;
  completed: number;
}
