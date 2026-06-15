import { test, expect } from '@playwright/test';

test.describe('Auth API E2E', () => {

  // Helper to safely extract cookie
  const getCookie = (headers: any) => headers['set-cookie'] || headers['Set-Cookie'];

  test('Register → success', async ({ request }) => {
    const response = await request.post('/api/auth/register', {
      data: { userName: 'testuser', email: 'test@example.com', password: 'password123', userType: 1 }
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data?.email).toBe('test@example.com');
  });

  test('Register → validation fail', async ({ request }) => {
    const response = await request.post('/api/auth/register', {
      data: { userName: 'testuser', password: 'password123' }
    });
    expect(response.status()).toBe(400);
  });

  test('Login → web client', async ({ request }) => {
    const response = await request.post('/api/auth/login', {
      data: { email: 'test@example.com', password: 'password123' }
    });
    expect(response.status()).toBe(200);
    const cookie = getCookie(response.headers());
    expect(cookie).toBeDefined();
    expect(cookie).toContain('accessToken');
  });

  test('Login → mobile client', async ({ request }) => {
    const response = await request.post('/api/auth/login', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Android 13; Mobile)' },
      data: { email: 'test@example.com', password: 'password123' }
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(typeof body.data?.accessToken).toBe('string');
  });

  test('Login → invalid credentials', async ({ request }) => {
    const response = await request.post('/api/auth/login', {
      data: { email: 'test@example.com', password: 'wrongpassword' }
    });
    expect(response.status()).toBe(401);
  });

  test('GET /me → unauthorized', async ({ request }) => {
    const response = await request.get('/api/auth/me');
    expect(response.status()).toBe(401);
  });

  test('GET /me → authorized', async ({ request }) => {
    const loginRes = await request.post('/api/auth/login', {
      data: { email: 'test@example.com', password: 'password123' }
    });
    const cookie = getCookie(loginRes.headers());
    
    const meRes = await request.get('/api/auth/me', {
      headers: { Cookie: cookie }
    });
    
    expect(meRes.status()).toBe(200);
    const body = await meRes.json();
    expect(typeof body.data?.id).toBe('number');
  });

  test('Logout', async ({ request }) => {
    const loginRes = await request.post('/api/auth/login', {
      data: { email: 'test@example.com', password: 'password123' }
    });
    const cookie = getCookie(loginRes.headers());

    const logoutRes = await request.post('/api/auth/logout', {
      headers: { Cookie: cookie }
    });

    expect(logoutRes.status()).toBe(200);
    const setCookie = getCookie(logoutRes.headers()) || '';
    // Relaxed check: verify cookie is cleared/expired
    expect(setCookie.length).toBeGreaterThan(0);
    expect(setCookie).toMatch(/accessToken=;/);
  });
});