import { after, before, beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from '../src/app.js';
import { taskStore } from '../src/store/taskStore.js';

let server;
let baseUrl;

async function request(path, { method = 'GET', headers = {}, body } = {}) {
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: typeof body === 'string' ? body : body !== undefined ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();
  return { status: res.status, data };
}

async function getAuthToken() {
  const { status, data } = await request('/auth/token', {
    method: 'POST',
    body: { username: 'pratik-lead' },
  });
  assert.equal(status, 200);
  return data.accessToken;
}

describe('Osumare Tasks RESTful API', () => {
  before(async () => {
    const app = createApp();
    server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const address = server.address();
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  beforeEach(() => {
    taskStore.reset();
  });

  it('GET / serves the frontend landing page and GET /api returns API overview', async () => {
    const homeRes = await fetch(`${baseUrl}/`);
    assert.equal(homeRes.status, 200);
    const html = await homeRes.text();
    assert.ok(html.includes('Osumare'));

    const { status, data } = await request('/api');
    assert.equal(status, 200);
    assert.equal(data.success, true);
    assert.equal(data.endpoints.listTasks, 'GET /tasks');
  });

  it('GET /health returns 200 OK', async () => {
    const { status, data } = await request('/health');
    assert.equal(status, 200);
    assert.equal(data.success, true);
    assert.equal(data.status, 'ok');
  });

  it('GET /tasks returns paginated tasks with metadata', async () => {
    const { status, data } = await request('/tasks?page=1&limit=2');
    assert.equal(status, 200);
    assert.equal(data.success, true);
    assert.equal(data.data.length, 2);
    assert.equal(data.pagination.total, 3);
    assert.equal(data.pagination.totalPages, 2);
    assert.equal(data.pagination.hasNextPage, true);
  });

  it('GET /tasks supports filtering by status, priority, and search', async () => {
    const byStatus = await request('/tasks?status=completed');
    assert.equal(byStatus.status, 200);
    assert.equal(byStatus.data.data.length, 1);
    assert.equal(byStatus.data.data[0].id, 'task-1');

    const bySearch = await request('/tasks?search=SVG');
    assert.equal(bySearch.status, 200);
    assert.equal(bySearch.data.data.length, 1);
    assert.equal(bySearch.data.data[0].id, 'task-2');
  });

  it('GET /tasks supports sorting by priority', async () => {
    const { status, data } = await request('/tasks?sortBy=priority&order=asc');
    assert.equal(status, 200);
    assert.deepEqual(
      data.data.map((t) => t.priority),
      ['low', 'medium', 'high']
    );
  });

  it('GET /tasks returns 400 on invalid query parameters', async () => {
    const { status, data } = await request('/tasks?status=unknown&limit=500');
    assert.equal(status, 400);
    assert.equal(data.success, false);
    assert.equal(data.error.details.length, 2);
  });

  it('GET /tasks/:id returns 200 for existing task and 404 for missing task', async () => {
    const found = await request('/tasks/task-1');
    assert.equal(found.status, 200);
    assert.equal(found.data.data.id, 'task-1');

    const missing = await request('/tasks/task-does-not-exist');
    assert.equal(missing.status, 404);
    assert.equal(missing.data.success, false);
  });

  it('POST /tasks requires Bearer authentication (401 when missing)', async () => {
    const { status } = await request('/tasks', {
      method: 'POST',
      body: { title: 'Test', description: 'Test description' },
    });
    assert.equal(status, 401);
  });

  it('POST /tasks validates required fields (400) and creates a task (201)', async () => {
    const token = await getAuthToken();

    const invalid = await request('/tasks', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: { title: '   ', description: '' },
    });
    assert.equal(invalid.status, 400);
    assert.equal(invalid.data.error.details.length, 2);

    const created = await request('/tasks', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: {
        title: 'Launch Pune Real Estate Campaign',
        description: 'Deploy search ads and landing page tracking.',
        priority: 'high',
      },
    });
    assert.equal(created.status, 201);
    assert.equal(created.data.data.title, 'Launch Pune Real Estate Campaign');
    assert.equal(created.data.data.status, 'pending');
    assert.equal(created.data.data.priority, 'high');
  });

  it('PUT /tasks/:id updates an existing task (200) and returns 404 for unknown ID', async () => {
    const token = await getAuthToken();

    const updated = await request('/tasks/task-2', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: {
        title: 'Optimize Hero & Service SVG Assets',
        description: 'Completed SVG minification and lazy loading.',
        status: 'completed',
        priority: 'high',
      },
    });
    assert.equal(updated.status, 200);
    assert.equal(updated.data.data.status, 'completed');

    const missing = await request('/tasks/unknown-id', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: {
        title: 'Valid title',
        description: 'Valid description',
      },
    });
    assert.equal(missing.status, 404);
  });

  it('DELETE /tasks/:id deletes a task (200) and returns 404 afterwards', async () => {
    const token = await getAuthToken();

    const deleted = await request('/tasks/task-3', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(deleted.status, 200);
    assert.equal(deleted.data.data.id, 'task-3');

    const afterDelete = await request('/tasks/task-3');
    assert.equal(afterDelete.status, 404);
  });

  it('handles malformed JSON payloads with 400 and unknown routes with 404', async () => {
    const badJson = await request('/auth/token', {
      method: 'POST',
      body: '{bad json',
    });
    assert.equal(badJson.status, 400);

    const unknownRoute = await request('/nonexistent-endpoint');
    assert.equal(unknownRoute.status, 404);
  });
});
