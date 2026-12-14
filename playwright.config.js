const { defineConfig, devices } = require('@playwright/test');
const path = require('path');
const runBy = process.env.STUDENT_ID || '23120058';

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  expect: { timeout: 2000 },
  fullyParallel: false,
  workers: 1,
  reporter: [['list'], ['html', { outputFolder: process.env.REPORT_DIR || 'reports/latest', open: 'never', title: `EShop HW04 | Run by: ${runBy}` }]],
  use: { baseURL: 'http://127.0.0.1:5173', trace: 'retain-on-failure', screenshot: 'only-on-failure', video: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: [
    { command: 'node runtime/server.js', url: 'http://127.0.0.1:3000/api/products', env: { NODE_PATH: path.resolve(__dirname, '../backend/node_modules') }, reuseExistingServer: !process.env.CI, timeout: 30000 },
    { command: 'npm run dev -- --host 127.0.0.1', cwd: '../frontend-web', url: 'http://127.0.0.1:5173', reuseExistingServer: !process.env.CI, timeout: 30000 },
    { command: 'npm run dev -- --host 127.0.0.1 --port 5174', cwd: '../frontend-admin', url: 'http://127.0.0.1:5174', reuseExistingServer: !process.env.CI, timeout: 30000 },
  ],
});
