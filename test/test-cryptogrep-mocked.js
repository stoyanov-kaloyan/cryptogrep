const assert = require('assert');
const cryptogrep = require('../cryptogrep');

(async () => {
  console.log('Running cryptogrep mocked test...');

  const fakeResponse = { status: '1', message: 'OK', result: [
    { hash: '0xabc', from: '0x1', to: '0x2', value: '100', timeStamp: '1700000000' },
    { hash: '0xdef', from: '0x3', to: '0x4', value: '200', timeStamp: '1700000010' }
  ]};

  const fakeFetch = async (url) => ({ ok: true, json: async () => fakeResponse });

  try {
    const res = await cryptogrep.run({ address: '0xdeadbeef', apiKey: 'fake', mode: 'txs', limit: 2, fetch: fakeFetch });
    assert(res.count === 2, 'expected two txs');
    assert(res.txs[0].hash === '0xabc');
    console.log('✔ cryptogrep mocked test passed');
    process.exit(0);
  } catch (err) {
    console.error('✖ cryptogrep mocked test failed:', err.message);
    process.exit(2);
  }
})();