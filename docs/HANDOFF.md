# 專案交接（mental-bullets）

## 目標與使用情境

獨立純靜態 Web App「思維子彈」（`mental-bullets` / Mental Bullets），沿用 `world-words` 極簡紙卡母版，換裝冷灰無印方格筆記紙與等寬分類標籤。`v002 · Beta` 收錄 **1,000 則**跨領域心智模型、系統反噬悖論、認知偏誤與工程／設計法則（8 大領域各 125 則），供隨時抽卡閱讀、Google 精準深挖、`#id` 單句分享與本機書籤保存。

## 使用者已確認的偏好、專案例外及原因

- 使用者已明確授權：「一鍵短句／訊息子彈，都只有一百多句太少了。至少一千句吧」「8 案全部直接開工」，全程自主完成擴充、驗收、提交、推送與公開目錄投遞收尾。
- 嚴守 `TASTE.md`：零心靈雞湯、零說教、零滿屏 emoji、零外部 CDN、零上傳隱私、手機單手拇指友善（主按鈕 ≥ 48px）。
- 分享按鈕屬 R053 參數探索型，保留在主頁底部列。
- 行動端窄螢幕維持等寬分類標籤（`[SYS]` 等）可見，且 4 位數等寬編號（`0001 / 1000`）以 `tabular-nums` + `flex-shrink: 0` + `white-space: nowrap` 固定不換行、零抖動。

## 檔案分工、資料保存、版本與快取機制

- `index.html` / `style.css` / `app.js`：主畫面與互動狀態機（`localStorage` 鍵 `mental-bullets:state:v1`；舊版 136 筆 `deck` 載入時自動重洗為 1,000 筆並保留既有有效書籤；`padIndex` 採至少 4 位補零）。
- `bullets.js`：1,000 則中英雙語心智模型資料集與精準 Google 搜尋關鍵字（保留 `v001` 原前 136 則與 ID 順序不變，往後追加 864 則，8 領域各 125 則；1,178 KB）。
- `locales.js`：18 語系系統介面、說明、分享、安裝與分類標籤翻譯（全數同步更新筆數至 `1,000`，含孟加拉文 `১,০০০`）。
- `sw.js` / `site.js` / `download.js` / `versions.js` / `version.js`：目前版本 `v002`（`Beta`）；瀏覽器自動查版、已安裝手動更新、GoatCounter 固定路徑統計（`/mental-bullets/`，排除參數與 `#id`）、離線下載與歷史版本（`versions.js` 動態讀取 `RELEASE`）。
- `tools/`：`icons.mjs`、`offline.mjs`、`preview.mjs`、`prepare-preview.mjs`、`history.mjs`、`publish.mjs`、`directory-names.mjs`、`directory-names.json`、`verify.mjs`、`smoke.mjs`。

## 單檔離線版產生與驗收、授權和素材來源

- 已執行 `node tools/offline.mjs` 重新打包 `offline.html`（1,313.3 KB，內嵌 CSS、完整 1,000 則語料核心 JS 與 MIT 授權）。
- 素材與授權紀錄見 `docs/RIGHTS.md`。

## 本次更新的通用偏好與範本同步狀態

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

- 外部網路開啟 <https://peterkuo.github.io/mental-bullets/version.js> 確認為 `const RELEASE = 'v002';`，並確認首頁顯示 `v002 · Beta` 與 `xxxx / 1000`；或執行 `node tools/smoke.mjs --url "https://peterkuo.github.io/mental-bullets/"`。

## 統計、搜尋驗證及索引狀態

- 僅正式站 `https://peterkuo.github.io/mental-bullets/` 上報 GoatCounter 固定路徑瀏覽量；未包含 `google-site-verification` 或 `sitemap.xml`。

## 已測項目與結果、實機待測項目

- **基準相容性檢查**：`bullets.js` 前 136 則與 `HEAD`（`v001`）逐筆 `JSON.stringify` 完全一致、順序與 `#id` 零變動。
- **語料稽核與去重**：總筆數 **1,000 則**（8 領域 × 125 則），0 筆重複 `id`、0 筆重複中英文標題、0 筆重複中英文主文、0 簡體字／雞湯／emoji；唯一近似詞警告僅 `Moore's Law` vs `Moore's Paradox`（不同人物與概念）。
- `node --test tools/verify.mjs`：**15/15 PASS**（含 ≥ 1,000 則與 5 欄查重、18 語系完整度、`offline.html` 打包與授權、SW 快取清單、`preview.mjs` 放行、GoatCounter 隱私隔離、零孤兒互動控件）。
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs mental-bullets`：**PASS**（0 error, 0 warn）。
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs mental-bullets`：**PASS**（5/5 gates）。
- 無頭 Chrome CDP 專項實測：**PASS**
  - 桌面 `1280×800` 與手機 `390×844`：`v002 · Beta`、主按鈕高 50px / 52px、`cardIndex` 4 位數等寬（`0001 / 1000`～`1000 / 1000`）單行不換行、`jitter = 0.00px`、無遮擋無溢位。
  - 德文 `de` 與阿拉伯文 `ar` RTL：桌面與手機皆 `lines=1`、`overflow=false`。
  - `#braess-paradox`（舊 ID）與 `#multilevel-feedback-queue`（第 1,000 則新 ID）深連結正常。
  - 舊版 136 筆 `localStorage` 自動遷移為 1,000 筆新 `deck` 並完整保留 2 筆既有書籤；完整 1,000 張洗牌週期無重複、重洗不連號，耗時 `0.6ms`。
  - `file://` 開啟 `offline.html`（390×844）：`total=1000`、`v002 · Beta`、翻卡正常、零溢位。
- 備註：專案目錄未安裝本地 `playwright` 套件，故無頭驗證採用與 `stability-smoke.mjs` 相同之零依賴 Node WebSocket + headless Chrome CDP 執行。
- 實機待測：iOS Safari / Android Chrome 主畫面 PWA 安裝與翻卡音效實機觸感。

## 已知限制與下一步

- iOS Safari / Android Chrome 實機 PWA 安裝與觸感待人工抽測。
- Beta 轉正式版前須依 `PERSONA-QA.md` 完成 5 角色黑盒假人驗貨。
