# Ado 應援指南 — Cloudflare Worker 訪客計數器說明

已透過 Cloudflare MCP 建置並部署完成：

- **KV Namespace**：`ado-visits`（ID：`30089639cbc04f97a304aecb86fb2924`），綁定名稱 `VISITS`
- **Worker**：`ado-visits`（採記憶體批次寫入：冷啟動首筆立即落盤，之後每累積 `FLUSH_COUNT=25` 次或滿 `FLUSH_INTERVAL_MS=180000`（3 分鐘）才寫入一次 KV，寫入失敗自動保留緩衝並退避）
- **同源路由**：`https://ado.kuti.cc/api/visit`（亦同步開啟 `https://ado-visits.kuti36.workers.dev`）
- **首頁串接**：已寫入根目錄 [`index.html`](../../index.html) 的 `<meta name="ado-visit-api" content="https://ado.kuti.cc/api/visit">`

## 想設定起始累計人數（例如接續原本 GA 總人數）

1. 到 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages → `ado-visits` → Settings → Variables and Secrets**，將 `INITIAL_COUNT` 改成你想要的數字（未有人訪問寫入過 KV 前有效），**或**
2. 到 **Storage & Databases → KV → `ado-visits`**，直接把 Key `ado_visitors` 的值設成目前累計數字（下一位新訪客就會從該數字 `+1` 開始）。
