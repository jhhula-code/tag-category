export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'METHOD_NOT_ALLOWED' });

  try {
    const { query, clientId, clientSecret } = req.body || {};
    if (!query || !clientId || !clientSecret) {
      return res.status(400).json({ error: 'MISSING_REQUIRED_FIELDS' });
    }

    const url = `https://openapi.naver.com/v1/search/shop.json?query=${encodeURIComponent(query)}&display=1&start=1&sort=sim`;
    const naverRes = await fetch(url, {
      method: 'GET',
      headers: {
        'X-Naver-Client-Id': clientId,
        'X-Naver-Client-Secret': clientSecret
      }
    });

    const text = await naverRes.text();
    res.status(naverRes.status);
    res.setHeader('Content-Type', naverRes.headers.get('content-type') || 'application/json; charset=utf-8');
    return res.send(text);
  } catch (err) {
    return res.status(500).json({ error: 'PROXY_ERROR', message: String(err?.message || err) });
  }
}
