# 網站 showreel（IG Reels）

2026-12-12 做的。剪輯計畫：`~/Documents/video-editing-skill/plans/2026-12-12_ado-guide-showreel_edit-plan.md`

| 檔案 | 內容 |
|---|---|
| `ado-guide-showreel.mp4` | 成片：1080×1920、60fps、24.4 秒、−15 LUFS，含原創配樂＋SFX |
| `ado-guide-showreel-nobgm.mp4` | 同一支片，只有 SFX、沒有配樂（想在 IG 裡套熱門音樂時用） |
| `cover.jpg` | Reels 封面（1.6 秒，「Ado 演唱會模擬器」字卡） |
| `music-original-128bpm.wav` | 用 `src/music.mjs` 合成的原創配樂，沒有授權問題 |
| `src/` | 錄影、疊字、配樂、合成的腳本 |

## 配片文案草稿（照 voice card：statement 開頭、一句一行、不放 CTA、網址放留言）

```
做了一個 Ado 演唱會模擬器
（其實是應援指南的新功能

輸入座號
就能從你的位置看出去
連離 Ado 的籠子幾公尺都幫你算好

159 首哪裡拍手、哪裡喊、哪裡大合唱
手燈顏色也一頁查完

1/10 有明場的大家
巡迴前先練起來 \Ado/

#Ado #Ado應援指南
```

第一則留言放 `ado.kuti.cc`。

## 重新輸出

先 `npm run build`，用 `.claude/launch.json` 的 dist 伺服器開 `dist/`（腳本預設 `http://localhost:8767/`，在 `src/lib.mjs` 改），然後在 `src/` 裡跑：

```bash
node shot-venue2.mjs   # → clips/venue-modes.mp4（Ado 視角、俯瞰、回座位）
node shot-fix.mjs seat # → clips/seat2.mp4（打座號、飛到座位）
node shot-venue.mjs venue-sbz "venue/ariake-arena/?seat=A2-3-20&song=senbonzakura&src=mv&from=song&t=50" 7000 14000
node shot-song.mjs     # → clips/song-show.mp4
node shot-seat.mjs     # → clips/usseewa.mp4（也會錄一份舊版 seat）
node shot-pages.mjs    # → clips/home.mp4、songs.mp4、guide.mp4
node music.mjs         # → music.wav
node render-overlay.mjs  # → ov/（字幕、標題、字卡，每幀一張 PNG）
node assemble.mjs        # → out/showreel.mp4；加 nobgm 參數輸出無配樂版
```

錄影用假的 YouTube 播放器（不錄 MV 畫面和聲音），擋掉 Google Analytics；3D 要用 Metal GPU 跑 headless Chromium 才有 60fps。剪點與每段素材區間在 `edl.json`，字幕和字卡在 `overlay.html`，SFX 的時間點和音量在 `assemble.mjs`。
