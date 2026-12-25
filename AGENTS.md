# mental-bullets 專案規則與例外

本專案為獨立純靜態 Web App，遵循同層 `webapp-kit` 規範與 `TASTE.md`。

## 定位與母版關係

- 顯示名稱：`思維子彈`（`en`: `Mental Bullets`），資料夾、儲存庫與 Pages 路徑皆為 `mental-bullets`。
- 母版對齊：沿用 `world-words` 極簡紙卡架構、整副洗牌不重複、`#id` 單句分享、本機書籤（含復原）、`?` 說明頁與 18 語系系統外殼；獨立換裝冷灰無印方格筆記紙（`#eaedf0` / `#f7f8fa`）、藍圖鐵灰主色（`#2c4257`）、磚紅書籤印記（`#9e4733`）、等寬分類標籤（`[SYS]` 等）與 Web Audio 合成翻卡點擊音效。
- 分享按鈕歸類（R053）：本產品屬帶 `#id` 參數之內容探索工具，主頁底部保留「分享這一則」按鈕。
- 語料原則：`bullets.js` 嚴禁心靈雞湯與說教語氣；每則含概念名、領域／年代／來源、1–2 句白話子彈、邊界／機制註記與含英文專有名詞之精準 Google 搜尋關鍵字。

## 常用指令

- `node tools/icons.mjs`：純程式產生 180 / 192 / 512 px 圖示。
- `node tools/offline.mjs`：打包獨立單檔 `offline.html`。
- `node tools/preview.mjs`：啟動本機預覽伺服器。
- `node --test tools/verify.mjs`：靜態與離線／18 語系／資料集完整性測試。
- `node tools/smoke.mjs`：無頭瀏覽器桌面＋手機＋離線單檔煙霧測試。
- `node tools/publish.mjs`：核對 `origin/main` 後推送（建議透過 `webapp-kit/tools/publish-app.mjs mental-bullets --publish --auto-queue`）。
