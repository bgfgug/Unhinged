import { http, HttpResponse, delay } from 'msw';
import { db } from '../data/database';

export const samplesHandlers = [
  http.get('/api/lab/samples', async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page')) || 1;
    const pageSize = Number(url.searchParams.get('pageSize')) || 20;
    const search = url.searchParams.get('search')?.toLowerCase();
    const status = url.searchParams.get('status');

    let filtered = [...db.samples];
    if (search) filtered = filtered.filter((s) => s.barcode.toLowerCase().includes(search) || s.patientName.toLowerCase().includes(search));
    if (status) filtered = filtered.filter((s) => s.status === status);

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const data = filtered.slice(start, start + pageSize);
    return HttpResponse.json({ data, total, page, pageSize, totalPages: Math.ceil(total / pageSize) });
  }),

  http.get('/api/lab/samples/:id', async ({ params }) => {
    await delay(200);
    const sample = db.samples.find((s) => s.id === params['id']);
    if (!sample) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(sample);
  }),

  http.get('/api/lab/samples/by-barcode/:barcode', async ({ params }) => {
    await delay(200);
    const sample = db.samples.find((s) => s.barcode === params['barcode']);
    if (!sample) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(sample);
  }),

  http.patch('/api/lab/samples/:id/collect', async ({ params }) => {
    await delay(300);
    const sample = db.samples.find((s) => s.id === params['id']);
    if (!sample) return new HttpResponse(null, { status: 404 });
    sample.status = 'COLLECTED';
    sample.collectedAt = new Date().toISOString();
    sample.collectedBy = 'Tech. Amanda';
    sample.updatedAt = new Date().toISOString();
    return HttpResponse.json(sample);
  }),

  http.patch('/api/lab/samples/:id/receive', async ({ params }) => {
    await delay(300);
    const sample = db.samples.find((s) => s.id === params['id']);
    if (!sample) return new HttpResponse(null, { status: 404 });
    sample.status = 'RECEIVED';
    sample.receivedAt = new Date().toISOString();
    sample.receivedBy = 'Tech. Brian';
    sample.updatedAt = new Date().toISOString();
    return HttpResponse.json(sample);
  }),

  http.patch('/api/lab/samples/:id/process', async ({ params }) => {
    await delay(300);
    const sample = db.samples.find((s) => s.id === params['id']);
    if (!sample) return new HttpResponse(null, { status: 404 });
    sample.status = 'IN_PROCESS';
    sample.processedAt = new Date().toISOString();
    sample.updatedAt = new Date().toISOString();
    return HttpResponse.json(sample);
  }),

  http.patch('/api/lab/samples/:id/reject', async ({ params, request }) => {
    await delay(300);
    const body = await request.json() as { reason: string };
    const sample = db.samples.find((s) => s.id === params['id']);
    if (!sample) return new HttpResponse(null, { status: 404 });
    sample.status = 'REJECTED';
    (sample as Record<string, unknown>)['rejectionReason'] = body.reason;
    sample.updatedAt = new Date().toISOString();
    return HttpResponse.json(sample);
  }),

  http.patch('/api/lab/samples/:id/status', async ({ params, request }) => {
    await delay(300);
    const body = await request.json() as { status: string };
    const sample = db.samples.find((s) => s.id === params['id']);
    if (!sample) return new HttpResponse(null, { status: 404 });
    (sample as Record<string, unknown>)['status'] = body.status;
    sample.updatedAt = new Date().toISOString();
    return HttpResponse.json(sample);
  }),

  http.post('/api/lab/samples/generate-barcode', async () => {
    await delay(400);
    const seq = db.samples.length + 1;
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const barcode = `LAB-${date}-${String(seq).padStart(4, '0')}`;
    return HttpResponse.json({ barcode, imageData: `data:image/png;base64,MOCK_BARCODE_${barcode}` });
  }),
];
