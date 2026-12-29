# KarateSite — 專案技術規範

- **專案名稱**：高雄文化空手道館形象網站（GitHub repo：`KarateSite`）
- **技術棧**：TypeScript + Vue 3 + Vite（純靜態 SPA，部署於 GitHub Pages）
- **素材目錄**：原始照片放 `art/`，修圖與調色後放 `art/edited/`，網站正式取用副本放 `public/images/`
- **影音後台**：採用 Google 試算表 CSV 動態載入（見 `src/config/dojo.ts` 的 `googleSheetCsvUrl` 與 `public/videos_sheet_template.csv`），並保留 20 部官方 YouTube 頻道內建保底片單
- **路徑規範**：`vite.config.ts` 使用 `base: './'`，靜態資源一律使用 `./images/...` 相對路徑以相容 GitHub Pages 子路徑
- **建置與開發指令**：
  - `npm install`
  - `npm run dev`
  - `npm run build`
