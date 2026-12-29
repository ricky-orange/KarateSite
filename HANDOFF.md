# HANDOFF.md — KarateSite（高雄文化空手道館）

## 1. 狀態摘要
- **最後更新日期**：2026-12-29
- **最後經手 AI**：Antigravity
- **目前狀態**：已完成核心網站開發（Vue 3 + TypeScript + Vite）、7 張修圖/調色素材、20 部官方 YouTube 片單整理與 Google Sheet 動態片單架構；待 Node.js 建置驗證與推送 GitHub Pages。

## 2. 已完成項目與關鍵檔案
- **視覺與版型**：單頁長捲動形象網站（「電影黑 × 宣紙白 × 朱紅印章」混合質感），主打親子客群。
  - [index.html](index.html)
  - [src/App.vue](src/App.vue)
  - [src/components/VideoHub.vue](src/components/VideoHub.vue)
  - [src/styles/main.css](src/styles/main.css)
- **資料與 Google Sheet 影音後台**：
  - [src/config/dojo.ts](src/config/dojo.ts)（道館資訊、平日/週六/寒假班課表、20 部真實官方 YT 片單、`googleSheetCsvUrl` 設定欄位）
  - [src/utils/youtube.ts](src/utils/youtube.ts)（任何 YT 網址/ID 解析、RFC-4180 CSV 解析、失敗自動退回內建片單）
  - [public/videos_sheet_template.csv](public/videos_sheet_template.csv)（可直接匯入 Google 試算表）
- **精修與意境素材**：`art/edited/` 與 `public/images/`
  - AI 精修／生成（4 張）：`hero.jpg`、`story.jpg`、`kids-lineup.jpg`、`mood-gi.jpg`
  - 本機 Python 連續色彩平衡調色（3 張）：`belt-ceremony.jpg`、`self-defense.jpg`、`kids-focus.jpg`
- **自動部署**：[.github/workflows/deploy.yml](.github/workflows/deploy.yml)

## 3. 下一步（Next Action）
1. 在已安裝 Node.js 的環境執行 `npm install` 與 `npm run build` 驗證零型別與建置錯誤。
2. 確認本機 `npm run dev` 畫面與手機版響應式排版。
3. 目前 `src/config/dojo.ts` 已填入 Google Drive `.csv` 檔案連結 (`1ZOnisu5Bah5bWzFhwXrE7UCxK5Na90Qi`)；建議之後轉存為原生 Google 試算表並「發布到網路 → CSV」以避免瀏覽器 CORS 阻擋並方便教練手機直接編輯。
4. 初始化 Git / 推送到 GitHub repo `KarateSite`，並於 Repo Settings → Pages 選擇 GitHub Actions。
5. （選用）待 AI 生圖額度重置後，可視需求以 AI 精修覆蓋 `belt-ceremony.jpg`、`self-defense.jpg` 或 `kids-focus.jpg`。

## 4. 重要決策與已知坑洞
- GitHub Pages 屬子路徑部署（`/KarateSite/`），已設定 `base: './'` 並全數改用相對路徑 `./images/...`。
- AI 生圖模型（`gemini-nano-banana-3`）在完成 4 張圖後出現 `HTTP 429` 額度上限，其餘 3 張已改以本機 Python 連續色偏校正＋炭灰地墊轉換完成，保留真實人臉與黑帶刺繡。
- 本機 sandbox 環境未偵測到 `node` / `npm` 於 PATH，需由本機 Node 環境或推送後透過 GitHub Actions 建置驗證。

## 5. 啟動與驗證指令
- `npm install`
- `npm run dev`
- `npm run build`
