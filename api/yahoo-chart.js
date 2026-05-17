export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  const { symbol, interval, period1, period2 } = req.query;
  if (!symbol) return res.status(400).json({ error: "Missing symbol" });

  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=${interval || "1d"}&period1=${period1}&period2=${period2}`;

  try {
    const yahooRes = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "Accept": "application/json",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });

    if (!yahooRes.ok) {
      return res.status(yahooRes.status).json({ error: `Yahoo Finance error: ${yahooRes.status}` });
    }

    const data = await yahooRes.json();
    return res.status(200).json(data);
  } catch (err) {
    console.error("Yahoo chart error:", err);
    return res.status(500).json({ error: "Failed to fetch chart data from Yahoo Finance" });
  }
}
