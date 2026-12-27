import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');

test('the app loads its own files and no remote page', () => {
    expect(JSON.parse(read('capacitor.config.json'))).toEqual({
        appId: 'edu.uams.wayfinding',
        appName: 'UAMS Wayfinding',
        webDir: 'dist',
    });
});

test('the engine is a released file at an exact version', () => {
    const engine = JSON.parse(read('package.json')).dependencies['@aether/wayfinding'];
    const [, tag, file] = engine.match(
        /^https:\/\/github\.com\/.+\/download\/v([\d.]+)\/aether-wayfinding-([\d.]+)\.tgz$/,
    );
    expect(tag).toBe(file);
    const installed = JSON.parse(read('package-lock.json')).packages;
    expect(installed['node_modules/@aether/wayfinding']).toMatchObject({
        version: tag,
        resolved: engine,
        integrity: expect.stringMatching(/^sha512-/),
    });
});

test('the oldest Node version named here is new enough for every installed package', () => {
    const { node } = JSON.parse(read('package.json')).engines;
    const minor = Number(node.match(/^>=22\.(\d+)$/)[1]);
    expect(read('.github/workflows/checks.yml')).toContain(`node-version: 22.${minor}.0\n`);
    // The lowest Node 22 release one part of a range takes, or none.
    const lowest = (part) => {
        const [, sign, major, from = 0] = part.match(/^(\^|>=?)?\s*v?(\d+)(?:\.(\d+))?/) ?? [];
        if (major === '22') return Number(from);
        return sign?.startsWith('>') && Number(major) < 22 ? 0 : Infinity;
    };
    const installed = Object.entries(JSON.parse(read('package-lock.json')).packages);
    const tooNew = installed.filter(([, { engines }]) => {
        const range = engines?.node ?? '*';
        return range !== '*' && range.split('||').every((part) => lowest(part.trim()) > minor);
    });
    expect(installed.length).toBeGreaterThan(100);
    expect(tooNew.map(([name]) => name)).toEqual([]);
});

test('Android asks for the network and nothing else', () => {
    const manifest = read('android/app/src/main/AndroidManifest.xml');
    const permissions = manifest.matchAll(/<uses-permission[^>]*android:name="([^"]+)"/g).toArray();
    expect(permissions.map(([, name]) => name)).toEqual(['android.permission.INTERNET']);
});

test('iOS has no permission request text', () => {
    const plist = read('ios/App/App/Info.plist');
    expect(plist).toContain('CFBundleDisplayName');
    expect(plist).not.toMatch(/UsageDescription/);
});
