export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  const { symbols } = req.query;
  if (!symbols) return res.status(400).json({ error: "Missing symbols" });

  const fields = [
    "symbol","longName","regularMarketPrice","regularMarketChange",
    "regularMarketChangePercent","regularMarketVolume","marketCap",
    "regularMarketDayHigh","regularMarketDayLow","fiftyTwoWeekHigh",
    "fiftyTwoWeekLow","regularMarketPreviousClose","trailingPE","forwardPE",
    "priceToBook","epsTrailingTwelveMonths","dividendYield",
    "averageDailyVolume3Month","fiftyDayAverage","twoHundredDayAverage",
    "bid","ask","regularMarketOpen"
  ].join(",");

  const url = `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${encodeURIComponent(symbols)}&fields=${fields}`;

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
    console.error("Yahoo quote error:", err);
    return res.status(500).json({ error: "Failed to fetch quotes from Yahoo Finance" });
  }
}
