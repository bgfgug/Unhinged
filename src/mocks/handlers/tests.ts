import { http, HttpResponse, delay } from 'msw';
import { db } from '../data/database';

export const testsHandlers = [
  http.get('/api/lab/tests', async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page')) || 1;
    const pageSize = Number(url.searchParams.get('pageSize')) || 20;
    const search = url.searchParams.get('search')?.toLowerCase();
    const categoryId = url.searchParams.get('categoryId');

    let filtered = [...db.tests];
    if (search) filtered = filtered.filter((t) => t.name.toLowerCase().includes(search) || t.code.toLowerCase().includes(search));
    if (categoryId) filtered = filtered.filter((t) => t.categoryId === categoryId);

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const data = filtered.slice(start, start + pageSize);
    return HttpResponse.json({ data, total, page, pageSize, totalPages: Math.ceil(total / pageSize) });
  }),

  http.get('/api/lab/tests/:id', async ({ params }) => {
    await delay(200);
    const test = db.tests.find((t) => t.id === params['id']);
    if (!test) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(test);
  }),

  http.post('/api/lab/tests', async ({ request }) => {
    await delay(400);
    const body = await request.json() as Record<string, unknown>;
    const newTest = {
      id: `tst-${String(db.tests.length + 1).padStart(3, '0')}`,
      name: body['name'] as string,
      code: body['code'] as string,
      categoryId: body['categoryId'] as string,
      categoryName: db.categories.find((c) => c.id === body['categoryId'])?.name || '',
      sampleType: body['sampleType'] as string || 'BLOOD',
      price: body['price'] as number || 0,
      turnaroundTime: body['turnaroundTime'] as string || '4h',
      parameters: (body['parameters'] as unknown[]) || [],
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.tests.push(newTest as typeof db.tests[0]);
    return HttpResponse.json(newTest, { status: 201 });
  }),

  http.patch('/api/lab/tests/:id', async ({ params, request }) => {
    await delay(300);
    const body = await request.json() as Record<string, unknown>;
    const test = db.tests.find((t) => t.id === params['id']);
    if (!test) return new HttpResponse(null, { status: 404 });
    Object.assign(test, body, { updatedAt: new Date().toISOString() });
    return HttpResponse.json(test);
  }),

  http.delete('/api/lab/tests/:id', async ({ params }) => {
    await delay(300);
    const idx = db.tests.findIndex((t) => t.id === params['id']);
    if (idx === -1) return new HttpResponse(null, { status: 404 });
    db.tests.splice(idx, 1);
    return new HttpResponse(null, { status: 204 });
  }),

  http.get('/api/lab/tests/categories', async () => {
    await delay(200);
    return HttpResponse.json(db.categories);
  }),

  http.post('/api/lab/tests/categories', async ({ request }) => {
    await delay(300);
    const body = await request.json() as Record<string, unknown>;
    const newCat = {
      id: `cat-${String(db.categories.length + 1).padStart(3, '0')}`,
      name: body['name'] as string,
      description: body['description'] as string || '',
      testCount: 0,
      createdAt: new Date().toISOString(),
    };
    db.categories.push(newCat);
    return HttpResponse.json(newCat, { status: 201 });
  }),

  http.patch('/api/lab/tests/categories/:id', async ({ params, request }) => {
    await delay(300);
    const body = await request.json() as Record<string, unknown>;
    const cat = db.categories.find((c) => c.id === params['id']);
    if (!cat) return new HttpResponse(null, { status: 404 });
    Object.assign(cat, body);
    return HttpResponse.json(cat);
  }),

  http.delete('/api/lab/tests/categories/:id', async ({ params }) => {
    await delay(300);
    const idx = db.categories.findIndex((c) => c.id === params['id']);
    if (idx === -1) return new HttpResponse(null, { status: 404 });
    db.categories.splice(idx, 1);
    return new HttpResponse(null, { status: 204 });
  }),
];
