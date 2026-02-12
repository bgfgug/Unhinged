import { http, HttpResponse, delay } from 'msw';
import { db } from '../data/database';

export const resultsHandlers = [
  http.get('/api/lab/results', async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page')) || 1;
    const pageSize = Number(url.searchParams.get('pageSize')) || 20;
    const search = url.searchParams.get('search')?.toLowerCase();
    const status = url.searchParams.get('status');

    let filtered = [...db.results];
    if (search) filtered = filtered.filter((r) => r.patientName.toLowerCase().includes(search) || r.testName.toLowerCase().includes(search));
    if (status) filtered = filtered.filter((r) => r.status === status);

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const data = filtered.slice(start, start + pageSize);
    return HttpResponse.json({ data, total, page, pageSize, totalPages: Math.ceil(total / pageSize) });
  }),

  http.get('/api/lab/results/:orderId', async ({ params }) => {
    await delay(200);
    const results = db.results.filter((r) => r.orderId === params['orderId']);
    return HttpResponse.json(results);
  }),

  http.post('/api/lab/results', async ({ request }) => {
    await delay(400);
    const body = await request.json() as { orderId: string; parameters: Record<string, string> };
    const result = db.results.find((r) => r.orderId === body.orderId);
    if (result) {
      result.status = 'ENTERED';
      result.enteredBy = 'Tech. Amanda';
      result.enteredAt = new Date().toISOString();
      result.parameters.forEach((p) => {
        const val = body.parameters[p.parameterId];
        if (val !== undefined) p.value = val;
      });
      result.updatedAt = new Date().toISOString();
      return HttpResponse.json(result);
    }
    return new HttpResponse(null, { status: 404 });
  }),

  http.patch('/api/lab/results/draft', async ({ request }) => {
    await delay(200);
    const body = await request.json() as { orderId: string; parameters: Record<string, string> };
    const result = db.results.find((r) => r.orderId === body.orderId);
    if (result) {
      result.parameters.forEach((p) => {
        const val = body.parameters[p.parameterId];
        if (val !== undefined) p.value = val;
      });
    }
    return HttpResponse.json({ success: true });
  }),

  http.patch('/api/lab/results/:id/verify', async ({ params }) => {
    await delay(300);
    const result = db.results.find((r) => r.id === params['id']);
    if (!result) return new HttpResponse(null, { status: 404 });
    result.status = 'VERIFIED';
    result.verifiedBy = 'Dr. Sarah Johnson';
    result.verifiedAt = new Date().toISOString();
    result.updatedAt = new Date().toISOString();
    return HttpResponse.json(result);
  }),

  http.get('/api/lab/results/critical', async () => {
    await delay(200);
    return HttpResponse.json(db.criticalResults);
  }),

  http.patch('/api/lab/results/:id/acknowledge', async ({ params }) => {
    await delay(300);
    const critical = db.criticalResults.find((c) => c.id === params['id']);
    if (critical) {
      critical.acknowledgedAt = new Date().toISOString();
      critical.acknowledgedBy = 'Dr. Sarah Johnson';
    }
    return HttpResponse.json({ success: true });
  }),

  http.get('/api/lab/results/import-history/:orderId', async () => {
    await delay(200);
    return HttpResponse.json([
      { id: 'imp-001', machineName: 'Sysmex XN-1000', fileName: 'results_batch_001.csv', importedAt: new Date().toISOString(), importedBy: 'System', recordCount: 5 },
    ]);
  }),

  http.post('/api/lab/results/import', async () => {
    await delay(500);
    return HttpResponse.json({ success: true, importedCount: 5 });
  }),
];
