import { defineConfig } from 'vite';

export default defineConfig({
    // The oldest web views the app supports. Keep in step with `browserslist` in package.json.
    build: { target: ['chrome90', 'safari15'] },
    server: { host: '127.0.0.1' },
    preview: { host: '127.0.0.1' },
});
