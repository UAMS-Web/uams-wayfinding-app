import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        include: ['tests/unit/**/*.test.js'],
        environment: 'node',
        passWithNoTests: false,
        expect: { requireAssertions: true },
        coverage: {
            provider: 'v8',
            include: ['src/**/*.js'],
            exclude: ['src/main.js'], // needs a page: tests/browser/start.spec.js
            reporter: ['text'],
            thresholds: { lines: 100, branches: 100, functions: 100, statements: 100 },
        },
    },
});
