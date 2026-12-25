# 思維子彈（Mental Bullets）

沿用 [world-words](https://peterkuo.github.io/world-words/) 極簡紙卡母版，換上冷灰無印方格筆記紙與等寬分類標籤的跨領域心智模型索引卡。收錄 **1,000 則**高密度心智模型、系統反噬悖論、認知偏誤與工程法則，完全純靜態、零上傳、可離線帶走。

- **線上網址**：<https://peterkuo.github.io/mental-bullets/>
- **目前版本**：`v002 · Beta`（MIT License · by TaiOne）
- **核心特色**：
  - 8 大領域（系統動力 `SYS`、認知偏誤 `COG`、激勵反噬 `INC`、賽局協調 `STR`、機率統計 `PRB`、認識論 `EPI`、複雜科學 `CPX`、決策模型 `DEC`），每領域各 125 則（保留 `v001` 既有 136 則與原 ID 順序，新增 864 則至 1,000 則整）。
  - 每則含概念名、領域／年代出處、1–2 句一針見血白話子彈、邊界與失效機制提示，以及策展過的精準 Google 搜尋關鍵字（含英文專有名詞與機制詞）。
  - 整副 Fisher-Yates 洗牌不重複、URL `#id` 單句分享、本機書籤收藏（附復原 Toast）、選用雙語對照與合成翻卡音效。
  - `zh-TW` / `en` 雙語模型內文，外加 18 語系系統說明、分享與安裝外殼。
  - 支援單檔 `offline.html`（`Ctrl+S` / `⌘S`）與 PWA 主畫面安裝，零外部 CDN。

## 本機指令

```powershell
# 生成圖示與離線單檔
node tools/icons.mjs
node tools/offline.mjs

# 本機預覽（http://127.0.0.1:4173）
node tools/preview.mjs

# 驗證與煙霧測試
node --test tools/verify.mjs
node tools/smoke.mjs
```

## 鍵盤快捷鍵

- `Space` / `→` / `N`：抽下一彈
- `B`：收藏／取消書籤
- `S`：分享目前條目（鎖定 `#id`）
- `?`：開啟使用說明與書籤列表（`Esc` 關閉）
- `Ctrl+S` / `⌘+S`：下載單檔離線 `mental-bullets.html`
