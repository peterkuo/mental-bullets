# 專案交接（mental-bullets）

## 目標與使用情境

獨立純靜態 Web App「思維子彈」（`mental-bullets` / Mental Bullets），沿用 `world-words` 極簡紙卡母版，換裝冷灰無印方格筆記紙與等寬分類標籤。`v003 · Beta` 收錄 **1,000 則**跨領域心智模型、系統反噬悖論、認知偏誤與工程／設計法則（8 大領域各 125 則），供隨時抽卡閱讀、上一張回溯、點擊領域標籤切換專攻領域、獨立書籤視窗管理、Google 精準深挖與「標題＋金句＋`#id` 連結」分享。

## 使用者已確認的偏好、專案例外及原因

- 使用者已明確授權：「一鍵短句／訊息子彈，都只有一百多句太少了。至少一千句吧」「8 案全部直接開工」，全程自主完成擴充、驗收、提交、推送與公開目錄投遞收尾。
- 嚴守 `TASTE.md`：零心靈雞湯、零說教、零滿屏 emoji、零外部 CDN、零上傳隱私、手機單手拇指友善（主按鈕 ≥ 48px）。
- 分享按鈕屬 R053 參數探索型，保留在主頁底部列。
- 行動端窄螢幕維持等寬分類標籤（`[SYS]` 等）可見，且 4 位數等寬編號（`0001 / 1000`）以 `tabular-nums` + `flex-shrink: 0` + `white-space: nowrap` 固定不換行、零抖動。

## 檔案分工、資料保存、版本與快取機制

- `index.html` / `style.css` / `app.js`：主畫面與互動狀態機（`localStorage` 鍵 `mental-bullets:state:v1`，新增 `filterTag` 與 `filterCursor` 並向下相容既有 136/1,000 筆資料；維護 200 筆瀏覽歷史棧供「上一張」回溯；書籤與 `#id` 跳轉不覆寫 `state.cursor`；獨立 `#bookmarkDialog` 與 `#tagDialog`；`#toast` 採 `popover="manual"` top-layer 防被 dialog 遮蔽；`.card-body` 移除寫死 `dir="ltr"` 以正確支援 `ar` RTL）。
- `bullets.js`：1,000 則中英雙語心智模型資料集與精準 Google 搜尋關鍵字（保留 `v001` 原前 136 則與 ID 順序不變，往後追加 864 則，8 領域各 125 則；1,178 KB）。
- `locales.js`：18 語系系統介面、說明、分享、安裝、上一張、領域篩選與獨立書籤翻譯（18 語系 100% 完整）。
- `sw.js` / `site.js` / `download.js` / `versions.js` / `version.js`：目前版本 `v003`（`Beta`）；瀏覽器自動查版、已安裝手動更新、GoatCounter 固定路徑統計（`/mental-bullets/`，排除參數與 `#id`）、離線下載與歷史版本（`versions.js` 動態讀取 `RELEASE`）。
- `tools/`：`icons.mjs`、`offline.mjs`、`preview.mjs`、`prepare-preview.mjs`、`history.mjs`、`publish.mjs`、`directory-names.mjs`、`directory-names.json`、`verify.mjs`、`smoke.mjs`。

## 單檔離線版產生與驗收、授權和素材來源

- 已執行 `node tools/offline.mjs` 重新打包 `offline.html`（1,313.3 KB，內嵌 CSS、完整 1,000 則語料核心 JS 與 MIT 授權）。
- 素材與授權紀錄見 `docs/RIGHTS.md`。

## 本次更新的通用偏好與範本同步狀態

