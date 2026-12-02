import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: 'http://localhost:4317',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // 本地直接用已安装的 Google Chrome；CI 用 Playwright 下载的 Chromium
        ...(process.env.CI ? {} : { channel: 'chrome' }),
      },
    },
    // 行为测试在 Firefox 和 WebKit（Safari 的引擎）里也跑一遍。
    // 和参考页逐像素比对的视觉测试只在 Chromium 里跑：各引擎的字体渲染不同，像素差异不说明问题
    // Firefox 在 CI 上一定跑；本机要跑时设 PW_FIREFOX=1（有的 macOS 版本上 Playwright 的 Firefox 启动不了）
    ...(process.env.CI || process.env.PW_FIREFOX
      ? [
          {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] },
            testMatch: 'runtime/**/*.spec.ts',
          },
        ]
      : []),
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      testMatch: 'runtime/**/*.spec.ts',
    },
  ],
  webServer: {
    command: 'node scripts/serve.mjs',
    url: 'http://localhost:4317/package.json',
    reuseExistingServer: !process.env.CI,
  },
});
