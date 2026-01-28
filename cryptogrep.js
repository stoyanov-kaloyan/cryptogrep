const GATEWAY = 'https://api.etherscan.io/api';

async function fetchEtherscan(params, fetchImpl) {
  const url = new URL(GATEWAY);
  Object.entries(params).forEach(([k,v]) => url.searchParams.append(k, v));
  const f = fetchImpl || (typeof fetch !== 'undefined' ? fetch : undefined) || (await import('node-fetch')).default;
  const res = await f(url.toString());
  if (!res.ok) throw new Error(`Etherscan API error ${res.status}`);
  return res.json();
}

async function getTxs(address, apiKey, limit=10, fetchImpl) {
  const params = {
    module: 'account',
    action: 'txlist',
    address,
    startblock: '0',
    endblock: '99999999',
    page: '1',
    offset: String(limit),
    sort: 'desc',
    apikey: apiKey || ''
  };
  const data = await fetchEtherscan(params, fetchImpl);
  return data.result || [];
}

async function getTokenTransfers(address, apiKey, limit=10, fetchImpl) {
  const params = {
    module: 'account',
    action: 'tokentx',
    address,
    page: '1',
    offset: String(limit),
    sort: 'desc',
    apikey: apiKey || ''
  };
  const data = await fetchEtherscan(params, fetchImpl);
  return data.result || [];
}

function summarizeTxs(txs) {
  return txs.map(t => ({ hash: t.hash, from: t.from, to: t.to, value: t.value, timeStamp: t.timeStamp }));
}

module.exports = {
  run: async function(opts={}){
    const address = opts.address;
    const apiKey = opts.apiKey || process.env.ETHERSCAN_API_KEY;
    const mode = opts.mode || 'txs';
    const limit = opts.limit || 10;
    const fetchImpl = opts.fetch;

    if (!address) throw new Error('address required');

    if (mode === 'token') {
      const txs = await getTokenTransfers(address, apiKey, limit, fetchImpl);
      return { address, mode, count: txs.length, transfers: txs.slice(0, limit) };
    } else {
      const txs = await getTxs(address, apiKey, limit, fetchImpl);
      return { address, mode, count: txs.length, txs: summarizeTxs(txs.slice(0, limit)) };
    }
  }
};
