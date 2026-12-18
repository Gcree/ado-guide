# 作品展示縮圖

> 做好的影片、配樂、海報、Threads 圖和中間檔（算圖格、QA 截圖）都放在 `~/Movies/ado-guide-showcase/`（照這裡的子資料夾分），不放在 repo；縮圖和 GIF 也在那裡另存一份。重新輸出後再搬過去。

## 定稿

**網站縮圖：`thumbnail.jpg`**（1600×1200，4:3，Awwwards 規格），高解析度版 `thumbnail@2x.png`（3200×2400）。

螺旋排列的 MV 縮圖，四角小標各拉出一條資訊線，指到四首歌並標上真實資料（年份、BPM、有應援的句數、手燈色）：

| 角落 | 歌曲 | 資料 |
|---|---|---|
| 左上 | 私は最強 | 2022 · 96 BPM · 8 / 53 句 · 彩橙 |
| 右上 | ウタカタララバイ | 2022 · 178 BPM · 6 / 52 句 · 緑青赤 |
| 左下 | オールナイトレディオ | 2023 · 118 BPM · 13 / 30 句 · 橙黄緑 |
| 右下 | モンストロ | 2026 · 130 BPM · 15 / 79 句 · 橙赤黄水 |

數字來自 `node tools/studio/cli.mjs show <id> --json`（BPM 是 `beat[0]`，有應援的句數是 `lyrics.withActs`）。歌曲資料改了之後，要手動更新 `spiral.html` 裡 `drawLines()` 的數字。

網站的分享預覽圖（og:image，1200×630）是另一張：`assets/og.jpg`，由 `compose.html` 的 `#og` 產生。

## 重新輸出

在專案根目錄跑：

```bash
node research/showcase/capture.mjs            # 網站截圖 → shots/（要先有 dist/ 的本機預覽）
node research/showcase/render-spiral.mjs      # 螺旋版 → out/，並把海報版複製成 thumbnail.jpg
node research/showcase/render.mjs             # 裝置版縮圖、分享圖 → out/
```

## 其他版本（沒用上，留作參考）

- `out/spiral-title.jpg`：站名大字放在螺旋後面，卡片蓋到的地方變邊框字（`spiral.html?title=1`）
- `out/spiral-mobile.jpg`：直式卡片的手機版螺旋
- `out/thumb-desktop*.jpg`、`out/thumb-mobile*.jpg`：螢幕／手機裝置展示版（A、B 兩版）
- `out/v1/`：最早比較雜的版本

`yt/` 是 MV 縮圖（YouTube maxresdefault），版權屬於各 MV，只用在這張展示縮圖裡。
