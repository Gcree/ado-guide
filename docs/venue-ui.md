# 3D 場館頁的介面元件

每個 3D 場館頁（`venue/<id>/`）都用同一套全螢幕版面：場館畫面佔滿整頁，按鈕、卡片、面板浮在上面。
新增場館只要加場館資料（`venues/<id>.js`）和巡演場次，版面自動套用；要改介面就改元件，三種語言、每個場館一起換。

## 檔案分工

| 檔案 | 負責 |
| --- | --- |
| `scripts/venue-ui.mjs` | HTML 元件（建置時產生）。一個函式一塊介面，只管長相，資料從 `ctx` 傳進來 |
| `scripts/build.mjs` | 準備資料（座位圖 SVG、歌單、場次、頁面設定），呼叫 `venueUi.venuePage(ctx)`，套進頁面模板 |
| `style.css`「3D 場館：全螢幕版面」 | 元件樣式（`.vf-*`）。尺寸、顏色都是 `.venue-full` 上的 `--vf-*` 變數，各尺寸斷點在那段最後面 |
| `style.css`「3D 場館頁的內容樣式」 | 座位圖、資訊表、側面視線、心得、比較表（場館列表頁也用一部分） |
| `js/venue-page.js` | 行為：照元素 id 找元素（選座位、面板分頁、收合、選歌、播放、字幕…） |
| `shared/venue-copy.js` | 三語文案；介面上的字在 `ui` 底下 |

## 元件（`scripts/venue-ui.mjs`）

```
venuePage(ctx)            整頁 <main>
├─ stage                  3D 畫面、載入中、開不了 3D 的提示
├─ topLeft                左上
│  ├─ seatCard            場館名（有短名 venue.short 用短名）＋預測標籤＋收合鈕、迷你座位圖、目前座位
│  ├─ seatPicker          輸入座號、選區的彈出框
│  └─ venueSwitch         切換場館（兩個以上場館才有）
├─ topRight               右上
│  ├─ 選單鈕、收合鈕
│  ├─ adjust              調整：站／坐、身高、拍點聲
│  └─ viewModes           座位視角／俯瞰／Ado 視角
├─ bottom                 底下
│  ├─ caption             應援字幕（手機一排在操控列上方；桌面大字置中、沒有外框）
│  ├─ actionBar           迷你播放、現在的歌、開演、面板收合
│  └─ sheet               面板：分頁＋精簡／詳細
│     ├─ seatTab          距離、角度…、排／號／倍數加減、側面視線、心得、分享
│     ├─ songTab          搜尋選歌、現場／MV、播放、進度、跳副歌
│     └─ compareTab       跟另一個座位比較
└─ menu                   右側選單：場次、巡演、列表、網站各頁、語言
```

基本零件：`round`（圓形圖示鈕）、`pill`（膠囊鈕）、`collapse`（區塊收合鈕，`data-on`／`data-off` 兩種狀態的名字）、`stepBox`（加減框）、`ICO`（圖示）。

## 常見的調整

- **整體放大縮小、改顏色**：改 `style.css` 裡 `.venue-full` 的 `--vf-*` 變數；某個尺寸才要改就改後面的斷點。
- **改某一塊的內容或順序**：改 `scripts/venue-ui.mjs` 對應的函式。元素 id 不要改，`js/venue-page.js` 和 `scripts/test-venue.mjs` 照 id 找；真的要改就三個一起改。
- **加一個按鈕**：用 `pill`／`round`，文字加進 `shared/venue-copy.js` 的 `ui`（三種語言都要有），行為寫在 `js/venue-page.js` 的「版面控制」那段。
- **新增場館要寫國家、地區**：場館資料加 `country`、`region` 代碼（例如 `country: "JP", region: "kanto"`），名稱和排列順序在 `shared/venue-copy.js` 的 `countries`；新的國家或地區要在三種語言都加上，不然建置會失敗。場館列表（`venue/`）照這個分組，卡片縮圖是 `scripts/build.mjs` 的 `venueMapSvg` 畫的平面圖（跟場館頁的迷你座位圖同一張）。
- **場館名太長**：在場館資料加 `short: { zh, en, ja }`，左上座位卡會用短名（完整名稱放在 title）。
- 改完跑 `npm run build`，再跑 `npm run test:venue`（有 3D 和 `VENUE_NO_GL=1` 兩種）。
