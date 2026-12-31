import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

test('both Miniflare installations and Puppeteer resolve patched ws', () => {
    const local = createRequire(import.meta.url);
    const wrangler = createRequire(local.resolve('wrangler'));
    const consumers = [
        local.resolve('miniflare'),
        wrangler.resolve('miniflare'),
        local.resolve('puppeteer-core')
    ];
    for (const entry of consumers) {
        const dependency = createRequire(entry);
        const { version } = dependency('ws/package.json');
        const [major, minor, patch] = version.split('.').map(Number);
        assert.equal(major, 8);
        assert.ok(minor > 23 || (minor === 23 && patch >= 4), 'Expected ws >= 8.23.4 for ' + entry);
    }
});
