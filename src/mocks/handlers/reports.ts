import { http, HttpResponse, delay } from 'msw';
import { db } from '../data/database';

export const reportsHandlers = [
  http.get('/api/lab/reports', async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page')) || 1;
    const pageSize = Number(url.searchParams.get('pageSize')) || 20;
    const status = url.searchParams.get('status');

    let filtered = [...db.reports];
    if (status) filtered = filtered.filter((r) => r.status === status);

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const data = filtered.slice(start, start + pageSize);
    return HttpResponse.json({ data, total, page, pageSize, totalPages: Math.ceil(total / pageSize) });
  }),

  http.get('/api/lab/reports/:id', async ({ params }) => {
    await delay(200);
    const report = db.reports.find((r) => r.id === params['id']);
    if (!report) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(report);
  }),

  http.patch('/api/lab/reports/:id/verify', async ({ params }) => {
    await delay(300);
    const report = db.reports.find((r) => r.id === params['id']);
    if (!report) return new HttpResponse(null, { status: 404 });
    report.status = 'VERIFIED';
    report.verifiedBy = 'Dr. Sarah Johnson';
    report.verifiedAt = new Date().toISOString();
    report.updatedAt = new Date().toISOString();
    return HttpResponse.json(report);
  }),

  http.patch('/api/lab/reports/:id/release', async ({ params }) => {
    await delay(300);
    const report = db.reports.find((r) => r.id === params['id']);
    if (!report) return new HttpResponse(null, { status: 404 });
    report.status = 'RELEASED';
    report.releasedBy = 'Dr. Sarah Johnson';
    report.releasedAt = new Date().toISOString();
    report.updatedAt = new Date().toISOString();
    return HttpResponse.json(report);
  }),

  http.get('/api/lab/reports/:id/pdf', async () => {
    await delay(500);
    // Return a simple mock PDF placeholder
    return new HttpResponse('Mock PDF Content', { headers: { 'Content-Type': 'application/pdf' } });
  }),
];
