# 網站架構

## 1. 檔案、建置與執行期

```mermaid
flowchart TB
  subgraph SRC["原始檔（版控）"]
    PKG["package.json 腳本與開發相依"]
    HTML["index.html 版面模板"]
    CSS["style.css"]
    SHARED["shared/render.js<br/>js/*.js（setlist・penlight・share-card・micro）"]
    APP["app.js 所有互動"]
    SONGS["songs.js<br/>SONGS・UT・PEN・BEAT・CLIMAX・LIVES"]
    LYR["song-lyrics.js・song-lyrics-live.js<br/>逐行歌詞 acts・sing・call（免建置直開用）"]
    I18N["i18n.js 英日字典"]
    KS["karaoke-sources.js 逐字時間<br/>karaoke-cache.json 靜態快取"]
    LOG["CHANGELOG.md"]
  end

  subgraph CI["GitHub Actions：push / PR main"]
    CHK["npm run check"] --> TK["npm run test:karaoke"] --> UT["npm run test:unit"] --> RO["npm run romaji"] --> BLD["npm run build（esbuild 壓縮）"] --> UI["npm run test:ui"]
  end
  SRC --> CI

  subgraph DIST["dist → GitHub Pages：ado.kuti.cc"]
    Z["/ 中文首頁（落地頁）"]
    SL["songs/ 歌曲練習（歌單）"]
    EN["/en/"]
    JP["/jp/"]
    SP["song/id/ 三種語言<br/>base href・data-song・SEO"]
    LJ["lyrics/index.json・hashes.json<br/>lyrics/id.json・karaoke/id.json"]
    MISC["sitemap・robots・llms.txt・404<br/>i18n/en.js ja.js・各語系 manifest"]
  end
  BLD --> DIST

  subgraph RT["瀏覽器執行期：app.js SPA"]
    ROUTE{"route()<br/>#id@秒 或 data-song"}
    HOME["首頁 #home<br/>data-page=home：主視覺＋入口卡＋新手須知重點＋FAQ<br/>data-page=songs：書架＋全部歌曲＋曲目一覽"]
    SONG["歌曲頁 #song"]
    ROUTE -- 沒有歌 --> HOME
    ROUTE -- 有歌 --> SONG

    subgraph H["首頁（/）"]
      CRATE["斜線玻璃輪播：隨機抽、拖曳、放大轉場"]
      SEARCH["快速搜尋 q：Enter 帶字到 songs/?q="]
      LINKS["入口卡・新手須知重點（guide-data.js）"]
      FAQ["常見問題"]
    end
    subgraph SLH["歌曲練習（songs/）"]
      SHELF["推薦練習 9 首・最近幾首"]
      FILTER["篩選・排序・再看 12 首・待練清單 #list="]
      REEL["曲目索引"]
    end
    HOME --- SLH
    HOME --- H

    subgraph S["歌曲頁"]
      YT["YouTube 播放器<br/>只建一次，loadVideoById 換片"]
      LINES["歌詞：點句跳轉・自動捲動・卡拉OK"]
      CUE["現在要做的事＋下一個動作"]
      ALERT["大字提醒字卡＋邊框光"]
      TOOLS["練習工具列：速度・大字提醒・重複這句<br/>電腦浮在影片下方，手機固定在底部"]
      SHEETS["顯示、更多選單（dialog）<br/>電腦貼著按鈕浮出，手機從底部拉出"]
      TOOLS --> SHEETS
      IMM["沉浸模式 F"]
      PIP["歌詞小窗 P<br/>Document PiP，不行改 Canvas PiP"]
      LAMP["手燈連動 WebSocket<br/>127.0.0.1:51730"]
    end
    SONG --- S

    LOOP(("rAF frame()"))
    LOOP --> UPD["update()：行・cue・卡拉OK"]
    LOOP --> FX["舞台燈光・彩帶"]
    LOOP --> CLK["拍點聲 WebAudio"]
    LOOP --> LF["lampFrame() 每秒最多 5 則"]
    LOOP --> UP["updatePip()"]
  end
  DIST --> RT

  subgraph EXT["外部服務"]
    YTAPI["YouTube iframe_api・i.ytimg.com"]
    KAPI["lyrics.txw.qzz.io・AMLL・LRCLIB"]
    GH["GitHub API：PenlightSync 最新版"]
    GF["Google 表單"]
    GA["Google Analytics"]
    PS["PenlightSync App → 藍牙手燈"]
  end
  YT <--> YTAPI
  KS --> KAPI
  LAMP <--> PS
  TOOLS --> GF
  ROUTE --> GA
  H --> GH

  ST[("localStorage／sessionStorage<br/>theme・view-opts・mv-rate・list-sort<br/>tool-*・alert-off・recent・practice-setlist<br/>practice-count・guide-check・install-dismissed・list-shown")]
  RT <--> ST
```

