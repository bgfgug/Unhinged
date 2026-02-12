import { http, HttpResponse, delay } from 'msw';
import { db } from '../data/database';

export const auditHandlers = [
  http.get('/api/audit', async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page')) || 1;
    const pageSize = Number(url.searchParams.get('pageSize')) || 20;
    const entityType = url.searchParams.get('entity');
    const entityId = url.searchParams.get('id');

    let filtered = [...db.auditEntries];
    if (entityType) filtered = filtered.filter((a) => a.entityType === entityType);
    if (entityId) filtered = filtered.filter((a) => a.entityId === entityId);

    filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const data = filtered.slice(start, start + pageSize);
    return HttpResponse.json({ data, total, page, pageSize, totalPages: Math.ceil(total / pageSize) });
  }),
];
