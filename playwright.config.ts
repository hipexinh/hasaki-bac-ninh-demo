import { defineConfig, devices } from '@playwright/test';

const basePath = process.env.HBN_TEST_BASE ?? '/hasaki-bac-ninh-demo/';
if (!/^\/[a-z0-9-]+\/$/.test(basePath)) throw new Error('Invalid HBN_TEST_BASE');
const baseURL = `http://127.0.0.1:4183${basePath}`;
const fixtureDir = '.research/browser-fixtures';
export default defineConfig({
  testDir: 'tests/browser',
  timeout: 45_000,
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: devices['Desktop Chrome'] },
    { name: 'mobile', use: devices['Pixel 7'] },
  ],
  webServer: {
    command: `npx vite build --mode pages --outDir ${fixtureDir} && npx vite preview --mode pages --outDir ${fixtureDir} --host 127.0.0.1 --port 4183 --strictPort`,
    env: { PAGES_BASE: basePath, VITE_HBN_E2E_FIXTURES: '1' },
    url: baseURL,
    timeout: 45000,
  },
});
