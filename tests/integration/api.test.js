const request = require('supertest');
const app = require('../../src/app');
const { pool, init } = require('../../src/db');

beforeAll(async () => {
  await init();
  await pool.query('TRUNCATE parts_orders RESTART IDENTITY');
});

afterAll(async () => {
  await pool.end();
});

test('GET /health — база доступна', async () => {
  const res = await request(app).get('/health');
  expect(res.status).toBe(200);
  expect(res.body.db).toBe('up');
});

test('POST создаёт запись и считает ready_hours', async () => {
  const res = await request(app).post('/api/parts-orders')
    .send({ client: 'СТО «Мотор»', item: 'Фильтр масляный', quantity: 2, delivery: 'fast'
  });
  expect(res.status).toBe(201);
  expect(res.body.ready_hours).toBe(48);
});

test('GET возвращает созданную запись', async () => {
  const res = await request(app).get('/api/parts-orders');
  expect(res.status).toBe(200);
  expect(res.body).toHaveLength(1);
});

test('POST с ошибками — 400', async () => {
  const res = await request(app).post('/api/parts-orders').send({});
  expect(res.status).toBe(400);
});

test('/metrics отдаёт счётчик запросов', async () => {
  const res = await request(app).get('/metrics');
  expect(res.text).toContain('http_requests_total');
});
