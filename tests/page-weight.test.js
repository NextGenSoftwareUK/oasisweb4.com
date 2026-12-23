// Deep audit SITE-3: the logo is on every page, so it stays small. Run: node --test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');

test('the logo is under 20 KB', () => {
  assert.ok(fs.statSync('oasis-logo.png').size < 20 * 1024);
});
