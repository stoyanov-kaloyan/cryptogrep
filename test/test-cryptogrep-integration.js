const cryptogrep = require('../cryptogrep');

(async () => {
  console.log('Running optional integration test (requires ETHERSCAN_API_KEY)...');
  try {
    const apiKey = process.env.ETHERSCAN_API_KEY;
    if (!apiKey) {
      console.log('Skipping integration test; ETHERSCAN_API_KEY not set.');
      process.exit(0);
    }
    // Use a known active address (example: Vitalik or exchange) - small limit
    const res = await cryptogrep.run({ address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e', apiKey, mode: 'txs', limit: 3 });
    console.log('Integration result sample:', res.txs || res.transfers);
    process.exit(0);
  } catch (err) {
    console.error('Integration test failed:', err.message);
    process.exit(2);
  }
})();