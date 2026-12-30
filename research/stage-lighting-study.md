# 舞台燈光深度研究與 `tools/stage3d` 實作藍圖（給 Claude Opus 5.6 High）

> **文件目的**：本報告由 `demolab/deep-research` 三線平行研究彙整，結合真實大型 Arena／巨蛋演唱會舞台燈光架構與光學物理、Ado 歷年巡演（Mars／心臟／Mona Lisa／Hibana／よだか／Ao）籠中剪影打光語法、以及本專案 `tools/stage3d/` 逐行盤點結果，作為 **Claude Opus 5.6 (High)** 執行實作的完整依據。

---

## 一、真實演唱會舞台燈光架構與物理光學

### 1.1 標準 End-Stage 吊掛分區（Arena 10k–15k vs. Dome/Stadium 45k–70k）
專業巡演將燈光明確拆分為 6 個空間層，互不互相糊在一起：
1. **FOH / Downstage Advance Truss（前橋）**：舞台前緣外側，負責正面主光。**Ado 演唱會採「反轉剪影（Inverted Cameo）」原則，對籠內／正面臉部的直接正面光維持 0%**。
2. **Overhead Grid（LX1 前／LX2 中／LX3+ 後頂棚桁架）**：20.5"×20.5" 方管桁架（Arena 吊高 14–20m、100–300+ 顆智慧燈；Dome 吊高 15–21m、200–400+ 顆）。**後頂棚（Upstage）桁架承擔絕大多數朝觀眾射出的空氣光柱**。
3. **Side Ladders / Wing Booms / Torms（兩翼側燈塔）**：舞台左右兩側垂掛或落地燈架，打出**水平／斜向橫切舞台的側光**，建立立體縱深。
4. **Stage-Deck Floor Package（舞台面地板燈組）**：包含後段背光排燈、中層平台前緣（riser）、舞台前緣（apron），用高亮度 Beam、線性光幕（X4 Bar）與頻閃條往上切割，避免被巨型主螢幕吃掉。
5. **Followspot Towers / Booths（追蹤燈塔）**：Arena 投距 24–37m，Dome/Stadium 獨立追蹤燈塔投距 45–90+ m。
6. **Bowl Extensions & Synced Penlights**：外圍延遲塔／觀眾盲閃與全場控色手燈。

### 1.2 核心燈具光度參數基準
| 燈具類型 | 代表型號 | 光束／縮放角 | 亮度與色溫 | 視覺幾何特徵 |
| :--- | :--- | :--- | :--- | :--- |
| **極窄光束 Beam** | Claypaky Sharpy / Xtylos | **0°–3.8°**（Sharpy）／**0.5°–7°**（Xtylos RGB 雷射） | 59,760 lux @ 20m；**8,000 K**（Xtylos 純色無濾片損耗） | 幾乎不擴散的銳利平行光柱 |
| **複合光束／圖案 Hybrid** | Robe MegaPointe | Beam **1.8°–21°**／Spot **3°–42°** | 20,375 lm；**6,300 K**（燈泡 7,500 K） | 可在銳利光柱、旋轉 Gobo 與 6–32 面稜鏡扇之間切換 |
| **大功率 Profile / Wash** | Robe FORTE / Martin MAC Ultra | **5°–55°** | 46,500–63,500 lm；**5,800–6,700 K** | 硬邊圖案光錐（Profile）或寬柔和染色（Wash） |
| **頻閃／染色條 Strobe-Wash** | GLP JDC1 / impression X4 Bar 20 | JDC1 寬廣泛光；X4 Bar **7°–50°** | JDC1 **74,330 lm**（59.6k 頻閃管＋13.2k RGB 板，**~6,234 K**） | 爆閃水平光條＋平整「光幕／刀片光牆」 |
| **觀眾盲閃 Blinder** | Molefay 4/8-Lite (DWE 650W) / Chauvet STRIKE Array 4 | 40°×30°（DWE）／**61.5° 光束、100.5° 光場**（STRIKE） | **2,770–3,200 K** 滿載 → 漸暗時**熱鎢絲琥珀紅移至 1,800–2,200 K** | 寬廣暖色觀眾席洗光＋直視燈口強烈眩光 |
| **長距追蹤燈 Followspot** | Robert Juliat Lancelot / Arthur | **2°–5°**／**5.5°–15°** | ≥ 2,000 lux @ 40m；**5,600–6,000 K** | 邊緣俐落、照度均勻的圓形主光斑 |

