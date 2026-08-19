const request = require('supertest');
const app = require('../app');

describe('GET /', () => {
  it('debe responder con status 200 y una página HTML con "Hola Mundo"', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.headers['content-type']).toMatch(/html/);
    expect(res.text).toContain('Hola Mundo');
  });
});

describe('GET /api', () => {
  it('debe responder con status 200 y el mensaje "Hola Mundo" en JSON', async () => {
    const res = await request(app).get('/api');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('mensaje', 'Hola Mundo');
  });
});

describe('GET /health', () => {
  it('debe responder con status 200 y status "ok"', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('status', 'ok');
  });
});


