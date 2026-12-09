import { test } from 'node:test';
import assert from 'node:assert/strict';

test('frontend tests run on the security-patched Node 24 runtime', () => {
    const [major, minor] = process.versions.node.split('.').map(Number);
    assert.equal(major, 24);
    assert.ok(minor >= 24, `Node ${process.versions.node} predates the December security fixes`);
});
