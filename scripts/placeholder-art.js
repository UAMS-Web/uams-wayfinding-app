// Replaces the generated app icons and launch images with plain placeholders in UAMS red.
// Run it after `cap add`, until approved UAMS artwork is in place: node scripts/placeholder-art.js
import { globSync, readFileSync, writeFileSync } from 'node:fs';
import { crc32, deflateSync } from 'node:zlib';

const RED = [157, 34, 53, 255];
const WHITE = [255, 255, 255, 255];
const CLEAR = [0, 0, 0, 0];

/**
 * One PNG file, with a color for each pixel.
 */
function png(width, height, colorAt) {
    const rows = Buffer.alloc((width * 4 + 1) * height);
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            rows.set(colorAt(x, y), y * (width * 4 + 1) + 1 + x * 4);
        }
    }
    const chunk = (type, data) => {
        const body = Buffer.concat([Buffer.from(type), data]);
        const out = Buffer.alloc(body.length + 8);
        out.writeUInt32BE(data.length);
        body.copy(out, 4);
        out.writeUInt32BE(crc32(body), body.length + 4);
        return out;
    };
    const header = Buffer.alloc(13);
    header.writeUInt32BE(width);
    header.writeUInt32BE(height, 4);
    header.set([8, 6, 0, 0, 0], 8);
    return Buffer.concat([
        Buffer.from('89504e470d0a1a0a', 'hex'),
        chunk('IHDR', header),
        chunk('IDAT', deflateSync(rows, { level: 9 })),
        chunk('IEND', Buffer.alloc(0)),
    ]);
}

/**
 * Whether a point is in a map pin drawn around the middle of a square from -1 to 1.
 */
function inPin(x, y) {
    const head = Math.hypot(x, y + 0.12);
    const isPoint = y > -0.02 && y < 0.5 && Math.abs(x) < (0.5 - y) * 0.52;
    return (head < 0.28 || isPoint) && head > 0.11;
}

const files = globSync([
    'android/app/src/main/res/**/*.png',
    'ios/App/App/Assets.xcassets/**/*.png',
]);
if (files.length === 0) {
    throw new Error('No generated images found. Run `npx cap add android` or `npx cap add ios`.');
}
for (const file of files) {
    const old = readFileSync(file);
    const width = old.readUInt32BE(16);
    const height = old.readUInt32BE(20);
    const isSplash = /splash/i.test(file);
    const round = file.includes('_round');
    const foreground = file.includes('_foreground');
    const image = png(width, height, (px, py) => {
        if (isSplash) return RED;
        const x = ((px + 0.5) / width) * 2 - 1;
        const y = ((py + 0.5) / height) * 2 - 1;
        if (inPin(x, y)) return WHITE;
        return foreground || (round && Math.hypot(x, y) > 1) ? CLEAR : RED;
    });
    writeFileSync(file, image);
}
const background = 'android/app/src/main/res/values/ic_launcher_background.xml';
const colors = readFileSync(background, 'utf8');
writeFileSync(background, colors.replace(/#[\dA-Fa-f]{6}/, '#9D2235'));
console.log(`Wrote ${files.length} placeholder images.`);
