# 「只有你亮錯色」社群版短片（16:9）

2026-12-12 做的。取代同一天的資訊圖版（`../motion-graphic/`）：那版數字很多，但沒有 hook。剪輯計畫：`~/Documents/video-editing-skill/plans/2026-12-12_ado-guide-hook-film_edit-plan.md`

| 檔案 | 內容 |
|---|---|
| `ado-guide-hook.mp4` | 成片：1920×1080、60fps、32 秒、−15 LUFS，含原創配樂＋SFX |
| `ado-guide-hook-nobgm.mp4` | 同一支片，只有 SFX、沒有配樂 |
| `thumbnail.jpg` | 縮圖（「是藍的。」那一幀） |
| `music-original-120bpm.wav` | `src/music-hook.mjs` 合成的原創配樂 |
| `src/` | 動畫（`hook.html`）、資料（`data.js`）、抽網站畫面、逐幀輸出、配樂、合成腳本 |

## 分鏡

| 時間 | 段落 | 內容 |
|---|---|---|
| 0–4 | Hook | 有明競技場 15,288 席的人海手燈，唱 的副歌全場橘黃，鏡頭推到你那支是藍的（音樂抽掉半拍再落） |
| 4–10 | 三個問題 | 副歌要喊什麼？／什麼時候拍手？（你的拍手都慢半拍）／我的位子看得到 Ado 嗎？（票根距離 ？？m） |
| 10–11.5 | 轉折 | 「所以我做了一個網站，全部標好了。」 |
| 11.5–24.5 | 三個解答 | 網站實錄畫面：うっせぇわ 的 Hey! Hey! 提示（517 句應援）→ 唱 的「螢光棒 橘、黃」和大合唱＋拍手提示（73 首手燈色）→ 輸入 地板 A2 3 20 坐過去（≈17m） |
| 24.5–28.5 | 證據 | 159 首／6,732 句中譯／3 種語言／28 支官方現場影片，每兩拍一個 |
| 28.5–32 | 收尾 | 「這一次——」你的燈翻成橘色，鏡頭拉回第一格的構圖，接回開頭可以循環 |

## 重新輸出

在 `src/` 裡：

```bash
./extract-clips.sh        # 從 ../../reel/clips 抽網站畫面到 cf/（reel 的錄影在 scratchpad，要先用 reel/src/ 重錄）
node render-hook.mjs      # → hframes/（1,920 張 JPEG，約 1 分鐘）
node music-hook.mjs       # → music-hook.wav
node assemble-hook.mjs    # → out/ado-guide-hook.mp4；加 nobgm 參數輸出無配樂版
```

`node render-hook.mjs 2.8,12,20` 只輸出指定秒數的幀，調畫面時用。資料更新後用 `../motion-graphic/src/export-data.mjs` 重新匯出 `data.js`，畫面上的數字（517、73、159、6,732、28）在 `hook.html` 裡改。