### 1.3 煙霧散射與光學物理（為什麼真演唱會光柱這麼立體）
1. **薄霧（Haze）vs 低空乾冰（Low Fog）**：巡演級薄霧機（MDG ATMe）粒徑僅 **0.5–0.7 µm**，能均勻懸浮整館數小時；低空乾冰為 10–30+ µm，緊貼地板 <0.6m。
2. **Mie 前向散射各向異性（Henyey-Greenstein）**：薄霧粒徑落在 Mie 散射區，不對稱參數 **$g \approx 0.7\text{–}0.8$**。在 $g = 0.75$ 下，正對逆光方向（$\theta = 15^\circ$）看光束比側面看（$\theta = 90^\circ$）**亮約 51 倍**；從前橋後方往舞台看（$\theta = 180^\circ$）僅剩 **0.36 倍**。這就是為什麼舞台後方逆光柱在觀眾席看極為震撼、前橋光卻不擋視線。
3. **衰減、邊緣硬度與落地光斑**：光柱強度隨距離符合「幾何擴散反平方 × Beer-Lambert 指數霧衰減」；光束角（50% 峰值）與光場角（10% 峰值）比值決定邊緣銳利度（Beam 極銳利、Blinder 比值 ~1.6× 極柔和）；凡照到舞台面／地板的光束必形成橢圓投影光斑；當燈頭掃過觀眾視線軸時，燈口本身會爆出遠超空氣光柱的星芒眩光。

---

## 二、Ado 剪影舞台與專業演唱會燈光編排紀律

### 2.1 Ado「籠中剪影（Ado Box）」真實光學四要素
綜合 Mars (2023)、心臓 (2024)、モナ・リザの横顔 (2024)、Hibana (2025)、よだか東京巨蛋 (2025)、Ao 日產 (2026) 現場報導：
1. **正面 0% 主光（Inverted Cameo）**：不打臉光，完全靠背後強逆光。
2. **極端逆光與瞳孔收縮**：後方主螢幕＋籠後高強度背光光幕直打觀眾方向，逼使人眼瞳孔收縮、將正面環境反光壓成純黑，勾勒出極銳利髮絲／衣擺／手勢剪影。
3. **雙態穿透式 LED 網格籠**：外向透空 LED 網格（よだか為巨型 LED 圓柱）——亮起畫面或純藍光幕時形同不透明光牆（MC／轉場遮蔽），壓暗時呈現透視格柵讓逆光剪影穿透。
4. **實戰段落對比範例**：
   - *unravel (Mars)*：暗紅微霧主歌 → 句尾瞬間全紅切換 → 副歌前加速 → **副歌前一拍硬全暗（Hard Blackout）** → 嘶吼瞬間全系統爆開。
   - *唱 Show (Mars)*：微暗藍頂光開場 → 拍手同步 LED 閃爍 → 「WARNING!」全場瞬間純紫 → 副歌切暖金鏡球爆發。
   - *Value (Hibana)*：抒情中板時頂棚光束如水底魚群般從地板緩慢掃向看台。
   - *逆光 Backlight (Hibana)* 與 *踊／うっせぇわ (よだか)*：開歌前全黑只留紅手燈＋火花；巨蛋天頂全覆蓋交叉雷射與火柱嚴格保留到高潮才全開。

