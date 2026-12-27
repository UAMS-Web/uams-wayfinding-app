import { expect, test } from '@playwright/test';

/**
 * WCAG contrast ratio of two `rgb()` colors.
 */
function contrast(first, second) {
    const [light, dark] = [first, second]
        .map((color) => {
            const [r, g, b] = color
                .match(/[\d.]+/g)
                .slice(0, 3)
                .map((part) => Number(part) / 255)
                .map((part) => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4));
            return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        })
        .toSorted((a, b) => b - a);
    return (light + 0.05) / (dark + 0.05);
}

test('the contrast check tells good colors from bad ones', () => {
    expect(contrast('rgb(0, 0, 0)', 'rgb(255, 255, 255)')).toBeCloseTo(21, 5);
    expect(contrast('rgb(153, 153, 153)', 'rgb(255, 255, 255)')).toBeLessThan(4.5);
});

test('opens to the UAMS start screen and requests nothing from another server', async ({
    page,
    baseURL,
}) => {
    const elsewhere = [];
    const errors = [];
    page.on('request', (request) => {
        if (!request.url().startsWith(baseURL)) elsewhere.push(request.url());
    });
    page.on('pageerror', (error) => {
        errors.push(error.message);
    });
    page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
    });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'UAMS Wayfinding' })).toBeVisible();
    await expect(page.getByRole('status')).toHaveText(
        'Places and directions are not in this version yet.',
    );
    await expect(page.locator('header')).toHaveCSS('background-color', 'rgb(157, 34, 53)');
    expect(elsewhere).toEqual([]);
    expect(errors).toEqual([]);
});

test('every piece of text meets WCAG 2.1 AA contrast', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('status')).not.toBeEmpty();
    const texts = await page.locator('h1, h2, p').evaluateAll((elements) =>
        elements.map((element) => {
            let behind = element;
            while (
                behind.parentElement &&
                getComputedStyle(behind).backgroundColor === 'rgba(0, 0, 0, 0)'
            ) {
                behind = behind.parentElement;
            }
            return {
                text: element.textContent,
                color: getComputedStyle(element).color,
                background: getComputedStyle(behind).backgroundColor,
            };
        }),
    );
    expect(texts).toHaveLength(3);
    for (const { text, color, background } of texts) {
        expect(contrast(color, background), text).toBeGreaterThanOrEqual(4.5);
    }
});

test('large text does not push the page sideways', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/');
    await page.evaluate(() => {
        document.documentElement.style.fontSize = '200%';
    });
    const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
});

test('text stays clear of a cutout at the side of the screen', async ({ page }) => {
    const sides = () =>
        page.locator('h1, h2, p').evaluateAll((elements) =>
            elements.map((element) => {
                const { left, right } = element.getBoundingClientRect();
                return [left, innerWidth - right];
            }),
        );
    await page.setViewportSize({ width: 844, height: 390 });
    await page.goto('/');
    await expect(page.getByRole('status')).not.toBeEmpty();
    expect(await sides()).toEqual(Array.from({ length: 3 }, () => [20, 20]));

    const browser = await page.context().newCDPSession(page);
    await browser.send('Emulation.setSafeAreaInsetsOverride', {
        insets: { top: 0, right: 59, bottom: 21, left: 59 },
    });
    await expect.poll(sides).toEqual(Array.from({ length: 3 }, () => [59, 59]));
    expect(await page.locator('header').boundingBox()).toMatchObject({ x: 0, width: 844 });
});

test('the built styles keep the iPhone text size setting', async ({ page }) => {
    await page.goto('/');
    const url = await page.locator('link[rel=stylesheet]').evaluate((link) => link.href);
    const response = await page.request.get(url);
    const styles = await response.text();
    expect(styles).toMatch(/@supports \(font:\s*-apple-system-body\)\s*\{\s*:root\s*\{\s*font:/);
});