- 2026-12-26：`v002 · Beta` → `v003 · Beta`（依 `docs/REVIEW.md` Wave4B-CardDeck Top 3 與關鍵 Bug 修繕）：
  1. **上一張回溯與進度隔離**：新增 200 筆閱讀歷史棧、`#prevBtn` 回退鈕、`←`/`P` 快捷鍵與手機卡片左右滑動手勢；從書籤或 `#id` 深連結跳轉檢視時不再覆寫 `state.cursor` / `state.filterCursor`。
  2. **桌機分享帶出金句標題**：`shareCurrentCard()` 剪貼簿複製格式升級為 `【標題】金句\n#id網址`（中文）與 `[Title] Bullet\n#id URL`（英文），18 語系 Toast 同步更新。
  3. **領域輕篩選與獨立書籤視窗**：點擊 `#cardTag` 開啟 `#tagDialog` 切換「全部 (1,000) / 單領域 (125)」（單領域採子集合原地重洗、不破壞主牌堆）；頂部新增 `#bookmarksOpen`（含數量徽章）開啟獨立 `#bookmarkDialog`，`?` 回歸純粹設定與說明。
  4. **RTL 與 Top-Layer 修正**：移除 `.card-body` 硬寫 `dir="ltr"` 使阿拉伯文 `ar` 正確呈現 RTL；`#toast` 加上 `popover="manual"` 消除 R098 lint 警告並避免被 `<dialog>` 遮蔽。
- 2026-12-25：`v001 · Beta` → `v002 · Beta`。語料自 136 則擴充至 1,000 則（8 × 125），強化 `tools/verify.mjs` 為 ≥ 1,000 則且同時檢查 `id`、`title.en`、`title.zh`、`bullet.zh`、`bullet.en` 零重複。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態

- 狀態：將於本筆 `v002 · Beta` 推送後，透過 `node C:\projects\webApp\webapp-kit\tools\publish-app.mjs mental-bullets --publish --auto-queue` 送入公開目錄投遞箱同步。

## 本機預覽、測試、建置及發布指令

```powershell
node tools/icons.mjs
node tools/offline.mjs
node tools/preview.mjs
node --test tools/verify.mjs
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs mental-bullets
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs mental-bullets
```

## GitHub 儲存庫、分支、Pages 來源、正式網址

- 儲存庫：<https://github.com/peterkuo/mental-bullets>（公開儲存庫，`main` 分支）
- Pages 來源：`build_type: legacy`，`main` / `/`（`https_enforced: true`）
- 正式網址：<https://peterkuo.github.io/mental-bullets/>
- 歷史版本：發布 `v002` 時由 `tools/publish.mjs` 封存 `v001` 至 `history/v001.html` 並寫入 `history/index.json`。

## 如何查核線上版本與本機待發布內容

- 外部網路開啟 <https://peterkuo.github.io/mental-bullets/version.js> 確認為 `const RELEASE = 'v003';`，並確認首頁顯示 `v003 · Beta` 與 `xxxx / 1000`；或執行 `node tools/smoke.mjs --url "https://peterkuo.github.io/mental-bullets/"`。

## 統計、搜尋驗證及索引狀態

- 僅正式站 `https://peterkuo.github.io/mental-bullets/` 上報 GoatCounter 固定路徑瀏覽量；未包含 `google-site-verification` 或 `sitemap.xml`。

## 已測項目與結果、實機待測項目

- **v003 驗收結果（2026-12-26）**：
  - `node --test tools/verify.mjs`：**15/15 PASS**（含 1,000 則 5 欄查重、18 語系完整度、`offline.html` 打包與授權、SW 快取清單、零孤兒互動控件）。
  - `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs mental-bullets`：**PASS**（0 error, 0 warn）。
  - `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs mental-bullets`：**PASS**（5/5 gates）。
  - 無頭瀏覽器 CDP E2E 專項實測：**PASS**（驗證 `v003 · Beta`、`#prevBtn` 與 `ArrowLeft` 回溯、書籤跳轉不覆寫 `state.cursor`、獨立 `#bookmarkDialog` 與數量徽章、桌機剪貼簿 `【標題】金句\n#id網址`、點擊 `#cardTag` 切換單領域 125 則並保留主進度、`ar` RTL 方向修正、`de` 手機零溢位、`file://` `offline.html` 翻卡與回溯）。
- 實機待測：iOS Safari / Android Chrome 主畫面 PWA 安裝、卡片滑動與翻卡音效實機觸感。

## 已知限制與下一步

- iOS Safari / Android Chrome 實機 PWA 安裝與觸感待人工抽測。
- Beta 轉正式版前須依 `PERSONA-QA.md` 完成 5 角色黑盒假人驗貨。
