import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ProxyWorker } from '../node_modules/wrangler/wrangler-dist/ProxyWorker.js';

test('remote preview rejects a cross-origin browser request before using preview credentials', async () => {
    const worker = new ProxyWorker({}, { PROXY_CONTROLLER_AUTH_SECRET: 'synthetic-controller', LOCAL_SERVER_HOSTNAME: 'localhost' });
    worker.proxyData = { headers: { 'cf-workers-preview-token': 'synthetic-preview-token' } };
    const request = new Request('http://localhost:8787/', { headers: {
        Host: 'localhost:8787', Origin: 'https://attacker.example', 'Sec-Fetch-Site': 'cross-site'
    } });
    const response = await worker.fetch(request);
    assert.equal(response.status, 403);
    assert.equal(await response.text(), 'Disallowed remote preview request');
});