### 2.2 專業燈光師（LD）的核心防「菜鳥感」紀律
1. **留白與黑暗紀律（Never All-On 100%）**：黑暗才是畫布。主歌與抒情段只開 **1–2 組燈群（25–45% 總能量）**，留下空間留白與未點亮燈組，把地板光束、側燈、盲閃、頻閃、雷射留到副歌與高潮逐步釋放。
2. **色彩紀律（雙色原則＋冷暖對比）**：每段堅持「**1 主色＋純白光束**」或「**1 主色＋1 互補點綴色**」，避免五顏六色在霧裡相加變成髒灰白。用 **暖鎢絲盲閃（2,770–3,200K → 1,800K 琥珀餘暉）** 對比 **冷飽和藍／青／紫紅舞台光束**，瞬間拉出前景與背景層次。
3. **建築感幾何陣型（Fanning Presets）**：
   - *Parallel Vertical Curtains*（平行垂直光幕）：主歌／框架感。
   - *Converging Apex Pyramid*（向籠頂匯聚金字塔）：前副歌張力堆疊、聚焦 Ado。
   - *Symmetric X-Cross*（對稱 X 交叉網格）：中段節奏／間奏。
   - *Wide Fan-Out / Wings*（向外張開雙翼掃向看台）：副歌大合唱釋放。
   - *Odd/Even Chase*（單雙號交替追逐）＋*Shutter Snap*（重拍瞬閃）＋*Ballyhoo*（高潮 8 字交錯大掃射）。

---

## 三、`ado-guide` 現有 `tools/stage3d/` 逐行盤點與 9 大差距

執行環境已確認：`three@0.187.0`（`tools/stage3d/package.json:9`）、`ACESFilmicToneMapping` (`1.12`)、`SRGBColorSpace`（`tools/stage3d/venue3d.js:99–101`）、三階效能守門員 `perfTier = 0 | 1 | 2`（`venue3d.js:1437–1466`）。

| # | 問題與精確位置 | 現況缺陷 |
| :--- | :--- | :--- |
| **1** | **隱藏 Bug：`uT` vs `uTime`**<br>`tools/stage3d/venue3d.js:465, 491` | 圓柱籠子 `baseMat` 與 `ledMesh` 宣告 `uniform float uT`，但 `fx/common.js:12` 提供的是 `uTime`，導致東京巨蛋／大巨蛋圓形籠子的動態 LED 流動永遠卡死在 `0`！ |
| **2** | **缺乏燈光狀態機（全開正弦波）**<br>`tools/stage3d/fx/beams.js:168–220`<br>`tools/stage3d/venue3d.js:856–859` | 4 組光束每幀同時全亮、各自跑固定正弦波；完全沒讀取 `s.cue`、`s.climax`、`ballad`、`bar`/`down` 或 `ADO_DIRECTOR` 的分鏡段落 `seg.type`。主歌、抒情、副歌、高潮毫無動態層次對比。 |
| **3** | **體積光錐著色器缺陷**<br>`tools/stage3d/fx/beams.js:57–88`<br>`tools/stage3d/venue3d.js:545–567` | (a) `DoubleSide` 雙倍 overdraw 與接縫疊亮；(b) `pow(abs(dot(vN, vV)), 1.8)` 直視光束軸向時會塌陷成空心環；(c) 沒有 Mie 前向散射視角增亮；(d) 光錐完全光滑、缺乏薄霧流動與 Gobo 條紋；(e) 在 `floorY` 硬截斷。 |
| **4** | **燈頭炫光（`lensMesh`）方向錯誤**<br>`tools/stage3d/fx/beams.js:136–144, 214` | 四邊形固定朝世界 `+Z`（未面向相機 billboard），亮度看 `dir.z` 而非 `dot(beamDir, toCam)`。從側面看台或俯瞰視角看會壓成細紙片，且光束掃過自己座位時不會爆出眩光。 |
| **5** | **沒有地板／舞台投影光斑**<br>`tools/stage3d/venue3d.js:480–498`<br>`tools/stage3d/fx/beams.js:177` | 舞台前只有一塊靜態擴散片 `spill`，下打光束停在半空沒有在舞台面與地板投射橢圓光斑與 Gobo 紋理，視覺上像浮貼在空中的塑膠圓錐。 |
| **6** | **觀眾盲閃（Blinders）冷色且無節制**<br>`tools/stage3d/fx/immersion.js:118–144, 221–248` | 染成冷青色且每一拍都在閃，沒有方向性衰減，也缺乏真實 Molefay **3200K → 1800K 熱鎢絲琥珀紅移餘暉**與大合唱／高潮門控。 |
| **7** | **單一平面桁架、缺乏空間層次**<br>`tools/stage3d/venue3d.js:638–715` | 只有一條高空桁架；缺少 Ado 招牌的**籠後垂直背光光幕（`back`）**與舞台兩側橫切空間的**側燈塔（`boom`）**。 |
| **8** | **疊加發白過曝與色彩空間不一致**<br>`venue3d.js:99–101` 與各 `ShaderMaterial` | 自訂 `AdditiveBlending` 著色器未做 sRGB 輸出轉換與柔和亮部壓縮（highlight rolloff），多支光錐疊加直接硬切白塊，失去深藍／品紅飽和度。 |
| **9** | **演出訊號與效能階級未串通**<br>`shared/show.js:111–130`、`fx/venue-fx.js:307` | `show.js` 內部已有 `ballad`、`bar`、`down` 卻沒放進 `step()` 回傳；`venue-fx.js` 雷射只要開演就全程開著；`perfTier` 只管 `immersion.js` 沒管 `beams.js`。 |

