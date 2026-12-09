const { afterAll, beforeAll, describe, expect, it } = require('vitest');
const { Calculator } = require('../src/calculator');
const { createApp } = require('../src/app');

describe('Calculator', () => {
  const calculator = new Calculator();

  it('adds two numbers correctly', () => {
    expect(calculator.add(10, 20)).toBe(30);
  });

  it('throws TypeError for invalid inputs', () => {
    expect(() => calculator.add('10', 20)).toThrow(TypeError);
    expect(() => calculator.add(NaN, 20)).toThrow(TypeError);
  });

  it('returns application metadata', () => {
    const info = calculator.getAppInfo();
    expect(info).toEqual({
      name: 'opstree-nodejs-app',
      version: '1.0.0',
      status: 'healthy'
    });
  });
});

describe('HTTP Server', () => {
  let server;
  let baseUrl;

  beforeAll(async () => {
    server = createApp();
    await new Promise((resolve) => {
      server.listen(0, '127.0.0.1', () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  afterAll(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it('GET /health returns UP', async () => {
    const res = await fetch(`${baseUrl}/health`);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body).toEqual({ status: 'UP' });
  });

  it('GET / returns welcome metadata', async () => {
    const res = await fetch(`${baseUrl}/`);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.message).toBe('Welcome to Opstree Node.js Accelerator App');
    expect(body.status).toBe('healthy');
    expect(body.version).toBe('1.0.0');
    expect(body.node).toBe(process.version);
  });
});
