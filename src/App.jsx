import { useState } from "react";
import IntradayApp from "./IntradayApp.jsx";
import NSEDashboard from "./NSEDashboard.jsx";

export default function App() {
  const [appTab, setAppTab] = useState("intraday");

  return (
    <div style={{ minHeight: "100vh", fontFamily: "system-ui, sans-serif" }}>
      {/* Top nav */}
      <div style={{
        background: "#0f172a", padding: "0 16px",
        display: "flex", alignItems: "center", gap: 8, height: 44,
        position: "sticky", top: 0, zIndex: 1000,
      }}>
        <span style={{ fontSize: 16, marginRight: 8 }}>📈</span>
        {[
          { key: "intraday", label: "📊 Intraday Intel" },
          { key: "nse",      label: "◆ NSE Live Trader" },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setAppTab(t.key)}
            style={{
              padding: "6px 16px", borderRadius: 8, border: "none",
              background: appTab === t.key ? "#3b82f6" : "transparent",
              color: appTab === t.key ? "#fff" : "#94a3b8",
              fontSize: 12, fontWeight: 700, cursor: "pointer",
              transition: "background 0.15s, color 0.15s",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {appTab === "intraday" && <IntradayApp />}
      {appTab === "nse"      && <NSEDashboard />}
    </div>
  );
}
