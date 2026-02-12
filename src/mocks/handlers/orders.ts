import { http, HttpResponse, delay } from 'msw';
import { db } from '../data/database';

export const ordersHandlers = [
  // GET /api/lab/orders
  http.get('/api/lab/orders', async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page')) || 1;
    const pageSize = Number(url.searchParams.get('pageSize')) || 20;
    const search = url.searchParams.get('search')?.toLowerCase();
    const status = url.searchParams.get('status');
    const priority = url.searchParams.get('priority');

    let filtered = [...db.orders];
    if (search) filtered = filtered.filter((o) => o.patientName.toLowerCase().includes(search) || o.orderId.toLowerCase().includes(search));
    if (status) filtered = filtered.filter((o) => o.status === status);
    if (priority) filtered = filtered.filter((o) => o.priority === priority);

    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const data = filtered.slice(start, start + pageSize);

    return HttpResponse.json({ data, total, page, pageSize, totalPages: Math.ceil(total / pageSize) });
  }),

  // GET /api/lab/orders/:id
  http.get('/api/lab/orders/:id', async ({ params }) => {
    await delay(200);
    const order = db.orders.find((o) => o.id === params['id']);
    if (!order) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(order);
  }),

  // POST /api/lab/orders
  http.post('/api/lab/orders', async ({ request }) => {
    await delay(400);
    const body = await request.json() as Record<string, unknown>;
    const testIds = (body['testIds'] as string[]) || [];
    const newOrder = {
      id: `ord-${String(db.orders.length + 1).padStart(3, '0')}`,
      orderId: `ORD-${String(2024000 + db.orders.length + 1)}`,
      patientId: body['patientId'] as string,
      patientName: body['patientName'] as string,
      doctorId: body['doctorId'] as string,
      doctorName: body['doctorName'] as string,
      tests: testIds.map((tid) => {
        const t = db.tests.find((t) => t.id === tid);
        return { testId: tid, testName: t?.name || '', testCode: t?.code || '', categoryId: t?.categoryId || '', categoryName: t?.categoryName || '' };
      }),
      status: 'ORDERED' as const,
      priority: ((body['priority'] as string) || 'ROUTINE') as 'ROUTINE' | 'URGENT' | 'STAT',
      clinicalNotes: body['clinicalNotes'] as string | undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.orders.unshift(newOrder);
    return HttpResponse.json(newOrder, { status: 201 });
  }),

  // PATCH /api/lab/orders/:id/cancel
  http.patch('/api/lab/orders/:id/cancel', async ({ params }) => {
    await delay(300);
    const order = db.orders.find((o) => o.id === params['id']);
    if (!order) return new HttpResponse(null, { status: 404 });
    order.status = 'CANCELLED';
    order.updatedAt = new Date().toISOString();
    return HttpResponse.json(order);
  }),
];
