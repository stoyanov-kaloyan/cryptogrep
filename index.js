#!/usr/bin/env node
const minimist = require('minimist');
const cryptogrep = require('./cryptogrep');

const argv = minimist(process.argv.slice(2));
const addr = argv.a || argv.address;
const api = argv.k || argv.key;
const mode = argv.mode || 'txs';
const limit = argv.l || argv.limit || 10;

if (!addr) {
  console.error('Usage: cryptogrep --address <address> [--mode txs|token] [--limit N]');
  process.exit(1);
}

cryptogrep.run({ address: addr, apiKey: api, mode, limit }).then(res => {
  console.log(JSON.stringify(res, null, 2));
}).catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
