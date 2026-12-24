// Plan fees are charged in pounds (the Stripe prices are GBP). Run: node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

for (const file of ['pricing.html', 'products/mcp.html']) {
  test(`${file} shows no dollar plan fee`, () => {
    assert.doesNotMatch(read(file), /\$(0|9|29|99)(?![\d.,{])/);
    assert.match(read(file), /£29/);
  });
}

test('a plan card formats the amount in the currency the plan API returns', () => {
  const expression = read('pricing.html').match(/: (new Intl\.NumberFormat\('en-GB'.*\.format\(plan\.priceMonthly\));/)[1];
  const format = new Function('plan', `return ${expression};`);
  assert.strictEqual(format({ priceMonthly: 29, currency: 'GBP' }), '£29.00');
  // The free plan has no Stripe price, so the API's placeholder currency is not shown.
  assert.strictEqual(format({ priceMonthly: 0, currency: 'USD' }), '£0.00');
});

test('the built-in fallback plans are in pounds', () => {
  const page = read('pricing.html');
  assert.strictEqual(page.match(/currency: 'GBP',/g).length, 4);
});

test('nothing offers to buy credits: the API has no such route', () => {
  for (const file of ['pricing.html', 'checkout-success.html', 'products/mcp.html']) {
    assert.doesNotMatch(read(file), /checkout\/credits|credits-cta|buy (more )?credits|href="[^"]*#credits/i, file);
  }
});

test('a plan card does not repeat a limit the plan already lists', () => {
  const page = read('pricing.html');
  const lines = page.split('\n').filter((line) => line.includes('featuresList += `<li>'));
  assert.strictEqual(lines.length, 3);
  const build = new Function('plan', 'requestsText', 'storageText', `let featuresList = ''; ${lines.join('\n')} return featuresList;`);
  const listed = { features: ['30,000 API requests/month', '100 MB storage', 'Community support'], supportLevel: 'Community' };
  assert.strictEqual(build(listed, '30,000 API requests/month', '0 GB storage'), '');
  const bare = build({ features: ['Basic analytics'], supportLevel: 'Email' }, '10 API requests/month', '1 GB storage');
  assert.strictEqual(bare, '<li>10 API requests/month</li><li>1 GB storage</li><li>Email support</li>');
});
