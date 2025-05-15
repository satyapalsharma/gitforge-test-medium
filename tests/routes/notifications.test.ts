import request from 'supertest';
import { jest } from '@jest/globals';

let app: any;

beforeAll(() => {
  process.env.NODE_ENV = 'test';
});

beforeEach(() => {
  jest.resetModules();
  jest.doMock('../../src/services/notificationEmitter', () => ({
    on: jest.fn(),
    off: jest.fn(),
    emit: jest.fn(),
  }));
  app = require('../../src/app').default;
});

afterAll(() => {
  delete process.env.NODE_ENV;
});

describe('POST /api/notifications', () => {
  it('should create a notification and return 201', async () => {
    const res = await request(app)
      .post('/api/notifications')
      .send({ message: 'test', type: 'info' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.message).toBe('test');
    expect(res.body.type).toBe('info');
    expect(res.body.read).toBe(false);
    expect(res.body).toHaveProperty('timestamp');
  });
});

describe('GET /api/notifications', () => {
  it('should return an array', async () => {
    const res = await request(app).get('/api/notifications');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

describe('PATCH /api/notifications/:id/read', () => {
  it('should mark a notification as read', async () => {
    const createRes = await request(app)
      .post('/api/notifications')
      .send({ message: 'read test', type: 'info' });
    const id = createRes.body.id;

    const patchRes = await request(app)
      .patch(`/api/notifications/${id}/read`);
    expect(patchRes.status).toBe(200);
    expect(patchRes.body.read).toBe(true);

    const getRes = await request(app).get('/api/notifications');
    const found = getRes.body.find((n: any) => n.id === id);
    expect(found).toBeDefined();
    expect(found.read).toBe(true);
  });

  it('should return 404 for a non‑existent id', async () => {
    const res = await request(app)
      .patch('/api/notifications/nonexistent/read');
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });
});