---

## 四、給 Claude Opus 5.6 (High) 的實作規格與驗收標準

### 4.1 核心約束（務必遵守）
- **效能與 Draw Call 紀律**：整套升級淨增加 **≤ 2 個 draw calls**（絕不開 shadow maps、絕不加深度 render target、不破壞 `holeMat` 的 YouTube 挖洞透明通道）。切換光錐 `DoubleSide → FrontSide` 後整體 fill-rate 應優於原本。
- **支援 `perfTier`（0 / 1 / 2）與 `reduce`（減少動態效果）**：手機與低效能裝置自動降階（關閉 2D 霧噪點與地面光斑或減量），`reduce: true` 時停用高頻頻閃與劇烈掃動。
- **所有 9 座場館相容**：修改需同時適用於 Arena（有明、大阪、林口、名古屋）、Dome（東京巨蛋、京瓷巨蛋、臺北大巨蛋）與露天 Stadium（日產、高雄世運）。
- **嚴格不碰紅線**：依 `AGENTS.md`，**不要 push 到 `main`、不要安裝外部套件**；本機開發、建置、測試與截圖驗證即可。

### 4.2 分階段實作清單（優先順序 P0 → P2）

#### P0-1：修掉圓柱籠子 `uT → uTime` Bug
- `tools/stage3d/venue3d.js`（L465 `baseMat`、L491 `meshMat`）：將 `uT` 改為 `uTime`，讓東京巨蛋／大巨蛋圓柱籠 LED 底座與透視網格恢復正常流動。

#### P0-2：擴充 `shared/show.js` 並建立純模組 `shared/lighting.js`（含單元測試）
- **`shared/show.js`**：在 `target()` 與 `step()` 回傳中向後相容地補上 `ballad: sh.ballad`、`bar: b ? b.bar : 0`、`down: !!(b && b.down)`、`beatF: b ? b.f : 0`。
- **`shared/lighting.js`**（UMD 寫法比照 `shared/director.js`，同步新增 `shared/lighting.test.mjs` 並加入 `package.json` 的 `test:unit`）：
  - 輸入：演出狀態 `s`（`ADO_SHOW`）、分鏡段落 `seg`（從 `ledwall.js` 暴露目前 `ADO_DIRECTOR` 段落 `{ type, tr }`，無歌時用 `"idle"`；開演前用 `"standby"`）、`fk`（火柱值）、`dt`。
  - 輸出平滑阻尼後的燈光狀態物件，包含：
    - 各燈組目標亮度（0–1）：`truss`、`mh`、`up`、`back`（籠後背光幕）、`boom`（側燈塔）、`follow`、`cageCone`
    - 幾何陣型 `preset`：`standby` / `curtain`（平行垂直幕） / `apex`（籠頂匯聚） / `xcross`（對稱 X 交叉） / `fanout`（副歌大展翼） / `wave`（2 小節緩浪） / `chase`（單雙號節奏追逐） / `ballyhoo`（高潮大掃射）
    - 光學參數：`beamSpread`（窄束 0.55 ～ 寬洗 1.35）、`goboDepth`（0–1）、`goboSpin`、`colorMode`（`"primary"` / `"dual"` / `"splitLR"` / `"whiteAccent"`）
    - **熱鎢絲盲閃通道**：`blinderThermal`（CPU 模擬非對稱慣性：上升 τ ≈ 0.06s、下降 τ ≈ 0.55s，只在 `sing` 維持 0.45–0.65、`climax`/`fire`/`flash` 衝 1.0、`outro` 漸弱，其餘段落保持 0）
    - **冷白頻閃通道**：`strobe`（只在 `chart` 重拍/`jump` 或 `climax` 半拍短促點放；`reduce` 時強制 0）
    - **雷射門控**：`laserGain`（`calm`/`ballad`/`lyric`/`outro` 為 0；`intro` 0.25；`chart` 0.55；`gap` 0.75；`climax` 1.0）
    - **黑場轉場（Blackout Break）**：當 `seg.tr === "flash"` 前夕或瞬間切換，提供極短的收斂反差感。
  - **設計紀律檢查（單元測試可斷言）**：
    - `calm` / `ballad` 時 `blinderThermal === 0`、`strobe === 0`、`laserGain === 0`，且多數高能量燈組（`mh`/`boom`）關閉或極低（≤ 0.1）。
    - `lyric`（主歌）總平均開啟度明顯低於 `sing` 與 `climax`（保留動態 headroom）。
    - `sing` 時 `blinderThermal` 平滑升至暖色觀眾照明區間；`climax`/`fire` 時觸發全燈組＋峰值盲閃並帶慢速餘暉衰減。

