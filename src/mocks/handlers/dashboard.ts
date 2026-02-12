import { http, HttpResponse, delay } from 'msw';
import { db } from '../data/database';

export const dashboardHandlers = [
  http.get('/api/lab/dashboard/stats', async () => {
    await delay(200);
    return HttpResponse.json(db.dashboardStats);
  }),

  http.get('/api/lab/dashboard/sample-queue', async () => {
    await delay(200);
    const queue = db.samples
      .filter((s) => ['PENDING', 'COLLECTED'].includes(s.status))
      .slice(0, 10)
      .map((s) => ({
        id: s.id,
        label: s.patientName,
        sublabel: `${s.testName} (${s.barcode})`,
        status: s.status,
        priority: db.orders.find((o) => o.id === s.orderId)?.priority,
        timestamp: s.createdAt,
      }));
    return HttpResponse.json(queue);
  }),

  http.get('/api/lab/dashboard/processing-queue', async () => {
    await delay(200);
    const queue = db.samples
      .filter((s) => ['RECEIVED', 'IN_PROCESS'].includes(s.status))
      .slice(0, 10)
      .map((s) => ({
        id: s.id,
        label: s.patientName,
        sublabel: s.testName,
        status: s.status,
        timestamp: s.receivedAt || s.createdAt,
      }));
    return HttpResponse.json(queue);
  }),

  http.get('/api/lab/dashboard/workload', async () => {
    await delay(200);
    return HttpResponse.json(db.workloadData);
  }),
];
