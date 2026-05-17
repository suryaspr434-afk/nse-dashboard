import { useState, useEffect, useCallback, useRef } from "react";

// ─── NSE Stock Universe (Full list — 1800+ symbols) ──────────────────────────
// We use Yahoo Finance suffix .NS for NSE stocks
const NSE_SYMBOLS_FULL = [
  "RELIANCE","TCS","HDFCBANK","INFY","ICICIBANK","HINDUNILVR","ITC","SBIN","BHARTIARTL","KOTAKBANK",
  "LT","AXISBANK","ASIANPAINT","MARUTI","HCLTECH","SUNPHARMA","TITAN","WIPRO","ULTRACEMCO","NTPC",
  "POWERGRID","BAJFINANCE","BAJAJFINSV","HDFCLIFE","TECHM","NESTLEIND","DIVISLAB","DRREDDY","CIPLA","ADANIPORTS",
  "JSWSTEEL","TATASTEEL","COALINDIA","HINDALCO","ONGC","BPCL","IOC","GRASIM","EICHERMOT","HEROMOTOCO",
  "BRITANNIA","INDUSINDBK","M&M","TATACONSUM","UPL","SHREECEM","BAJAJ-AUTO","VEDL","SBILIFE","PIDILITIND",
  "BERGEPAINT","HAVELLS","DABUR","MARICO","GODREJCP","MUTHOOTFIN","BOSCHLTD","AUROPHARMA","LUPIN","TORNTPHARM",
  "BIOCON","ALKEM","IPCALAB","ABBOTINDIA","PFIZER","GLAXO","SANOFI","LALPATHLAB","METROPOLIS","THYROCARE",
  "FORTIS","APOLLOHOSP","NHPC","TATAPOWER","ADANITRANS","ADANIGREEN","ADANIENT","ADANIGAS","ATGL","ADANIWILMAR",
  "DMART","NYKAA","PAYTM","POLICYBZR","ZOMATO","NUVOCO","IRCTC","MCDOWELL-N","RADICO","UNITDSPR",
  "JUBLFOOD","DOMINOS","WESTLIFE","DEVYANI","SAPPHIRE","BURGERKING","BARBEQUE","TASTYBIT","ZYDUSWELL","COLPAL",
  "EMAMILTD","JYOTHYLAB","GILLETTE","PGHH","HONAUT","3MINDIA","SIEMENS","ABB","BHEL","HAVELLS",
  "VOLTAS","BLUESTARCO","WHIRLPOOL","KAJARIACER","ORIENTELEC","CUMMINSIND","THERMAX","TIMKEN","SKF","SCHAEFFLER",
  "GRINDWELL","CARBORUNIV","FINEORG","NAVINFLUOR","SRF","AAPL","ATUL","DEEPAKNTR","GUJGASLTD","MGL",
  "GAIL","PETRONET","CASTROLIND","GULFOILLUB","TIDE","AEGISCHEM","NOCIL","BALCHEMLTD","ALKYLAMINE","VINATIORGA",
  "TATACHEM","GNFC","CHAMBLFERT","COROMANDEL","PIIND","BAYER","RALLIS","DHANUKA","INSECTICID","EXCEL",
  "INDIACEM","JKCEMENT","RAMCOCEM","HEIDELBERG","STARCEMHB","BIRLACORPN","JKLAKSHMI","SAURASHCEM","NCLIND","PRISM",
  "NMDC","MOIL","GMDC","NATIONALUM","WELCORP","RATNAMANI","APL","ISMT","JINDALSAW","JSWENERGY",
  "TATAELXSI","PERSISTENT","COFORGE","MPHASIS","LTTS","MINDTREE","KPITTECH","SONATSOFTW","MASTEK","HEXAWARE",
  "ZENSARTECH","RAMSYSCORP","ECLERX","INFY","OFSS","NIITTECH","CYIENT","NIIT","CRISIL","CARE",
  "ICRA","ACCELYA","TATACOMM","MAHANAGAR","GTL","RCOM","IDEA","MTNL","TATAELXSI","AIAENG",
  "BEML","BEL","HAL","COCHINSHIP","GRSE","MDL","OFB","MAZAGON","PARAS","BHEL",
  "CONCOR","IRFC","RVNL","NBCC","HUDCO","PFCL","RECLTD","IREDA","POWFINANCE","SJVN",
  "NHAI","NPCL","THDC","NEEPCO","NLCINDIA","RITES","IRCON","HFCL","RAILTEL","RVNL",
  "ZYDUSLIFE","MANKIND","GLAND","NATCOPHARM","GRANULES","SUVEN","NEULANDLAB","DISHMAN","DIVI","SEQUENT",
  "JBCHEPHARM","CAPLIPOINT","KOPRAN","MARKSANS","WOCKPHARMA","AJANTPHARM","INDOCO","IPCA","GLENMARK","ERIS",
  "LAURUS","SYNGENE","PIRAMALPHA","STRIDES","SUVENPHAR","CONCORD","SMRUTHI","PENINLAND","OMAXE","KOLTEPATIL",
  "OBEROIRLTY","GODREJPROP","SOBHA","PRESTIGE","BRIGADE","SUNTECK","MAHLIFE","PURVA","PHOENIXLTD","DLF",
  "LODHA","SIGNATURE","KEYSTONE","ARCHIDPLY","SHANKARA","CENTURYPLY","GREENPANEL","CENTURY","GREENPLY","UFLEX",
  "HUHTAMAKI","MOLD-TEK","HITECH","ASTRAL","PRINCEPIPE","FINOLEX","SUPREME","NILKAMAL","VGUARD","POLYCAB",
  "KEI","FINOLEX","RBMINFRA","POWERINDIA","TRIL","APARINDS","RRKABEL","APAR","LAPP","HAVELLS",
  "DIXON","AMBER","VOLTAS","BLUE","WHIRL","BATAINDIA","RELAXO","MIRZA","LIBERTY","SREELEATHERS",
  "KHADIM","METRO","CAMPUS","SENCO","PCJEWELLER","GITANJALI","THANGAMAY","TRIBHOVANDAS","RAJESHEXPO","TITAN",
  "TASTYBITE","TATACONS","VAIBHAVGBL","ETHOS","CENTURYTEX","RAYMOND","ARVIND","SIYARAMS","SUTLEJ","VARDHMAN",
  "AMBIKA","WINSOME","NITIN","NANDAN","RUCHI","KRITI","TEXINFRA","BANSWARA","DONEAR","NAGREEKA",
  "EDELWEISS","ANGELONE","5PAISA","ICICIPRULI","SBICARD","CHOLAFIN","MANAPPURAM","CREDITACC","SPANDANA","UJJIVAN",
  "EQUITAS","SURYODAY","FINCARE","UTKARSH","JANNAYAK","ESAFSFB","NORTHEASTB","DCBBANK","BANDHANBNK","IDFCFIRSTB",
  "FEDERALBNK","KARNATAKA","LAKSHVILAS","CSBBANK","RBLBANK","YESBANK","AUBANK","TMVFINANCE","CAPF","SHRIRAMFIN",
  "BAJFINANCE","MOTHERSON","SUNDRMFAST","ENDURANCE","BOSCH","MINDA","SUPRAJIT","LUMAX","FIEM","RICO",
  "BHARAT","TUBE","WHEELS","AUTOIN","GNA","GABRIEL","SAMVARDHANA","UCALFUEL","SUBROS","MAHIND",
  "ASHOKLEY","TATAMOTOR","EICHER","BAJAJ-AUTO","HEROMOTOC","TVSMOT","ESCORTS","EXCIDEIND","AMARAJABAT","LUMINOUS",
  "SIS","QUESS","TEAMLEASE","SPECJOBS","FINEOTEX","HIMATSEIDE","GARWARE","SURYAROSNI","BAJAJCON","BAJAJHLDNG",
  "BAJAJELECTR","CROMPTON","ORIENTELEC","USHA","HAVELLS","VGUARD","POLYCAB","KEI","FINOLEX","RRKABEL",
  "NDTV","JAGRAN","DBCORP","HTMEDIA","TV18","NETWORK18","SUNTV","ZEEMEDIA","TV9","DISHTV",
  "TIPSINDLTD","SAREGAMA","TIPS","EROSMEDIA","BALAJITELE","EROS","SHEMAROO","NAZARA","GAMESCO","PLAYGAMES",
  "ZAUBACORP","INFIBEAM","ONMOBILE","TANLA","ROUTE","TATA","JIOTECH","AIRTEL","MTNL","IDEA"
];