#### P0-3：升級 `tools/stage3d/fx/beams.js`（體積光錐＋定向星芒炫光＋新空間燈組＋地面光斑）
1. **納入新空間燈組（0 額外 draw call）**：在既有單一 `InstancedMesh` 內新增：
   - `back`（籠後背光光幕 / ACL Bar，桌面 8 支／手機 4 支）：架於籠子後方 `zStage(st.setback + 1.2)`、`y = st.h + 0.2`，極窄高對比光柱（`r0: 0.04, r1: 0.42`）斜上穿過籠背，強化 Ado 剪影。
   - `boom`（左右側燈塔，桌面 6 支／手機 4 支）：架於舞台兩翼 `x = ±(st.w / 2 + 1.2)`、分層高度 `st.h + 2.5 / 5.5 / 8.5`，橫切舞台（`r0: 0.06, r1: 0.9`）。
2. **升級 `beamMat` 體積光錐著色器**：
   - 改為 **`FrontSide`**（立即減半 fragment overdraw）。
   - 加入 **Henyey-Greenstein Mie 前向散射**（`g = 0.58`，`cosTheta = dot(vAxis, -vV)`，歸一化在 `0.65 ~ 2.3` 避免過曝）。
   - 加入 **軸向防空心環修正**：`axialFade = 1.0 - smoothstep(0.82, 0.985, abs(dot(vAxis, vV)))`，直視光柱時平滑交棒給燈頭炫光。
   - 加入 **距離反平方衰減 × 解析地面柔切**：`1.0 / (1.0 + vT * vT * 2.6) * smoothstep(1.0, 0.78, vT) * smoothstep(vFloorY - 0.15, vFloorY + 1.6, vWorldY)`。
   - 加入 **Tier 分級細節**（透過 uniform `uTier` 切換）：
     - `tier >= 1`：圓柱方位角 **Gobo 多道光束條紋**（每支透過 `aGobo` 控制頻率、深度、旋轉速度）。
     - `tier >= 2`：2 層 2D 緩慢飄動 **薄霧紋理擾動（haze wisps）**。
   - 加入 **色彩保留與柔和亮部壓縮**：控制單束能量上限，外緣保持高飽和原色、核心微提亮，加上 `col / (1.0 + 0.35 * maxC)` 與 `#include <colorspace_fragment>` 防止多束疊加硬切死白。
   - 同步升級 `venue3d.js` 的籠頂光錐 `coneMat`（採用相同 FrontSide＋柔和衰減＋色彩保護，不再是生硬雙面圓錐）。
3. **升級 `lensMesh` 為真正的「相機公告板＋定向燈口星芒眩光」（0 額外 draw call）**：
   - 頂點著色器將 quad 面向鏡頭（billboard），並傳入各光束方向 `aDir`。
   - 片元著色器依 `align = max(0.0, dot(normalize(vDir), normalize(vToCam)))` 計算：基礎燈口光點 + `pow(align, 10.0)` 驅動的 **6 角衍射星芒＋水平變形光條**（`tier 0` 簡化為光點＋光暈）。光束掃過觀眾鏡頭時真正刺眼閃爍！
