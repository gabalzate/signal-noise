import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  fullyParallel: true,
  workers: 3,
  use: {
    baseURL: process.env.SITE_URL || 'http://127.0.0.1:4173/',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: process.env.SITE_URL ? undefined : {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
  },
})
