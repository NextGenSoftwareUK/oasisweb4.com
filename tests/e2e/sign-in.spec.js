const { test, expect } = require('@playwright/test');
const path = require('path');

const signIn = path.join(__dirname, '..', '..', 'avatar/sign-in.html');

test('signing in saves the sign-in where the rest of the site reads it', async ({ page }) => {
    await page.route('**/*', async route => {
        const url = new URL(route.request().url());
        if (url.pathname === '/avatar/sign-in') return route.fulfill({ path: signIn, contentType: 'text/html' });
        if (url.pathname.endsWith('/avatar/authenticate')) {
            return route.fulfill({ json: { result: { result: { id: 'a1', username: 'sam', jwtToken: 't', refreshToken: 'r' } } } });
        }
        if (url.pathname === '/') return route.fulfill({ contentType: 'text/html', body: '<p>home</p>' });
        return route.fulfill({ status: 404, body: '' });
    });
    await page.goto('https://portal.test/avatar/sign-in');
    await page.locator('#username').fill('sam');
    await page.locator('#password').fill('a-password');
    await page.locator('#submitBtn').click();
    await page.waitForURL('https://portal.test/');
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('oasis_auth')));
    expect(saved).toMatchObject({ avatar: { id: 'a1', username: 'sam' }, token: 't', refreshToken: 'r' });
});
