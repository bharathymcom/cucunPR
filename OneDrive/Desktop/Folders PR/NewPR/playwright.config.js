
const { devices } = require('@playwright/test');

const config = {
  testDir: './tests',
  reporter: 'html',
  use: {
    browserName: 'chromium',
    viewport: { width: 1280, height: 720 }, // corrected property name
    screenshot: 'on',
    headless: false,
    trace: 'on-first-retry',
  },
};

module.exports = config;