### 1-1. 建置管線、共用模組與離線快取重點

- **`package.json` 腳本**：`check`（資料驗證）、`test`（`check`＋`test:karaoke`＋`test:unit`）、`test:unit`（`studio.test.mjs`、`kana.test.mjs`、`shared/modules.test.mjs`）、`test:ui`（Playwright E2E + A11y）、`romaji`、`build`、`stage3d:build`、`studio`、`dev`。
- **共用與拆分 UMD 模組**：`shared/render.js` 提供建置期（`scripts/build.mjs`）與瀏覽器共用的顏色／動作／歌詞與速覽渲染函式；`js/setlist.js`（待練清單與分享網址）、`js/penlight.js`（WebSocket 節流重連）可由 Node 單元測試直接 `require()` 驗證。
- **合併與壓縮（`esbuild`）**：`scripts/build.mjs` 將 `shared/render.js`、`js/setlist.js`、`js/penlight.js`、`js/micro.js`、`js/share-card.js`、`js/paper.js`、`app.js` 合併並壓縮為 `dist/app.js`（HTML 中的 `<!-- build:app-scripts:start/end -->` 收合為單一 `<script defer src="app.js?v=...">`），同時壓縮 `dist/style.css`、`dist/songs.js`、`dist/karaoke-sources.js`、`dist/i18n/{en,ja}.js`；`en/` 與 `jp/` 頁面在建置時會移除繁中 `LINESeedTW` 字型標記。
- **分首快取與多語系 PWA**：`karaoke-cache.json` 拆成 `dist/karaoke/<id>.json`，與 `lyrics/<id>.json`、`lyrics-live/<id>.json` 的內容雜湊一併寫入 `dist/lyrics/hashes.json`。Service Worker（`sw.js`）在安裝時原子快取 `CORE_PRECACHE`，並比對 `LYRICS_PRECACHE` 的每首 `?v=<hash>` 先復用舊快取命中項目，只抓新增或變動歌曲；`dist/` 不複製整包 `song-lyrics.js` / `song-lyrics-live.js`（僅保留於根目錄供免建置本機預覽），並輸出 `manifest.webmanifest`、`en/manifest.webmanifest`、`jp/manifest.webmanifest`（含 maskable SVG 與捷徑）。

## 2. 打開一首歌的流程

```mermaid
sequenceDiagram
  actor U as 使用者
  participant R as route()
  participant O as openSong()
  participant L as 歌詞載入
  participant P as YouTube 播放器
  participant K as 卡拉OK來源
  participant F as frame() 迴圈

  U->>R: 點歌（#id）或打開 song/id/
  Note over U,P: document click 先在使用者手勢內啟動播放，避免被擋聲音
  R->>O: openSong(s, @秒)
  O->>O: 標題・螢光棒・上下首・連結・remember()
  O->>L: fillSong()：沒載就 fetch lyrics/id.json
  L-->>O: 載好後再 fillSong() 一次
  O->>P: loadVideo()：沒有就 createPlayer，有就 loadVideoById
  P-->>O: 3 秒沒播 → 靜音播放＋提示
  O->>K: loadKaraokeTiming()（換歌時用 seq 丟掉舊結果）
  loop 每一格
    F->>F: update()：目前行、cue、大字提醒
    F->>F: 燈光・彩帶（CLIMAX）・手燈・小窗
  end
  P-->>F: 播完 ended() → 自動下一首（照首頁排序）
  U->>R: 返回 → 歌單（songs/）：停手燈、暫停、關沉浸、捲回 listY
```
