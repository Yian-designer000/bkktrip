# 曼谷國際大會之泰想吃三碗豬腳：手機網頁 App（GitHub + Cloudflare Pages）

## 技術
- React 18 + TypeScript + Vite（純靜態網站，不需要伺服器、不需要付費）
- 畫面與功能沿用你完成的 App（`public/legacy.js`、`src/legacy/legacy.css`），由 React 外殼載入
- PWA：`manifest.webmanifest` + `sw.js`（可加入主畫面、離線可開啟）

## 建置與發布設定
| 項目 | 值 |
|---|---|
| 安裝 | `npm install` |
| 建置指令 | `npm run build` |
| **輸出資料夾** | **`dist`** |
| Node 版本 | 20（Cloudflare 環境變數 `NODE_VERSION` = `20`） |

## 部署步驟
1. 到 github.com 建立新的 Repository（私人或公開都可以）。
2. 解壓縮這個 ZIP，把「裡面的所有檔案」（含 `public`、`src` 資料夾，不是外層資料夾）上傳到 Repository：網頁上點 *Add file → Upload files*，拖進去，按 Commit。
3. 到 dash.cloudflare.com → Workers & Pages → Create → Pages → *Connect to Git*，選你的 Repository。
4. 設定：Framework preset 選 *Vite*（或 None）、Build command 填 `npm run build`、Build output directory 填 `dist`；Environment variables 新增 `NODE_VERSION` = `20`。
5. 按 *Save and Deploy*。幾分鐘後會得到 `https://專案名.pages.dev`，把網址傳給朋友即可，**不需要登入**。
6. iPhone：用 Safari 開網址 → 分享 → 加入主畫面。

## 誰可以改行程？
- **公開資料（行程、航班、住宿）只存在 GitHub 的 `public/trip-data.json`**。朋友開網頁時一律讀這個檔，只有能更新你 GitHub Repository 的人（你）能改，所以朋友改不了。
- 朋友畫面上看不到任何編輯按鈕；就算有人硬改自己手機的資料，也只影響他自己，重新整理後又會回到已發布版本。
- **你更新行程的流程**：網址後面加 `#admin`（例如 `https://專案名.pages.dev/#admin`）→ 進入管理者模式（黃色工具列）→ 修改行程 → 按「匯出 trip-data.json」→ 用下載的檔案覆蓋 GitHub 上 `public/trip-data.json` → Cloudflare 自動重新發布。
- `#admin` 不是登入密碼，只是顯示編輯功能；它不會讓任何人改到別人看到的資料。離開管理者模式：點工具列的「離開」。

## 發布前需要知道／修正的問題
1. **分帳資料目前只存在每個人自己的手機**，朋友之間不會同步。靜態網站做不到多人共用；要共用需要之前那份 Supabase 版本（階段 2 再整合）。
2. **景點照片：目前沒有真實照片**，探索頁用的是設計過的插圖橫幅，卡片上有「看照片」連結（Google 圖片搜尋）。如果你要放真實照片，請提供照片檔，放進 `public/photos/` 再告訴我串接。Logo 已內建並用在首頁與 App 圖示。
3. **訂單編號已移除**：航班與飯店的訂單編號沒有放進公開網站（網址知道的人都看得到）。需要的話只能在自己的手機另外記。
4. **公開網站＝知道網址的人都看得到**：行程、航班時間、飯店名稱、旅伴名字（無姓）都會公開。請只把網址傳給朋友；Repository 設成「私人」只是不公開程式碼，網站本身仍可用網址開啟。
5. **App 名稱**是「曼谷國際大會之泰想吃三碗豬腳」（不是 BANGKOK JOURNEY）。
6. 天氣是 2026/12/1 的快照（預報只到 12/8），匯率需手動輸入；QR code 靠 jsDelivr 的外部程式庫，第一次需要網路（之後會被快取）。
7. 我在這個環境**沒有執行 `npm install` 與 `npm run build`**（沒有網路）。請在 Cloudflare 的第一次建置看結果；若失敗，把 Build log 貼給我。
8. Google Maps 連結的格式我已全部檢查過（47 個連結都是 `https://www.google.com/maps/…`），但沒有逐一在手機上點開。
