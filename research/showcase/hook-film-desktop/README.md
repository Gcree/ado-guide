# 「不知道要幹嘛」桌面版（16:9）

2026-12-12 做的第二版。節奏跟 `../hook-film/` 一樣，差別：

- 開場和結尾的切入點改成「不知道要幹嘛」（kuti 的朋友看不懂「是藍的」在說什麼；手燈色是其次，怕不知道自己要做什麼才是重點）。開場：うっせぇわ 間奏全場舉燈喊「Hey! Hey!」，只有你的燈垂著、頭上一個問號，「不知道要幹嘛。」；結尾：你的燈跟著舉起來，「換你一起喊。」。人海改成 うっせぇわ 的青赤，喊聲來自網站上這首歌的應援資料（間奏 Hey! Hey!，正式資料）

- 網站畫面全部改成桌面版錄影（1440×810 視窗、輸出 1920×1080），卡片放大成 16:9
- 10.5–15.5 秒加了 5 張產品畫面快切（首頁、歌曲練習、新手須知、2027 巡迴、沉浸導覽），每張 1 秒（2 拍），下面有一行說明；轉場依序是彈出、甩鏡、圓形展開、穿越縮放、上下對切，最後一張縮成解答卡，「全部標好了。」放大停 1 秒多
- 證據段的四個數字疊在對應的產品畫面上（歌曲列表、歌詞面板、中英日三個首頁對切、現場影片牆）
- 長度 38 秒（120 BPM × 19 小節）。第一版快切每張只有 0.25–0.5 秒，kuti 說觀眾來不及看，改成每張 1 秒

| 檔案 | 內容 |
|---|---|
| `ado-guide-hook-desktop.mp4` | 成片：1920×1080、60fps、38 秒、−15 LUFS |
| `ado-guide-hook-desktop-nobgm.mp4` | 只有 SFX、沒有配樂 |
| `thumbnail.jpg` | 縮圖（「不知道要幹嘛。」） |
| `music-original-120bpm.wav` | `src/music-hook4.mjs` 合成的原創配樂 |
| `src/` | 錄影（`lib.mjs`、`rec.mjs`、`rec-desk.mjs`）、抽幀（`extract.sh`）、動畫（`hook5.html`）、輸出與合成 |

## 重新輸出

錄影要開著 dist 的本機伺服器（`npm run build` 後 `http://localhost:8766/`，網址在 `lib.mjs` 的 `BASE`）。在 `src/` 裡：

```bash
node rec-desk.mjs              # → clips/ 11 段桌面版錄影（可指定 d-usseewa,d-seat… 只錄幾段）
CLIPS=clips ./extract.sh       # → df/ 卡片和快切用的幀
node render-hook5.mjs          # → h5frames/（2,280 張）
node music-hook4.mjs           # → music-hook4.wav＋clap-you.wav（「你」的拍手）
node hey.mjs                   # → hey-crowd.wav、hey-you.wav（合成的 Hey! 喊聲）
node assemble-hook5.mjs        # → out/ado-guide-hook5.mp4；加 nobgm 輸出無配樂版
```

## 聲音（第三輪調整）

- 拍手：素材庫沒有真的拍手聲，改成自己合成（三下很近的噪音爆發＋房間尾音）。第二題「什麼時候拍手？」那 2 秒，配樂是 8 個人在拍子上一起拍，其他打擊收掉；「你」的拍手是另一個單獨的乾聲（`clap-you.wav`），晚 0.17 秒，第一下配一聲很短的答錯音
- 音效對拍：每個音效用實測的起音點（轉場的「咻」用最響處）對到畫面時間，音量依實測峰值拉到目標值。對照表在 `assemble-hook5.mjs` 的 `F`
- 有音效時配樂會被壓低一點（sidechain，3:1）
- 證據段的四下重擊從拍子木換成 `HIT_打撃7`；卡片落定時加一聲答對音
- 「Hey!」喊聲：素材庫沒有人群喊聲，用 `hey.mjs` 合成（22 個人、h 氣音＋三個共振峰 e→i）。開場 1.0／1.5／2.5／3.0 秒、結尾 34.5／35.0 秒各一聲，結尾多疊一個「你」的聲音

## v6：換成 Edits 內建配樂（2026-12-12，kuti 核准的最終版）

- 配樂換成 Edits 免版稅曲「Dance With Me (Instrumental)」（Neko Fuzz，約 109 BPM），在 Edits 專案「Ado 應援指南 hook 桌面版 v6（配樂 109 BPM）」裡剪：原曲 0.85 秒起放到 13.77 秒，再接原曲 21.23 秒的段落，結尾淡出 2.5 秒
- 畫面用 `src/hook6.html` 重新渲染（`node render-hook6.mjs`），把原本 120 BPM 的動畫照配樂速度重排（時間映射表 `WARP`），三個疑問各放慢（5／6／5 拍）。「什麼時候拍手？」的拍點對準配樂的拍手（7.71／8.81／9.91 秒），「你」晚半拍
- 音效精簡成 pop＋重擊，數字往上跳時配點鈔聲（`src/sfx-lite.mjs` → `src/out/sfx-lite.wav`）。Hey!、咻聲、拍手、答對答錯都拿掉了
- 長度 44.05 秒，−15 LUFS
- 影片、配樂、音效檔都不進 repo（見 `.gitignore`）。成片在 `~/Movies/ado-guide/ado-guide-hook-desktop-v6-1080p.mp4`
- Edits 用 HD（1080p）輸出會把畫面縮成三分之一，要用 2K 輸出再自己縮成 1080p
