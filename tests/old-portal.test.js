// Deep audit SITE-4: the old portal is gone and its address leads to OPORTAL. Run: node --test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');

test('/portal redirects to OPORTAL and no copy remains', () => {
  const { redirects } = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
  for (const source of ['/portal', '/portal/:path*']) {
    assert.match(redirects.find((r) => r.source === source).destination, /^https:\/\/oportal\./);
  }
  assert.ok(!fs.existsSync('portal/portal.html'));
});