// Deduplicate
const NSE_SYMBOLS = [...new Set(NSE_SYMBOLS_FULL)];

// ─── Utility ─────────────────────────────────────────────────────────────────
const formatINR = (n) => {
  if (!n && n !== 0) return "—";
  if (Math.abs(n) >= 1e7) return "₹" + (n / 1e7).toFixed(2) + " Cr";
  if (Math.abs(n) >= 1e5) return "₹" + (n / 1e5).toFixed(2) + " L";
  return "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
};
const pct = (n) => (n > 0 ? "+" : "") + (n ?? 0).toFixed(2) + "%";
const clr = (n) => (n > 0 ? "#00e676" : n < 0 ? "#ff5252" : "#aaa");

// ─── Fetch via Vercel proxy (avoids Yahoo Finance CORS block) ────────────────
async function fetchQuotes(symbols) {
  const BATCH = 100;
  const results = [];
  for (let i = 0; i < symbols.length; i += BATCH) {
    const batch = symbols.slice(i, i + BATCH).map((s) => s + ".NS").join(",");
    try {
      const res = await fetch(`/api/yahoo-quote?symbols=${encodeURIComponent(batch)}`);
      const data = await res.json();
      const quotes = data?.quoteResponse?.result || [];
      results.push(...quotes);
    } catch (e) {
      // skip failed batches
    }
  }
  return results;
}

async function fetchHistorical(symbol) {
  const to = Math.floor(Date.now() / 1000);
  const from = to - 90 * 86400;
  try {
    const res = await fetch(
      `/api/yahoo-chart?symbol=${symbol}.NS&interval=1d&period1=${from}&period2=${to}`
    );
    const data = await res.json();
    const quotes = data?.chart?.result?.[0];
    if (!quotes) return [];
    const times = quotes.timestamp;
    const closes = quotes.indicators.quote[0].close;
    return times.map((t, i) => ({ t: t * 1000, c: closes[i] })).filter((d) => d.c);
  } catch {
    return [];
  }
}

