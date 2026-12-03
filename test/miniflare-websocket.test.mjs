import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { once } from 'node:events';

const requireFromMiniflare = createRequire(import.meta.resolve('miniflare'));
const { WebSocket, WebSocketServer } = requireFromMiniflare('ws');

test('Miniflare WebSocket dependency exchanges messages and ping/pong locally', async t => {
    const server = new WebSocketServer({ host: '127.0.0.1', port: 0 });
    await once(server, 'listening');
    const client = new WebSocket(`ws://127.0.0.1:${server.address().port}`);
    t.after(() => { client.terminate(); for (const peer of server.clients) peer.terminate(); return new Promise(resolve => server.close(resolve)); });
    const [peer] = await once(server, 'connection');
    await once(client, 'open');
    const incoming = once(peer, 'message');
    client.send('security-test');
    assert.equal((await incoming)[0].toString(), 'security-test');
    const pong = once(client, 'pong');
    client.ping('test');
    assert.equal((await pong)[0].toString(), 'test');
});
