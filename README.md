# cryptogrep

Cryptogrep is a lightweight explorer grepping tool focused on Etherscan. It helps you query an address for recent transactions or token transfers and surface concise signals for research or agent consumption.

Usage:

  npm install
  node index.js --address 0x... --mode txs --limit 10

Features:
- Query Etherscan for recent txs (txlist) or token transfers (tokentx)
- Summarize results into compact JSON
- API key via ETHERSCAN_API_KEY env var

Next steps:
- Add support for multiple explorers (Polygonscan, Blockchair)
- Add rate-limit handling and retries
- Add mocked + integration tests and CI
