import { describe, it, expect } from 'vitest';
import app from '../src/app';

describe('GET /', () => {
  it('returns Hello, World! message', async () => {
    const res = await app.request('/');
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toEqual({ message: 'Hello, World!' });
  });
});