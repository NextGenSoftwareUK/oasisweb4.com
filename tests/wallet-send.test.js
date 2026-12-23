// The portal's send request, checked against what api/wallet/send-token reads. Nothing is sent.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

test('a send posts to send-token with both providers', async () => {
  const source = fs.readFileSync(path.join(__dirname, '..', 'portal', 'wallet.js'), 'utf8');
  const start = source.indexOf('async function sendToken(');
  const end = source.indexOf('* Refresh Wallets', start);
  const sent = [];
  const answers = ['recipient-address', '0.5', 'note'];
  const context = {
    walletState: { baseUrl: 'https://api.example.test', authToken: 't' },
    findWalletById: () => ({ address: 'sender-address' }),
    prompt: () => answers.shift(),
    alert: () => {},
    console: { error: () => {} },
    loadWallets: async () => {},
    fetch: async (url, options) => { sent.push({ url, body: JSON.parse(options.body) }); return { ok: true, json: async () => ({}) }; }
  };
  vm.runInNewContext(source.slice(start, source.lastIndexOf('/**', end)), context);
  await context.sendToken('w1', 'SolanaOASIS');
  assert.equal(sent.length, 1);
  assert.equal(sent[0].url, 'https://api.example.test/api/wallet/send-token');
  assert.deepEqual(sent[0].body, {
    fromWalletAddress: 'sender-address', toWalletAddress: 'recipient-address', amount: 0.5, memoText: 'note',
    fromProvider: { value: 'SolanaOASIS' }, toProvider: { value: 'SolanaOASIS' }
  });
});