4. **新增解析地面／舞台投影光斑（+1 draw call）**：
   - 單一 `InstancedMesh`（平放 `PlaneGeometry(2, 2)`），在 `beams.js` 既有的 CPU 迴圈中，對 `dir.y < -0.08` 的下打光束計算射線與舞台面（`st.h + 0.03` 若落點在舞台範圍內）或地板（`0.03`）交點，依入射角拉長橢圓主軸（`rMajor = rMinor / max(0.22, -dir.y)`），並同步套用對應光束的 Gobo 遮罩與入射餘弦衰減。`perfTier === 0` 時隱藏；`tier 1` 畫最多 8 個無 Gobo；`tier 2` 最多 16 個含 Gobo。

#### P1-1：升級 `tools/stage3d/fx/immersion.js`（熱鎢絲盲閃＋獨立頻閃條＋籠後立體薄霧）
- **熱鎢絲盲閃（Tungsten Amber-Shift）**：改用 `shared/lighting.js` 的 `blinderThermal` 驅動黑體色溫漸層（`0.0 → 1800K 深琥珀紅 #ff4708`、`0.5 → 2400K 暖金 #ffad47`、`1.0 → 3200K 鎢絲暖白 #ffebc7`），加上面向觀眾的方向性衰減 `pow(max(0.0, dot(vec3(0.0, -0.25, 0.97), toCam)), 1.5)`，徹底告別每一拍都在閃的冷青色。
- **冷白／主色頻閃燈條**：複用同一個 `blinders` `InstancedBufferGeometry`（新增 `aMode` 屬性：`0` = 暖鎢絲盲閃、`1` = 桁架與側燈塔冷白／主色頻閃點），由 `lighting.strobe` 驅動短促重拍爆閃（0 額外 draw call）。
- **籠後垂直背光薄霧層（可選，+0~1 draw call，tier >= 1）**：在籠子後方 `zStage(st.setback + 1.5)` 加一張低耗垂直薄霧片，承接 `back` 背光光幕與主螢幕溢光，把 Ado 剪影從背景螢幕立體推離。

#### P1-2：串接 `venue3d.js`、`ledwall.js` 與 `venue-fx.js`
- `ledwall.js` 暴露目前分鏡段落（例如 `currentSeg()` 回傳 `{ type, tr }`）。
- `venue3d.js` 在 `updateShow()` 中驅動 `lighting.step(...)`，把結果餵給 `BEAMS.update(...)`、`immersion.update(...)`、`venueFx.update(...)`（雷射強度乘上 `laserGain`）、以及 `stageLight` / `cageLight` / `bounceLight` / `coneMat` / `adoGlow`（暖盲閃開啟時，`bounceLight` 混入暖鎢絲光色照亮看台前緣，形成真實冷暖對比！）。
- `venue3d.js` 的效能升降階迴圈（L1437–1466）同步呼叫 `BEAMS.setTier(perfTier)`。
- 評估 `AgXToneMapping` vs `ACESFilmicToneMapping`（`venue3d.js:100`）：若實測在「開燈待機」與「開演高飽和藍／紅光束」下 `AgXToneMapping` 顯著更不偏白且不破壞場館建築材質色準，則採用並註明原因；否則保留 `ACESFilmicToneMapping` 搭配 shader 內色彩保護。

### 4.3 建置與驗證步驟（實作完畢必跑）
1. 打包 3D bundle：`npm run stage3d:build`
2. 單元測試（含新增的 `shared/lighting.test.mjs`）：`npm run test:unit && npm run test:stage3d && npm run check:stage3d`
3. 建置靜態網站並驗證 3D 場館頁：`npm run build && npm run test:venue`
4. 使用 Orca 內建瀏覽器（或 Playwright）實際截圖檢查至少 2 個場館（例如 **有明體育館**＋**臺北大巨蛋**），對比「待機場燈 / 抒情 calm / 主歌 lyric / 大合唱 sing（暖盲閃）/ 副歌高潮 climax（全開＋雷射＋火柱）」與不同座位視角（正面地板、側面看台、高層看台），確認無白塊過曝、無空心環、圓柱籠 LED 正常流動、影格流暢。
