import { defineConfig, devices } from '@playwright/test';

const url = 'http://127.0.0.1:4173';

export default defineConfig({
    testDir: 'tests/browser',
    forbidOnly: true,
    retries: 0,
    workers: 1,
    reporter: [['list']],
    use: { baseURL: url },
    projects: [{ name: 'phone', use: { ...devices['Pixel 7'] } }],
    // Serves the built files, which are the files that go into the app.
    webServer: {
        command: 'npx vite preview --port 4173 --strictPort',
        url,
        reuseExistingServer: false,
        timeout: 60_000,
    },
});
