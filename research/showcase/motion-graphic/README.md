# 資訊視覺化 motion graphic（16:9）

2026-12-12 做的。剪輯計畫和數字出處：`~/Documents/video-editing-skill/plans/2026-12-12_ado-guide-motion-graphic_edit-plan.md`

| 檔案 | 內容 |
|---|---|
| `ado-guide-motion-graphic.mp4` | 成片：1920×1080、60fps、44 秒、−15 LUFS，含原創配樂＋SFX |
| `ado-guide-motion-graphic-nobgm.mp4` | 同一支片，只有 SFX、沒有配樂 |
| `thumbnail.jpg` | 縮圖（159 首那一幀） |
| `music-original-120bpm.wav` | 用 `src/music-mg.mjs` 合成的原創配樂 |
| `src/` | 動畫（`mg.html`）、資料（`data.js`）、逐幀輸出、配樂、合成腳本 |

## 分鏡

| 時間 | 段落 | 內容 |
|---|---|---|
| 0–5 | 曲庫 | 159 個色塊亮起：原創 58、合作 16、翻唱 85 |
| 5–10 | 年表 | 色塊飛進 2018–2026 的堆疊長條，標出 2022 年 18 首原創 |
| 10–16 | 歌詞 | 每首歌一條「歌詞條碼」：6,732 句歌詞全部有中譯，517 句應援（48 首）依動作色亮起 |
| 16–22 | 應援動作 | 大合唱 201、拍手 137、舉手揮動 119、喊聲 45、安靜聽 21、手勢 18、跳躍 2 |
| 22–27 | 手燈 | 10 支手燈依主色首數長高（73 首有出處） |
| 27–32 | BPM | 79 首歌依 BPM 排成點，每個點照自己的速度跳；最慢 76、最快 200 |
| 32–37 | 座位 | 有明競技場 15,288 席俯視圖，依到籠子的距離上色；A2 區 3 排 20 號 ≈17m、D 區 16 排 48 號 ≈56m |
| 37–41 | 持續更新 | 3 種語言、28 支官方現場影片、48 天、266 次更新 |
| 41–44 | 收尾 | Ado 應援指南／ado.kuti.cc／非官方粉絲製作 |

## 重新輸出

資料改了之後，在專案根目錄跑 `node research/showcase/motion-graphic/src/export-data.mjs` 重新匯出 `src/data.js`，畫面上寫死的數字（標題、長條數值、手燈首數）在 `mg.html` 裡一起改。然後在 `src/` 裡：

```bash
node render-mg.mjs        # → frames/（2,640 張 JPEG，約 75 秒）
node music-mg.mjs         # → music-mg.wav
node assemble-mg.mjs      # → out/ado-guide-motion-graphic.mp4；加 nobgm 參數輸出無配樂版
```

`node render-mg.mjs 1.2,8,30` 只輸出指定秒數的幀，調畫面時用。
