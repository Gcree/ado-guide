# 應援字卡 8 個動作｜純享 GIF

2026-12-15 做的。把練習應援頁大字提醒、新手須知「應援動作試看」用的 16-bit 像素風 Ado 布偶，每個動作各做一個循環 GIF，畫面只有人物。

## 成品（`out/`）

| 檔案 | 動作 | 手燈 | 格數 | 長度 |
|---|---|---|---|---|
| `ado-plush-jump.gif` | 跳躍 | 青 | 25 | 1 秒（2 拍） |
| `ado-plush-clap.gif` | 拍手 | 橙 | 25 | 1 秒 |
| `ado-plush-offbeat.gif` | 反拍拍手 | 黄 | 25 | 1 秒 |
| `ado-plush-call.gif` | 喊聲 | 紫 | 25 | 1 秒 |
| `ado-plush-wave.gif` | 舉手揮動 | 赤 | 25 | 1 秒 |
| `ado-plush-sing.gif` | 大合唱 | 彩 | 75 | 3 秒（6 拍） |
| `ado-plush-gesture.gif` | 轉手臂手勢 | 桃 | 25 | 1 秒 |
| `ado-plush-listen.gif` | 安靜聽 | 白 | 25 | 1 秒 |

- **規格**：都是 320×320，25fps（每格 4/100 秒），無限循環，頭尾無縫接回。
- **只有人物**：留下布偶、手上的手燈和腳下影子。拿掉的有：
  - 特效：聲波、音符、光環、星星
  - 拍手下面的四拍記號
  - 喊聲的對話框
- **速度**：用網站的正常速度，一拍 0.5 秒（120 BPM）。
  - 新手須知「應援動作試看」就是這個速度（`scripts/build.mjs` 的 `SPB=.5`）。
  - 練習應援頁遇到沒有拍點資料的歌，也用這個速度。
- **循環長度**：
  - 動作本身兩拍一輪，所以一般動作是 2 拍。
  - 大合唱是彩色手燈，網站上 3 秒換一輪，要 6 拍顏色才接得回去。
- **手燈色**：跟宣傳短片、社群總覽圖同一套。

## 素材從哪來（沒有另外畫）

- **布偶**：`shared/render.js` 的 `alertArt`。頁面直接載入 `/shared/render.js`。
- **動作**：`style.css` 的「字卡動畫」段落。執行時 fetch `/style.css` 切出來，找不到布偶版就報錯、不輸出。
- **手燈色**：`PENC`。
- **時間**：跟網站一樣寫 `--ph`、`--ph2`。
  - `--ph`：這拍走了多少。
  - `--ph2`：((第幾拍 % 2)＋`--ph`)／2。

網站的彩色手燈是自己跑的動畫。這裡改成由時間軸給相位，顏色和速度不變。

## 重新輸出

```bash
node research/showcase/plush-gif/render.mjs              # 全部 8 個
node research/showcase/plush-gif/render.mjs jump clap    # 只輸出指定動作
```

- 要 Playwright（repo 已有）和 ffmpeg。全部約半分鐘。
- 流程：自帶靜態伺服器 → 逐格截圖 → ffmpeg 兩段式調色盤（128 色、不抖色，像素邊緣保持乾淨）。
- 改了網站的字卡動畫後重跑一次，GIF 就會跟著更新。

預覽：用任何靜態伺服器以 repo 根目錄開 `/research/showcase/plush-gif/gif.html?act=jump`。

- `?act=` 可以換成其他動作。
- `?t=0.25` 停在某一秒。
