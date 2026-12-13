# Ado 應援指南

[![Ado 應援指南：看 MV，跟著亮起的歌詞一起應援](assets/og.jpg)](https://ado.kuti.cc/)

非官方粉絲製作的 Ado 演唱會應援練習網站。跟著官方 MV 或現場影片的同步歌詞，清楚標示哪裡拍手、哪裡喊聲、哪裡大合唱、哪裡揮手或安靜聽。預設不照任何一場的實際歌單排列，安心預習不怕暴雷。

**👉 打開網站：<https://ado.kuti.cc/>**
- 語系切換：[繁體中文](https://ado.kuti.cc/)・[English](https://ado.kuti.cc/en/)・[日本語](https://ado.kuti.cc/jp/)
- 專題頁面：[演唱會新手須知＆全曲手燈顏色](https://ado.kuti.cc/guide/)・[Adoの歌ってみたツアー2027 翻唱巡迴預習](https://ado.kuti.cc/tour/utattemita-2027/)

---

## 網站功能一覽

### 1. 收錄 159 首曲目與多維度找歌
- **完整曲庫**：收錄原創曲、合作曲與翻唱曲（包含《Adoの歌ってみたアルバム》第 1 張與《その２》全曲目，持續更新）。每首歌皆有獨立網址（`/song/<id>/`），可直接分享或帶入指定秒數。
- **分類與排序**：支援依「原創曲／合作曲／翻唱／現場／常唱精選／有應援／全部／待練清單」篩選，以及「推出順序」或「動作多的在前」排序。
- **首頁（落地頁）**：主視覺斜線輪播（隨機抽 10 首原創 MV 縮圖沿斜線排開，兩端疊成一落；可拖曳、點選，點正中間那張或搜尋欄旁寫著那首歌名的按鈕直接放大進歌曲頁）與即時全文搜尋（日／中／英文皆可，按 `/` 快速搜尋），下面是「歌曲練習／新手須知／2027 巡迴預習／手燈連動」入口卡、新手須知重點（現場規定與行前注意事項）和常見問題。
- **歌曲練習頁（`/songs/`）**：「推薦練習（9 首必練）」、「最近幾首」、全部歌曲（封面格；篩選、排序、待練清單）與「曲目索引（全部歌曲照年份一年一排，練過的打勾）」。

### 2. 同步歌詞與逐行應援標記
- **多語歌詞與卡拉 OK**：繁中版提供日文（可開關假名注音）與繁體中文翻譯；英文版附羅馬拼音；日文版呈現純日文。支援逐字卡拉 OK 同步、自動捲動、景深聚焦、字體飛入與三段字體大小。
- **7 種應援動作標色**：歌詞依「大合唱、拍手（含反拍）、揮手、跳躍、喊聲、手勢、安靜聽」分色標示，觀眾要唱的詞與喊聲另外強調；可一鍵切換「只看大合唱」或跳轉上／下一段大合唱。
- **MV／現場版（Live）雙軌切換**：收錄 28 首官方現場影片（含 Utattemita Live Movie 單曲區間播放、專屬單曲進度列與區間鎖定保護）與多首官方現場音源，並可在「更多」選單開啟「優先播放 Live 版」。

### 3. 即時提示、動作動畫與應援速覽
- **大字提醒與節拍動畫**：播放時於對應段落跳出提醒字卡與跟著歌曲節拍動作的小人動畫（大合唱、喊聲、拍手／反拍、揮手、跳躍），支援「減少動態效果」與淺色／深色主題。
- **現在要做的事與整首時間軸**：電腦版影片下方即時顯示當前動作、接下來 3 個應援動作倒數，以及可點擊跳轉的整首應援時間軸。
- **應援速覽**：提供手燈推薦色、應援重點、出處、收錄專輯、製作團隊、Uta-Net 正版歌詞連結、串流平台與關聯曲延伸聽。

### 4. 多元練習工具
- **3D 沉浸模式（快捷鍵 `F`）**：模擬從觀眾席看向舞台大螢幕的 3D 演唱會場館，具備上下層舞台、光束、依代表色隨拍子擺動的觀眾席手燈海，以及副歌高潮彩帶與舞台特效。
- **歌詞小窗（PiP，快捷鍵 `P`）**：將即時同步歌詞與應援提示獨立成懸浮視窗，可一邊做其他事一邊練習。
- **背詞與單句循環**：「遮住後面的歌詞」把還沒唱到的句子糊掉、唱到才揭曉；「重複這句」（快捷鍵 `R`）播到句尾自動回句首，點別句可延伸成 A-B 範圍。
- **試聽**：歌曲練習頁、巡演頁、新手須知的歌單上按耳機鍵，畫面底部浮出一條試聽條（歌名、轉動的 CD、計時），播 Apple Music 的試聽 15 秒後自動淡出；只有 Apple Music 有試聽的歌才有試聽鍵。新歌上架後執行 `node scripts/apple-previews.mjs` 更新對照表。
- **播放與自訂清單**：支援 0.5×／0.75×／1× 變速練習、舞台燈光、播完自動下一首（預設開啟）、隨機播放、下一首接關聯曲，以及可分享連結或存成圖片的「待練清單」，歌單上顯示每首「已練幾次」。

### 5. 專題頁面
- **演唱會新手須知＆全曲手燈顏色（`/guide/`）**：整理入場前必看現場規定（全程禁止拍照錄音錄影、禁止攜帶望遠鏡、官方手燈中控、藍色玫瑰 Dress Code、應援禮儀）、可勾選的出發檢查清單、全曲手燈顏色速查表與常見問題。
- **Adoの歌ってみたツアー2027 翻唱巡迴預習（`/tour/utattemita-2027/`）**：整理開演倒數、東京／大阪／愛知 6 場公演日程（每場可加入行事曆：`.ics` 或 Google 日曆）、不暴雷預熱分組書架（支援一鍵「練這組」載入連播），以及開演後的防暴雷摺疊各場歌單。

### 6. 跨裝置、離線使用（PWA）與三語系
- 完整適配電腦、平板與手機（直拿／橫拿皆可），手機版歌曲頁採整頁捲動與底部練習工具列，並提供淺色／深色／跟隨系統外觀。
- 支援加入主畫面（PWA）與離線快取：開啟過一次網站後，在場館無訊號環境依然可以離線瀏覽全站歌詞、應援重點與手燈顏色（YouTube 影片需連網播放）。

---

## 連動手燈（PenlightSync）

電腦版支援搭配 [PenlightSync](https://github.com/Gcree/penlight-sync)（v1.7.0 起）桌面 App，透過藍牙即時控制 Ado 官方手燈：

1. 打開網站頂欄右上角的選單（☰）或頁尾的「手燈連動程式」，下載對應系統的最新版（Windows／macOS）。
2. 開啟 PenlightSync 後，在「色彩」頁將「取色來源」選為「網站（Ado 應援指南）」，並點擊「開始連動」連上手燈。
3. 在網站歌曲頁右上角點擊「連動手燈」。
4. 連線成功後，手燈會跟著每首歌的代表色變換，並在副歌高潮自動閃爍。

> **瀏覽器說明**：建議使用 Chrome 或 Edge。若 Chrome 從線上 HTTPS 網站連線本機 WebSocket 時被阻擋，可前往 `chrome://flags/#local-network-access-check` 關閉檢查，或改以本機伺服器（`http://localhost:8000`）開啟網站。Safari 因安全限制無法從 HTTPS 網頁連線本機 WebSocket。

---

## 回報錯誤與意見回饋

若發現應援動作寫錯、手燈顏色需補充或歌詞時間不準，可以透過以下方式回報：
- 在網站頁尾點擊「意見回饋」。
- 在歌曲頁底部工具列點擊「更多」→「回報錯誤」（會自動帶入當前的歌名、時間與句子）。

---

## 開發與維護說明

以下給維護應援指南網站的人參考。

### 專案結構

平時直接修改原始檔並用本機靜態伺服器開啟即可預覽；發布時 GitHub Actions 會自動執行檢查、測試並建置靜態檔到 `dist/`（含每首歌的獨立頁、專題頁、三語系頁面與分首歌詞快取）。

```text
index.html                  ← 網站版面模板（首頁、歌曲練習頁、歌曲頁、選單與頁尾；scripts/build.mjs 依頁面剝掉用不到的區塊）
style.css                   ← 全站樣式（深淺主題、動畫、手機與平板版面）
app.js                      ← 主要互動邏輯（播放、同步歌詞、大字提醒、搜尋與燈光）
shared/render.js            ← 建置期與瀏覽器共用的渲染函式（手燈色、動作表、歌詞／速覽）
js/                         ← 獨立功能模組（setlist.js 待練清單、penlight.js 手燈連線、share-card.js 分享圖卡、micro.js 微互動、paper.js 歌曲練習頁的紙張輪播 WebGL、preview.js 底部試聽條）
apple-previews.js           ← Apple Music 30 秒試聽對照表（底部試聽條用；由 scripts/apple-previews.mjs 產生，不要手改）
songs.js                    ← 歌曲主資料（SONGS、UT、PEN、BEAT、CLIMAX、LIVES、LIVE_VIDEOS、PRACTICE 等）
song-lyrics.js              ← MV 版逐行同步歌詞、繁中翻譯與應援標記（免建置本機預覽用）
song-lyrics-live.js         ← 現場版（Live）逐行同步歌詞與應援標記（免建置本機預覽用）
guide-data.js               ← 「演唱會新手須知＆全曲手燈顏色」（/guide/）三語文案資料
tours.js                    ← 巡演預習專頁（/tour/<id>/）日程、預熱分組與各場歌單資料
venues/                     ← 3D 場館頁的場館資料（一個場館一份，格式見 venues/ariake-arena.js 開頭；出處在 research/venue/）；座位心得在 venues/notes/<id>.json（審核後才放）
shared/venue.js             ← 從場館資料算座位位置、對帳官方座位數、距離角度與迷你座位圖（建置期、檢查與瀏覽器共用）
productions/                ← 3D 場館頁的舞台製作：舞台、籠子、螢幕、地板分區、票種（一個巡演一份，全部標預測；依據在 research/production/）
shared/venue-copy.js        ← 3D 場館頁（venue/<id>/）的三語文案
shared/show.js              ← 3D 場館頁的演出時鐘：歌曲逐句應援 → 觀眾動作、手燈色、火柱（規則同沉浸模式）
js/venue-page.js            ← 3D 場館頁的頁面腳本：選座位、資訊卡、座位圖、網址記座位、載入 3D（建置時內嵌）
scripts/venue-ui.mjs        ← 3D 場館頁的介面元件（每個場館同一套全螢幕版面；說明見 docs/venue-ui.md）
karaoke-sources.js          ← 卡拉 OK 逐字時間來源與對齊邏輯
karaoke-cache.json          ← 靜態卡拉 OK 逐字時間快取（建置時拆分為 dist/karaoke/<id>.json）
i18n.js                     ← 英文、日文介面與資料翻譯字典（建置時拆分為 dist/i18n/en.js、ja.js）
manifest.webmanifest        ← PWA 設定檔（建置時另產 en/ 與 jp/ 版本）
sw.js                       ← Service Worker 離線快取（原子快取核心與依單曲雜湊復用歌詞）
assets/                     ← 網站圖示、分享預覽圖 og.jpg、3D 腳本 stage3d.js（沉浸模式）與 venue3d.js（3D 場館頁）、社群圖示
scripts/                    ← 建置、資料驗證、卡拉 OK 測試、Playwright UI／無障礙測試與 lastmod 計算腳本
tools/romaji/               ← 英文版歌詞羅馬拼音產生器（kuromoji）與讀音覆寫表 overrides.json
tools/stage3d/              ← 3D 原始碼與建置設定：venue.js（沉浸模式 → assets/stage3d.js）、venue3d.js（3D 場館頁 → assets/venue3d.js）；兩邊共用的燈光、LED、火柱、觀眾手燈著色器在 fx/
docs/                       ← 網站架構圖（architecture.md）與沉浸模式設計說明（immersive-mode.md）
CHANGELOG.md                ← 更新日誌（頁尾「更新日誌」直接讀取，建置時自動擷取最新版本號）
.github/workflows/pages.yml ← push / PR 到 main 時執行驗證並部署 dist/ 到 GitHub Pages
開啟網站.command             ← Mac 本機雙擊快速啟動靜態伺服器預覽網站
```

### 核心資料表說明

| 檔案 | 變數／欄位 | 用途 |
| --- | --- | --- |
| `songs.js` | `SONGS` | 歌單主表：歌名、MV ID、曲長、分類（原創／合作／翻唱）、應援重點；`hold: true` 或 `sug: true` 的曲目保留資料但不當作正式應援顯示 |
| `songs.js` | `PEN` | 每首歌的推薦手燈色；以 `?` 開頭表示推測顏色，畫面暫不顯示 |
| `songs.js` | `BEAT` / `CLIMAX` | BPM、第一小節起點與副歌高潮時間（燈光、拍點聲、手燈閃爍與彩帶特效用） |
| `songs.js` | `LIVE_VIDEOS` / `LIVES` | 官方現場影片（支援 `start`／`end` 區間播放）與官方現場音源資訊 |
| `songs.js` | `UT` / `PRACTICE` | Uta-Net 正版歌詞連結編號、首頁「推薦練習」與「常唱精選」分層清單 |
| `song-lyrics.js` | `SONG_LYRICS` | MV 版逐行資料 `{ time, jp, tr, acts, sing, call }`（建置時自動拆成 `dist/lyrics/<id>.json`） |
| `song-lyrics-live.js` | `SONG_LYRICS_LIVE` | 現場版逐行資料（建置時自動拆成 `dist/lyrics-live/<id>.json`） |
| `app.js` | `ACT` / `PENC` / `REPORT` | 7 種應援動作定義、手燈色碼表與 Google 回報表單對應欄位 |

### 多語言（中文／English／日本語）

- **網址結構**：中文位於根目錄 `/`，英文位於 `/en/`，日文位於 `/jp/`（`hreflang` 對應 `zh-Hant`、`en`、`ja`），全站頁面與 `sitemap.xml` 皆完整對應三語系。
- **介面翻譯**：原始檔維持繁體中文，互動文字以 `T("中文")` 包裹並於 `i18n.js` 補齊英日翻譯；執行 `npm run build` 時會列出尚未翻譯的字串。
- **英文羅馬拼音**：GitHub Actions 建置前會自動執行 `npm run romaji` 產生 `song-romaji.json`（不進版控），若個別字詞斷詞或讀音有誤可寫入 `tools/romaji/overrides.json`。

### 本機預覽、建置與測試

直接雙擊 `index.html` 開啟時，YouTube 會封鎖嵌入式播放，請透過本機伺服器開啟（Mac 可直接雙擊 `開啟網站.command`）：

```bash
python3 -m http.server 8000
```

再開啟 <http://localhost:8000/>。免建置直開時會自動載入整份 `song-lyrics.js`／`song-lyrics-live.js`。

安裝開發相依後，可執行完整的檢查、建置與測試流程：

```bash
npm install --no-package-lock
npm test        # 依序執行資料檢查（check）、卡拉 OK 測試與單元測試
npm run romaji  # 產生英文版歌詞用的 song-romaji.json
npm run build   # 使用 esbuild 壓縮並建置三語系頁面、分首歌詞與 SEO 檔案至 dist/
```

若修改了畫面或互動行為，可再執行 Playwright 畫面冒煙與 axe-core 無障礙測試（首次需安裝瀏覽器）：

```bash
npx playwright install chromium-headless-shell
npm run build && npm run test:ui
```

若修改了 3D 原始碼（`tools/stage3d/`），執行 `npm run stage3d:build` 重新打包 `assets/stage3d.js` 和 `assets/venue3d.js`（打包好的檔案要一起 commit）。3D 場館頁的冒煙測試：`npm run build && npm run test:venue`（截圖存在系統暫存資料夾的 `ado-venue-shots`）。場館資料、舞台製作或 3D 改過之後，重跑 `npm run build && node scripts/venue-og.mjs dist` 更新每區的分享預覽圖（`assets/venue-og/<場館>/`，一起 commit；可以只跑某個場館：`node scripts/venue-og.mjs dist asue-arena-osaka`）。

### 部署、SEO 與改版流程

- **自動部署**：儲存庫透過 GitHub Actions（`.github/workflows/pages.yml`）在推送至 `main` 後執行全套驗證並部署 `dist/` 至 GitHub Pages（自訂網域 `https://ado.kuti.cc/`）。
- **SEO 與 AI 友善**：建置時自動產生每首歌的獨立頁面（`/song/<id>/`）、新手須知（`/guide/`）、巡演專頁（`/tour/<id>/`）、`sitemap.xml`（依 git 歷史寫入每頁實際更新日期）、`robots.txt`、`llms.txt`、`llms-full.txt` 與結構化資料（schema.org）。尚在整理中或未發行預留曲會自動標記 `noindex, follow` 並移出網站地圖。
- **快取與版本號**：原始檔使用 `?v=dev`，建置時依檔案內容雜湊自動替換版本參數；更新 `CHANGELOG.md`（格式 `## vX.Y.Z — YYYY-MM-DD`，同日小更動併入當日版本、新功能或大改版第二碼 +1、小更動第三碼 +1）後，頁尾版本號會於建置時自動同步。

---

## 資料來源與致謝

- **原創曲應援動作整理**：[じゅん🌝ぴ 在 note 的整理](https://note.com/jun1217imokenp/n/nda2715681fcd)
- **演唱會歌單與【應援版】影片整理**：[サカキ (@sakaki_0609) 的 YouTube 播放清單](https://www.youtube.com/@sakaki_0609/playlists)（補齊〈シャルル〉、〈心という名の不可解〉、〈患者A〉、〈エルフ〉、〈MAGIC〉、〈Value〉等曲目應援與多首曲目逐句核對）
- **網站架構與歌詞格式靈感**：[Vaundy 台北場應援指南](https://vaundy.tiaui.co/)（[GitHub](https://github.com/watain666/Vaundy-Taiwan-2026)，fork 自 [SEOUL 응원가이드](https://vaundy-seoul-2026.pages.dev/)）
- **官方 MV 與現場影片**：Ado 官方 YouTube 頻道；只在 niconico 投稿的翻唱（如〈Bad Apple!!〉）用 Ado 的 niconico 官方投稿
- **正版歌詞連結**：[Uta-Net](https://www.uta-net.com/artist/29298/)
- **藍牙手燈連動工具**：[PenlightSync](https://github.com/Gcree/penlight-sync)

實際應援以現場氣氛與 Ado 的引導為準。MV、歌曲、歌詞與圖像之著作權皆屬於原權利人。
