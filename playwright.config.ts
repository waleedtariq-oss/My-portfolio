import { defineConfig } from '@playwright/test';

const PORT = 3100;
const BASE_URL = `http://127.0.0.1:${PORT}`;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL: BASE_URL,
    channel: 'chrome',
    headless: true,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `npm run dev -- -p ${PORT} -H 127.0.0.1`,
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      ...process.env,
      NEXT_PUBLIC_SITE_URL: BASE_URL,
      CONTACT_EMAIL: 'contact@zareen.test',
      CONTACT_PHONE: '+92 21 5550 0100',
      CONTACT_ADDRESS: 'Karachi, Pakistan',
      WHATSAPP_NUMBER: '923001234567',
      INQUIRY_FORM_SECRET: 'playwright-test-form-secret',
      RESEND_API_KEY: 're_playwright_test_key',
      INQUIRY_RECIPIENT_EMAIL: 'inquiries@zareen.test',
      INQUIRY_FROM_EMAIL: 'website@zareen.test',
    },
  },
});