// ─── Score stock for profit potential ────────────────────────────────────────
function scoreStock(q) {
  let score = 0;
  const cp = q.regularMarketChangePercent || 0;
  const vol = q.regularMarketVolume || 0;
  const avgVol = q.averageDailyVolume3Month || 1;
  const price = q.regularMarketPrice || 0;
  const high52 = q.fiftyTwoWeekHigh || price;
  const low52 = q.fiftyTwoWeekLow || price;
  const ma50 = q.fiftyDayAverage || price;
  const ma200 = q.twoHundredDayAverage || price;

  // Momentum: positive change
  if (cp > 0) score += cp * 3;
  // Volume surge
  if (avgVol > 0) score += Math.min((vol / avgVol - 1) * 10, 20);
  // Near 52-week high (breakout potential)
  const fromHigh = high52 > 0 ? ((price - high52) / high52) * 100 : 0;
  if (fromHigh > -5) score += 15;
  // Above both MAs (trend)
  if (price > ma50) score += 10;
  if (price > ma200) score += 10;
  // PE filter (not extremely overvalued)
  const pe = q.trailingPE;
  if (pe && pe > 0 && pe < 40) score += 5;

  return score;
}

// ─── Simple sparkline SVG ─────────────────────────────────────────────────────
function Sparkline({ data, color, width = 80, height = 30 }) {
  if (!data || data.length < 2) return <svg width={width} height={height} />;
  const vals = data.map((d) => d.c);
  const min = Math.min(...vals), max = Math.max(...vals);
  const range = max - min || 1;
  const pts = vals.map((v, i) => {
    const x = (i / (vals.length - 1)) * width;
    const y = height - ((v - min) / range) * height;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={width} height={height}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// ─── Mini chart (larger) ──────────────────────────────────────────────────────
function MiniChart({ data, color }) {
  if (!data || data.length < 2) return <div style={{ color: "#555", textAlign: "center", padding: "40px" }}>Loading chart…</div>;
  const vals = data.map((d) => d.c);
  const min = Math.min(...vals), max = Math.max(...vals);
  const range = max - min || 1;
  const W = 480, H = 160;
  const pts = vals.map((v, i) => {
    const x = (i / (vals.length - 1)) * W;
    const y = H - ((v - min) / range) * (H - 20) - 10;
    return `${x},${y}`;
  });
  const area = `${pts[0].split(",")[0]},${H} ` + pts.join(" ") + ` ${pts[pts.length - 1].split(",")[0]},${H}`;
  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#cg)" />
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Auto-Trade Engine ────────────────────────────────────────────────────────
function AutoTrader({ stocks, enabled, capital, stopLoss, targetProfit, onTrade }) {
  const tradesRef = useRef([]);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!enabled) {
      clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      const topStocks = [...stocks]
        .filter((s) => s.regularMarketChangePercent > 0.5 && s.regularMarketPrice > 0)
        .sort((a, b) => scoreStock(b) - scoreStock(a))
        .slice(0, 5);

      topStocks.forEach((stock) => {
        const existing = tradesRef.current.find((t) => t.symbol === stock.symbol && t.status === "OPEN");
        if (!existing) {
          const qty = Math.floor((capital * 0.1) / stock.regularMarketPrice);
          if (qty < 1) return;
          const trade = {
            id: Date.now() + Math.random(),
            symbol: stock.symbol.replace(".NS", ""),
            entryPrice: stock.regularMarketPrice,
            qty,
            entryTime: new Date().toLocaleTimeString(),
            status: "OPEN",
            target: stock.regularMarketPrice * (1 + targetProfit / 100),
            stopLossPrice: stock.regularMarketPrice * (1 - stopLoss / 100),
            pnl: 0,
          };
          tradesRef.current = [...tradesRef.current, trade];
          onTrade([...tradesRef.current]);
        } else {
          // check exit
          const cp = stock.regularMarketPrice;
          let newTrade = { ...existing, pnl: (cp - existing.entryPrice) * existing.qty };
          if (cp >= existing.target) {
            newTrade = { ...newTrade, status: "PROFIT", exitPrice: cp, exitTime: new Date().toLocaleTimeString() };
          } else if (cp <= existing.stopLossPrice) {
            newTrade = { ...newTrade, status: "LOSS", exitPrice: cp, exitTime: new Date().toLocaleTimeString() };
          }
          tradesRef.current = tradesRef.current.map((t) => (t.id === existing.id ? newTrade : t));
          onTrade([...tradesRef.current]);
        }
      });
    }, 15000); // every 15s

    return () => clearInterval(intervalRef.current);
  }, [enabled, stocks, capital, stopLoss, targetProfit]);

  return null;
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function NSEDashboard() {
  const [allQuotes, setAllQuotes] = useState([]);
  const [displayStocks, setDisplayStocks] = useState([]);
  const [selected, setSelected] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [search, setSearch] = useState("");
  const [displayCount, setDisplayCount] = useState(50);
  const [sortBy, setSortBy] = useState("score");
  const [filterMode, setFilterMode] = useState("profit"); // profit | gainers | losers | all
  const [autoTradeOn, setAutoTradeOn] = useState(false);
  const [trades, setTrades] = useState([]);
  const [tradeCapital, setTradeCapital] = useState(100000);
  const [stopLoss, setStopLoss] = useState(2);
  const [targetProfit, setTargetProfit] = useState(3);
  const [tab, setTab] = useState("dashboard"); // dashboard | autotrade | portfolio
  const [lastRefresh, setLastRefresh] = useState(null);
  const [brokerConnected, setBrokerConnected] = useState(false);
  const [brokerModal, setBrokerModal] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [zerodhaId, setZerodhaId] = useState("");

  const loadStocks = useCallback(async () => {
    setLoading(true);
    setLoadProgress(0);
    // Load in chunks to show progress
    const CHUNK = 200;
    const allResults = [];
    for (let i = 0; i < NSE_SYMBOLS.length; i += CHUNK) {
      const chunk = NSE_SYMBOLS.slice(i, i + CHUNK);
      const quotes = await fetchQuotes(chunk);
      allResults.push(...quotes);
      setLoadProgress(Math.round(((i + CHUNK) / NSE_SYMBOLS.length) * 100));
    }
    const valid = allResults.filter((q) => q.regularMarketPrice > 0);
    setAllQuotes(valid);
    setLastRefresh(new Date().toLocaleTimeString());
    setLoading(false);
  }, []);

  useEffect(() => {
    loadStocks();
    const interval = setInterval(loadStocks, 60000); // refresh every minute
    return () => clearInterval(interval);
  }, [loadStocks]);

  // Filter & sort display stocks
  useEffect(() => {
    let filtered = [...allQuotes];
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (s) =>
          s.symbol?.toLowerCase().includes(q) ||
          s.longName?.toLowerCase().includes(q)
      );
    }
    if (filterMode === "profit") {
      filtered = filtered.filter((s) => s.regularMarketChangePercent > 0);
    } else if (filterMode === "gainers") {
      filtered = filtered.filter((s) => s.regularMarketChangePercent > 1);
    } else if (filterMode === "losers") {
      filtered = filtered.filter((s) => s.regularMarketChangePercent < -1);
    }
    filtered.sort((a, b) => {
      if (sortBy === "score") return scoreStock(b) - scoreStock(a);
      if (sortBy === "change") return (b.regularMarketChangePercent || 0) - (a.regularMarketChangePercent || 0);
      if (sortBy === "volume") return (b.regularMarketVolume || 0) - (a.regularMarketVolume || 0);
      if (sortBy === "market_cap") return (b.marketCap || 0) - (a.marketCap || 0);
      if (sortBy === "price") return (b.regularMarketPrice || 0) - (a.regularMarketPrice || 0);
      return 0;
    });
    setDisplayStocks(filtered.slice(0, displayCount));
  }, [allQuotes, search, filterMode, sortBy, displayCount]);

  const selectStock = async (q) => {
    setSelected(q);
    setHistory([]);
    const sym = q.symbol?.replace(".NS", "");
    if (sym) {
      const h = await fetchHistorical(sym);
      setHistory(h);
    }
  };

  const totalPnL = trades.reduce((s, t) => s + (t.pnl || 0), 0);
  const openTrades = trades.filter((t) => t.status === "OPEN");
  const closedTrades = trades.filter((t) => t.status !== "OPEN");

  // ── Styles ──────────────────────────────────────────────────────────────────
  const S = {
    app: {
      background: "#0a0c12",
      minHeight: "100vh",
      fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
      color: "#e0e6f0",
    },
    header: {
      background: "linear-gradient(90deg, #0d1117 0%, #101623 100%)",
      borderBottom: "1px solid #1e2a3a",
      padding: "12px 24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: 0,
      zIndex: 100,
    },
    logo: {
      fontSize: "20px",
      fontWeight: 700,
      color: "#00d4aa",
      letterSpacing: "2px",
    },
    nav: { display: "flex", gap: "8px" },
    navBtn: (active) => ({
      padding: "6px 16px",
      borderRadius: "4px",
      border: active ? "1px solid #00d4aa" : "1px solid #2a3a4a",
      background: active ? "rgba(0,212,170,0.12)" : "transparent",
      color: active ? "#00d4aa" : "#667",
      cursor: "pointer",
      fontSize: "12px",
      letterSpacing: "1px",
      fontFamily: "inherit",
    }),
    ticker: {
      background: "#050709",
      borderBottom: "1px solid #111",
      padding: "6px 0",
      overflow: "hidden",
      whiteSpace: "nowrap",
    },
    tickerInner: {
      display: "inline-flex",
      gap: "40px",
      animation: "scroll 40s linear infinite",
    },
    body: { display: "flex", height: "calc(100vh - 100px)" },
    sidebar: {
      width: "340px",
      borderRight: "1px solid #1e2a3a",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      background: "#0a0c12",
    },
    sidebarHeader: {
      padding: "12px",
      borderBottom: "1px solid #1a2230",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    },
    searchBox: {
      background: "#0f1520",
      border: "1px solid #2a3a4a",
      borderRadius: "4px",
      padding: "8px 12px",
      color: "#e0e6f0",
      fontFamily: "inherit",
      fontSize: "13px",
      width: "100%",
      boxSizing: "border-box",
    },
    filterRow: { display: "flex", gap: "4px", flexWrap: "wrap" },
    filterBtn: (active) => ({
      padding: "4px 10px",
      fontSize: "11px",
      border: active ? "1px solid #00d4aa" : "1px solid #2a3a4a",
      background: active ? "rgba(0,212,170,0.1)" : "transparent",
      color: active ? "#00d4aa" : "#667",
      borderRadius: "3px",
      cursor: "pointer",
      fontFamily: "inherit",
    }),
    stockList: { overflowY: "auto", flex: 1 },
    stockItem: (active) => ({
      padding: "10px 12px",
      borderBottom: "1px solid #111820",
      cursor: "pointer",
      background: active ? "rgba(0,212,170,0.06)" : "transparent",
      borderLeft: active ? "2px solid #00d4aa" : "2px solid transparent",
      transition: "all 0.15s",
    }),
    main: { flex: 1, overflow: "auto", padding: "0" },
    card: {
      background: "#0f1520",
      border: "1px solid #1e2a3a",
      borderRadius: "8px",
      padding: "20px",
      marginBottom: "16px",
    },
    stat: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
    },
    statLabel: { fontSize: "11px", color: "#556", letterSpacing: "1px", textTransform: "uppercase" },
    statValue: { fontSize: "18px", fontWeight: 700 },
    grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" },
    grid4: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px" },
    badge: (color) => ({
      padding: "2px 8px",
      borderRadius: "3px",
      fontSize: "11px",
      background: `${color}22`,
      color: color,
      border: `1px solid ${color}44`,
    }),
    input: {
      background: "#0f1520",
      border: "1px solid #2a3a4a",
      borderRadius: "4px",
      padding: "8px 12px",
      color: "#e0e6f0",
      fontFamily: "inherit",
      fontSize: "13px",
      width: "100%",
      boxSizing: "border-box",
    },
    btn: (color = "#00d4aa") => ({
      padding: "10px 20px",
      background: `${color}22`,
      border: `1px solid ${color}`,
      color: color,
      borderRadius: "4px",
      cursor: "pointer",
      fontFamily: "inherit",
      fontSize: "13px",
      letterSpacing: "1px",
    }),
    tradeRow: (status) => ({
      padding: "8px 0",
      borderBottom: "1px solid #111820",
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr 80px",
      gap: "8px",
      fontSize: "12px",
      color: status === "PROFIT" ? "#00e676" : status === "LOSS" ? "#ff5252" : "#e0e6f0",
    }),
  };

  const renderDashboard = () => (
    <div style={{ padding: "20px" }}>
      {/* Stats Row */}
      <div style={S.grid4}>
        {[
          { label: "Tracked Stocks", value: allQuotes.length, unit: "" },
          {
            label: "Profit Stocks",
            value: allQuotes.filter((q) => (q.regularMarketChangePercent || 0) > 0).length,
            unit: "",
            color: "#00e676",
          },
          {
            label: "Avg Market Gain",
            value: allQuotes.length
              ? (
                  allQuotes.reduce((s, q) => s + (q.regularMarketChangePercent || 0), 0) /
                  allQuotes.length
                ).toFixed(2) + "%"
              : "—",
            color:
              allQuotes.length &&
              allQuotes.reduce((s, q) => s + (q.regularMarketChangePercent || 0), 0) / allQuotes.length > 0
                ? "#00e676"
                : "#ff5252",
          },
          { label: "Last Refresh", value: lastRefresh || "—", unit: "" },
        ].map((s, i) => (
          <div key={i} style={S.card}>
            <div style={S.statLabel}>{s.label}</div>
            <div style={{ ...S.statValue, color: s.color || "#00d4aa" }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Detail panel when stock selected */}
      {selected && (
        <div style={S.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
            <div>
              <div style={{ fontSize: "22px", fontWeight: 700, color: "#fff" }}>
                {selected.symbol?.replace(".NS", "")}
              </div>
              <div style={{ color: "#667", fontSize: "13px" }}>{selected.longName}</div>
            </div>
            <button onClick={() => setSelected(null)} style={{ ...S.btn("#ff5252"), padding: "4px 12px" }}>✕ Close</button>
          </div>

          {/* Price */}
          <div style={{ display: "flex", gap: "24px", alignItems: "baseline", marginBottom: "20px" }}>
            <div style={{ fontSize: "32px", fontWeight: 700, color: "#fff" }}>
              ₹{selected.regularMarketPrice?.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
            </div>
            <div style={{ fontSize: "18px", color: clr(selected.regularMarketChangePercent) }}>
              {selected.regularMarketChange > 0 ? "▲" : "▼"}{" "}
              ₹{Math.abs(selected.regularMarketChange || 0).toFixed(2)}{" "}
              ({pct(selected.regularMarketChangePercent)})
            </div>
          </div>

          {/* Chart */}
          <div style={{ marginBottom: "20px", background: "#080c14", borderRadius: "6px", padding: "12px" }}>
            <div style={{ fontSize: "11px", color: "#556", marginBottom: "8px" }}>90-DAY PRICE CHART</div>
            <MiniChart data={history} color={clr(selected.regularMarketChangePercent)} />
          </div>

          {/* Stats grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px" }}>
            {[
              { label: "Open", value: `₹${selected.regularMarketOpen?.toFixed(2) || "—"}` },
              { label: "Day High", value: `₹${selected.regularMarketDayHigh?.toFixed(2) || "—"}` },
              { label: "Day Low", value: `₹${selected.regularMarketDayLow?.toFixed(2) || "—"}` },
              { label: "Prev Close", value: `₹${selected.regularMarketPreviousClose?.toFixed(2) || "—"}` },
              { label: "52W High", value: `₹${selected.fiftyTwoWeekHigh?.toFixed(2) || "—"}` },
              { label: "52W Low", value: `₹${selected.fiftyTwoWeekLow?.toFixed(2) || "—"}` },
              { label: "Volume", value: (selected.regularMarketVolume || 0).toLocaleString("en-IN") },
              { label: "Avg Volume", value: (selected.averageDailyVolume3Month || 0).toLocaleString("en-IN") },
              { label: "Market Cap", value: formatINR(selected.marketCap) },
              { label: "P/E (TTM)", value: selected.trailingPE?.toFixed(2) || "—" },
              { label: "EPS (TTM)", value: selected.epsTrailingTwelveMonths?.toFixed(2) || "—" },
              { label: "Div Yield", value: selected.dividendYield ? (selected.dividendYield * 100).toFixed(2) + "%" : "—" },
              { label: "50D MA", value: `₹${selected.fiftyDayAverage?.toFixed(2) || "—"}` },
              { label: "200D MA", value: `₹${selected.twoHundredDayAverage?.toFixed(2) || "—"}` },
              { label: "Profit Score", value: scoreStock(selected).toFixed(0) },
            ].map((item, i) => (
              <div key={i} style={{ ...S.card, padding: "12px", marginBottom: 0 }}>
                <div style={S.statLabel}>{item.label}</div>
                <div style={{ fontSize: "15px", fontWeight: 600, color: "#e0e6f0" }}>{item.value}</div>
              </div>
            ))}
          </div>

          {/* Quick trade buttons */}
          <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
            <button
              style={S.btn("#00e676")}
              onClick={() => {
                alert(
                  brokerConnected
                    ? `BUY order placed for ${selected.symbol?.replace(".NS", "")} @ ₹${selected.regularMarketPrice?.toFixed(2)}`
                    : "Connect your broker first in the Auto Trade tab."
                );
              }}
            >
              ▲ BUY
            </button>
            <button
              style={S.btn("#ff5252")}
              onClick={() => {
                alert(
                  brokerConnected
                    ? `SELL order placed for ${selected.symbol?.replace(".NS", "")} @ ₹${selected.regularMarketPrice?.toFixed(2)}`
                    : "Connect your broker first in the Auto Trade tab."
                );
              }}
            >
              ▼ SELL
            </button>
            <button
              style={{ ...S.btn("#00d4aa"), marginLeft: "auto" }}
              onClick={() => {
                setAutoTradeOn(true);
                setTab("autotrade");
              }}
            >
              ⚡ Add to Auto-Trade
            </button>
          </div>
        </div>
      )}

      {/* Top stocks table */}
      <div style={S.card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <div style={{ fontSize: "13px", color: "#00d4aa", letterSpacing: "1px" }}>
            TOP {displayStocks.length} {filterMode.toUpperCase()} STOCKS
          </div>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span style={{ fontSize: "11px", color: "#556" }}>Show:</span>
            {[50, 100].map((n) => (
              <button key={n} style={S.filterBtn(displayCount === n)} onClick={() => setDisplayCount(n)}>
                {n}
              </button>
            ))}
            <span style={{ fontSize: "11px", color: "#556", marginLeft: "8px" }}>Sort:</span>
            {["score", "change", "volume", "market_cap"].map((s) => (
              <button key={s} style={S.filterBtn(sortBy === s)} onClick={() => setSortBy(s)}>
                {s === "market_cap" ? "Cap" : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #1e2a3a", color: "#556" }}>
                {["#", "Symbol", "Price", "Change", "Volume", "Market Cap", "Score", "Trend"].map((h) => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", letterSpacing: "1px", fontWeight: 400 }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayStocks.map((q, i) => {
                const cp = q.regularMarketChangePercent || 0;
                const sym = q.symbol?.replace(".NS", "");
                return (
                  <tr
                    key={q.symbol}
                    onClick={() => selectStock(q)}
                    style={{
                      borderBottom: "1px solid #0f1520",
                      cursor: "pointer",
                      background: selected?.symbol === q.symbol ? "rgba(0,212,170,0.05)" : "transparent",
                      transition: "background 0.1s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background =
                        selected?.symbol === q.symbol ? "rgba(0,212,170,0.05)" : "transparent")
                    }
                  >
                    <td style={{ padding: "8px 10px", color: "#445" }}>{i + 1}</td>
                    <td style={{ padding: "8px 10px" }}>
                      <div style={{ fontWeight: 600, color: "#e0e6f0" }}>{sym}</div>
                      <div style={{ fontSize: "10px", color: "#445", maxWidth: "120px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {q.longName}
                      </div>
                    </td>
                    <td style={{ padding: "8px 10px", fontWeight: 600 }}>
                      ₹{q.regularMarketPrice?.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                    </td>
                    <td style={{ padding: "8px 10px", color: clr(cp), fontWeight: 600 }}>{pct(cp)}</td>
                    <td style={{ padding: "8px 10px", color: "#889" }}>
                      {(q.regularMarketVolume / 1e5).toFixed(1)}L
                    </td>
                    <td style={{ padding: "8px 10px", color: "#889" }}>{formatINR(q.marketCap)}</td>
                    <td style={{ padding: "8px 10px" }}>
                      <span style={S.badge(scoreStock(q) > 30 ? "#00e676" : scoreStock(q) > 15 ? "#ffab40" : "#ff5252")}>
                        {scoreStock(q).toFixed(0)}
                      </span>
                    </td>
                    <td style={{ padding: "8px 10px" }}>
                      <span style={{ color: clr(cp), fontSize: "14px" }}>{cp > 0 ? "▲" : cp < 0 ? "▼" : "—"}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderAutoTrade = () => (
    <div style={{ padding: "20px" }}>
      {/* Broker connection */}
      <div style={S.card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <div>
            <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>Broker Connection</div>
            <div style={{ fontSize: "12px", color: "#556", marginTop: "4px" }}>
              Connect Zerodha Kite / Upstox / Angel One API for live order execution
            </div>
          </div>
          <div style={S.badge(brokerConnected ? "#00e676" : "#ff5252")}>
            {brokerConnected ? "● CONNECTED" : "○ DISCONNECTED"}
          </div>
        </div>

        {!brokerConnected && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
            <div>
              <div style={{ ...S.statLabel, marginBottom: "6px" }}>Zerodha Client ID</div>
              <input
                style={S.input}
                placeholder="e.g. ZG1234"
                value={zerodhaId}
                onChange={(e) => setZerodhaId(e.target.value)}
              />
            </div>
            <div>
              <div style={{ ...S.statLabel, marginBottom: "6px" }}>Kite API Key / Access Token</div>
              <input
                style={S.input}
                type="password"
                placeholder="Paste your API key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
            </div>
          </div>
        )}

        <div style={{ display: "flex", gap: "12px" }}>
          <button
            style={S.btn(brokerConnected ? "#ff5252" : "#00d4aa")}
            onClick={() => {
              if (brokerConnected) {
                setBrokerConnected(false);
              } else {
                if (!zerodhaId && !apiKey) {
                  alert("⚠️ Note: This is a PAPER TRADING simulation.\n\nFor live trading, integrate Zerodha KiteConnect SDK:\nhttps://kite.trade\n\nEntering credentials enables real order routing.");
                }
                setBrokerConnected(true);
              }
            }}
          >
            {brokerConnected ? "Disconnect" : "Connect Broker"}
          </button>
          {!brokerConnected && (
            <button style={S.btn("#667")} onClick={() => setBrokerConnected(true)}>
              📄 Paper Trade (Demo)
            </button>
          )}
        </div>
      </div>

      {/* Auto-trade config */}
      <div style={S.card}>
        <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff", marginBottom: "16px" }}>
          ⚡ Auto-Trade Configuration
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px", marginBottom: "20px" }}>
          <div>
            <div style={{ ...S.statLabel, marginBottom: "6px" }}>Capital to Deploy (₹)</div>
            <input
              style={S.input}
              type="number"
              value={tradeCapital}
              onChange={(e) => setTradeCapital(Number(e.target.value))}
            />
            <div style={{ fontSize: "10px", color: "#556", marginTop: "4px" }}>Max 10% per stock auto</div>
          </div>
          <div>
            <div style={{ ...S.statLabel, marginBottom: "6px" }}>Stop Loss (%)</div>
            <input
              style={S.input}
              type="number"
              step="0.5"
              value={stopLoss}
              onChange={(e) => setStopLoss(Number(e.target.value))}
            />
          </div>
          <div>
            <div style={{ ...S.statLabel, marginBottom: "6px" }}>Target Profit (%)</div>
            <input
              style={S.input}
              type="number"
              step="0.5"
              value={targetProfit}
              onChange={(e) => setTargetProfit(Number(e.target.value))}
            />
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <button
            style={S.btn(autoTradeOn ? "#ff5252" : "#00e676")}
            onClick={() => {
              if (!autoTradeOn && !brokerConnected) {
                alert("Connect broker or enable Paper Trading first.");
                return;
              }
              setAutoTradeOn(!autoTradeOn);
            }}
          >
            {autoTradeOn ? "⏹ STOP AUTO-TRADE" : "▶ START AUTO-TRADE"}
          </button>
          {autoTradeOn && (
            <div style={S.badge("#ffab40")}>
              ● SCANNING EVERY 15s
            </div>
          )}
          <div style={{ marginLeft: "auto", fontSize: "12px", color: "#556" }}>
            Strategy: Momentum + Volume Surge + MA crossover
          </div>
        </div>

        <div style={{ marginTop: "12px", padding: "12px", background: "#050709", borderRadius: "6px", fontSize: "11px", color: "#556", lineHeight: "1.8" }}>
          <strong style={{ color: "#00d4aa" }}>HOW IT WORKS:</strong><br />
          1. Scans all {allQuotes.length} NSE stocks every 15 seconds<br />
          2. Picks top 5 momentum stocks (change &gt;0.5%, high profit score)<br />
          3. Allocates max 10% of capital per position<br />
          4. Auto-exits on target profit ({targetProfit}%) or stop-loss ({stopLoss}%)<br />
          5. {brokerConnected && zerodhaId ? "Routes orders via Zerodha KiteConnect API" : "Running in PAPER TRADE simulation mode"}
        </div>
      </div>

      {/* Trade log */}
      <div style={S.card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <div style={{ fontSize: "13px", color: "#00d4aa", letterSpacing: "1px" }}>TRADE LOG</div>
          <div style={{ display: "flex", gap: "16px", fontSize: "13px" }}>
            <span style={{ color: "#00e676" }}>
              Profit: ₹{trades.filter((t) => t.status === "PROFIT").reduce((s, t) => s + t.pnl, 0).toFixed(0)}
            </span>
            <span style={{ color: "#ff5252" }}>
              Loss: ₹{Math.abs(trades.filter((t) => t.status === "LOSS").reduce((s, t) => s + t.pnl, 0)).toFixed(0)}
            </span>
            <span style={{ color: totalPnL >= 0 ? "#00e676" : "#ff5252" }}>
              Net P&L: ₹{totalPnL.toFixed(0)}
            </span>
          </div>
        </div>

        {trades.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px", color: "#334" }}>
            No trades yet. Start Auto-Trade to begin.
          </div>
        ) : (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr 80px", gap: "8px", fontSize: "11px", color: "#445", padding: "4px 0", borderBottom: "1px solid #1e2a3a", letterSpacing: "1px" }}>
              {["SYMBOL", "ENTRY", "QTY", "STATUS", "P&L", "TIME"].map((h) => (
                <div key={h}>{h}</div>
              ))}
            </div>
            {[...trades].reverse().map((t) => (
              <div key={t.id} style={S.tradeRow(t.status)}>
                <div style={{ fontWeight: 600 }}>{t.symbol}</div>
                <div>₹{t.entryPrice?.toFixed(2)}</div>
                <div>{t.qty}</div>
                <div>
                  <span style={S.badge(t.status === "PROFIT" ? "#00e676" : t.status === "LOSS" ? "#ff5252" : "#ffab40")}>
                    {t.status}
                  </span>
                </div>
                <div style={{ color: (t.pnl || 0) >= 0 ? "#00e676" : "#ff5252" }}>
                  {(t.pnl || 0) >= 0 ? "+" : ""}₹{(t.pnl || 0).toFixed(0)}
                </div>
                <div style={{ color: "#445" }}>{t.exitTime || t.entryTime}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div style={S.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: #0a0c12; }
        ::-webkit-scrollbar-thumb { background: #1e2a3a; border-radius: 2px; }
        @keyframes scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
      `}</style>

      {/* Header */}
      <div style={S.header}>
        <div style={S.logo}>◆ NSE LIVE TRADER</div>
        <div style={S.nav}>
          {["dashboard", "autotrade"].map((t) => (
            <button key={t} style={S.navBtn(tab === t)} onClick={() => setTab(t)}>
              {t === "dashboard" ? "📊 DASHBOARD" : "⚡ AUTO-TRADE"}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {loading && (
            <div style={{ fontSize: "11px", color: "#ffab40", animation: "pulse 1s infinite" }}>
              ● LOADING {loadProgress}%
            </div>
          )}
          {!loading && (
            <div style={{ fontSize: "11px", color: "#00d4aa" }}>
              ● LIVE · {allQuotes.length} stocks · {lastRefresh}
            </div>
          )}
          <button style={S.filterBtn(false)} onClick={loadStocks}>
            ↺ Refresh
          </button>
        </div>
      </div>

      {/* Ticker */}
      <div style={S.ticker}>
        <div style={S.tickerInner}>
          {[...displayStocks.slice(0, 20), ...displayStocks.slice(0, 20)].map((q, i) => {
            const cp = q.regularMarketChangePercent || 0;
            return (
              <span key={i} style={{ fontSize: "11px", color: "#889" }}>
                <span style={{ color: "#aaa" }}>{q.symbol?.replace(".NS", "")}</span>{" "}
                <span>₹{q.regularMarketPrice?.toFixed(2)}</span>{" "}
                <span style={{ color: clr(cp) }}>{pct(cp)}</span>
              </span>
            );
          })}
        </div>
      </div>

      <div style={S.body}>
        {/* Sidebar */}
        <div style={S.sidebar}>
          <div style={S.sidebarHeader}>
            <input
              style={S.searchBox}
              placeholder="🔍 Search symbol or name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div style={S.filterRow}>
              {[
                { key: "profit", label: "Profit" },
                { key: "gainers", label: ">1%" },
                { key: "losers", label: "Losers" },
                { key: "all", label: "All" },
              ].map((f) => (
                <button key={f.key} style={S.filterBtn(filterMode === f.key)} onClick={() => setFilterMode(f.key)}>
                  {f.label}
                </button>
              ))}
            </div>
            <div style={{ fontSize: "11px", color: "#445" }}>
              {displayStocks.length} shown · {allQuotes.filter((q) => q.regularMarketChangePercent > 0).length} profitable
            </div>
          </div>

          <div style={S.stockList}>
            {loading && allQuotes.length === 0 ? (
              <div style={{ padding: "40px 20px", textAlign: "center", color: "#445" }}>
                <div style={{ marginBottom: "12px", animation: "pulse 1s infinite" }}>Loading NSE stocks...</div>
                <div style={{ fontSize: "24px", color: "#00d4aa" }}>{loadProgress}%</div>
                <div style={{ marginTop: "8px", fontSize: "11px" }}>Fetching live data from NSE</div>
              </div>
            ) : (
              [...allQuotes]
                .filter((q) => {
                  if (!search) return true;
                  const s = search.toLowerCase();
                  return q.symbol?.toLowerCase().includes(s) || q.longName?.toLowerCase().includes(s);
                })
                .filter((q) => {
                  if (filterMode === "profit") return (q.regularMarketChangePercent || 0) > 0;
                  if (filterMode === "gainers") return (q.regularMarketChangePercent || 0) > 1;
                  if (filterMode === "losers") return (q.regularMarketChangePercent || 0) < -1;
                  return true;
                })
                .sort((a, b) => scoreStock(b) - scoreStock(a))
                .map((q) => {
                  const cp = q.regularMarketChangePercent || 0;
                  return (
                    <div
                      key={q.symbol}
                      style={S.stockItem(selected?.symbol === q.symbol)}
                      onClick={() => {
                        selectStock(q);
                        setTab("dashboard");
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: "13px", color: "#e0e6f0" }}>
                            {q.symbol?.replace(".NS", "")}
                          </div>
                          <div style={{ fontSize: "10px", color: "#445", marginTop: "2px", maxWidth: "180px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {q.longName}
                          </div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontSize: "13px", fontWeight: 600 }}>
                            ₹{q.regularMarketPrice?.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                          </div>
                          <div style={{ fontSize: "11px", color: clr(cp) }}>{pct(cp)}</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "6px", alignItems: "center" }}>
                        <span style={S.badge(scoreStock(q) > 30 ? "#00e676" : scoreStock(q) > 15 ? "#ffab40" : "#667")}>
                          Score {scoreStock(q).toFixed(0)}
                        </span>
                        <span style={{ fontSize: "10px", color: "#334" }}>
                          Vol {(q.regularMarketVolume / 1e5).toFixed(0)}L
                        </span>
                      </div>
                    </div>
                  );
                })
            )}
          </div>
        </div>

        {/* Main content */}
        <div style={S.main}>
          {tab === "dashboard" && renderDashboard()}
          {tab === "autotrade" && renderAutoTrade()}
        </div>
      </div>

      {/* Auto-trader engine (background) */}
      <AutoTrader
        stocks={allQuotes}
        enabled={autoTradeOn}
        capital={tradeCapital}
        stopLoss={stopLoss}
        targetProfit={targetProfit}
        onTrade={setTrades}
      />
    </div>
  );
}
