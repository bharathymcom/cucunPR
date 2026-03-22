// @ts-check
import { defineConfig, devices } from '@playwright/test';

const config ={
  testDir: './tests',
  reporter: 'html',
  use: {
    browserName: 'chromium',
    screenSize: { width: 1280, height: 720 },
    screenshot: 'on',
    headless: false,
    trace: 'on-first-retry',
  },
};
module.exports = config;
