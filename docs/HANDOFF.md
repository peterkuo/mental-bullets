# 專案交接（mental-bullets）

## 目標與使用情境

獨立純靜態 Web App「思維子彈」（`mental-bullets` / Mental Bullets），沿用 `world-words` 極簡紙卡母版，換裝冷灰無印方格筆記紙與等寬分類標籤。收錄 136 則跨領域心智模型、系統反噬悖論與冷門認知偏誤，供隨時抽卡閱讀、Google 精準深挖、`#id` 單句分享與本機書籤保存。

## 使用者已確認的偏好、專案例外及原因

- 由總控對話傳達全權授權自主完成設計、實作、驗收、本機提交、GitHub Pages 節流發布與送入公開目錄投遞箱。
- 嚴守 `TASTE.md`：零心靈雞湯、零說教、零滿屏 emoji、零外部 CDN、零上傳隱私、手機單手拇指友善（主按鈕 ≥ 48px）。
- 分享按鈕屬 R053 參數探索型，保留在主頁底部列。
- 行動端窄螢幕維持等寬分類標籤（`[SYS]` 等）可見。

## 檔案分工、資料保存、版本與快取機制

- `index.html` / `style.css` / `app.js`：主畫面與互動狀態機（`localStorage` 鍵 `mental-bullets:state:v1`）。
- `bullets.js`：136 則中英雙語心智模型資料集與精準 Google 搜尋關鍵字（8 領域各 17 則）。
- `locales.js`：18 語系系統介面、說明、分享、安裝與分類標籤翻譯。
- `sw.js` / `site.js` / `download.js` / `versions.js` / `version.js`：瀏覽器自動查版、已安裝手動更新、GoatCounter 固定路徑統計（`/mental-bullets/`，排除參數與 `#id`）、離線下載與歷史版本。
- `tools/`：`icons.mjs`、`offline.mjs`、`preview.mjs`、`prepare-preview.mjs`、`history.mjs`、`publish.mjs`、`directory-names.mjs`、`directory-names.json`、`verify.mjs`、`smoke.mjs`。

## 單檔離線版產生與驗收、授權和素材來源

- 執行 `node tools/offline.mjs` 產生 `offline.html`（內嵌 CSS、核心 JS 與完整 MIT 授權）。
- 素材與授權紀錄見 `docs/RIGHTS.md`。

## 本次更新的通用偏好與範本同步狀態

- 2026-12-25：對照 `webapp-kit` `AGENTS.md`、`TASTE.md`、`world-words` 母版建立首版 `v001 · Beta`。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態

- 狀態：於本筆交接文件推送後，執行 `node C:\projects\webApp\webapp-kit\tools\publish-app.mjs mental-bullets --publish --auto-queue` 送入公開目錄（或投遞箱）同步。

## 本機預覽、測試、建置及發布指令

```powershell
node tools/icons.mjs
node tools/offline.mjs
node tools/preview.mjs
node --test tools/verify.mjs
node tools/smoke.mjs
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs mental-bullets
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs mental-bullets
```

## GitHub 儲存庫、分支、Pages 來源、正式網址

- 儲存庫：<https://github.com/peterkuo/mental-bullets>（公開儲存庫，`main` 分支，首版程式碼提交 `f10c1a1509a23912a9be829dbe05944c34824d21`）
- Pages 來源：`build_type: legacy`，`main` / `/`（`https_enforced: true`）
- 正式網址：<https://peterkuo.github.io/mental-bullets/>
- 發布狀態：GitHub Pages API 回報 `status: built`（`error: null`，`updated_at: 2026-12-25T09:59:10Z`）。
- 註：因本機 OAuth Token 不含 `workflow` 權限，已移除 `.github/workflows/verify.yml`（本機驗證腳本 `tools/verify.mjs` 與 `tools/smoke.mjs` 完整保留）。

## 如何查核線上版本與本機待發布內容

- 線上發布後執行 `node tools/smoke.mjs --url "https://peterkuo.github.io/mental-bullets/"` 查核 `index.html`、`version.js`（`v001`）與 `offline.html` 皆回傳 HTTP 200。

## 統計、搜尋驗證及索引狀態

- 僅正式站 `https://peterkuo.github.io/mental-bullets/` 上報 GoatCounter 固定路徑瀏覽量；未包含 `google-site-verification` 或 `sitemap.xml`。

## 已測項目與結果、實機待測項目

- `node --test tools/verify.mjs`：15/15 PASS（136 則唯一雙語條目、8 則指定核心詞、18 語系完整度、`offline.html` 打包與授權、SW 快取清單、`preview.mjs` 放行、GoatCounter 隱私隔離、歷史封存檢驗、零孤兒互動控件）。
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs mental-bullets`：PASS（0 error, 0 warn）。
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs mental-bullets`：PASS（5/5 gates）。
- 無頭 Chrome CDP 進階實測與視覺檢視：PASS（桌面 `1280×800`、手機直式 `390×844`、橫式 `844×390`；`#braess-paradox` 深連結、`[SYS] 系統動力` 手機可見、主按鈕 ≥ 48px、書籤新增／重整保留／刪除／Undo 復原、完整 136 張洗牌不重複週期＋重洗不連號、`de` 與 `ar` RTL 零溢位、`file://` 開啟 `offline.html` 雙語切換）。
- GitHub Pages 建置查核：`gh api repos/peterkuo/mental-bullets/pages` 回報 `status: built`（`https_enforced: true`）。
- 未驗項目（網路限制）：本機執行環境直連 `peterkuo.github.io:443` 逾時（`curl.exe -4` 與 Node `fetch` 皆 `Connection timed out`），需由外部網路或手機瀏覽器開啟確認 HTTP 200。
- 實機待測：iOS Safari / Android Chrome 主畫面 PWA 安裝與翻卡音效實機觸感。

## 已知限制與下一步

- iOS Safari / Android Chrome 實機 PWA 安裝與觸感待人工抽測。
- Beta 轉正式版前須依 `PERSONA-QA.md` 完成 5 角色黑盒假人驗貨。
