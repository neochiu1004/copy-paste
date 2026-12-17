# ClipFlow - 極速剪貼 PWA

點卡片複製、左滑刪除的本機剪貼插槽工具；右下角「＋ 新增」可先填標題再存內容。
線上版：https://neochiu1004.github.io/copy-paste/

## 功能

- 分類分頁：列尾「＋」直接新增分類；長按（或右鍵）分類可改名／刪除，刪除先確認且可復原
- 新增表單：先填標題（選填，網址自動帶網域名、文字自動帶第一行、圖片帶檔名，可改）→ 多行內容或選圖片（也可直接貼上圖片）→ 選分類；上方輸入框保留快速儲存、貼上鈕一鍵存入
- 跨分類搜尋標題與內容，結果高亮並標示所屬分類
- 插槽支援文字、網址（自動辨識）、圖片（卡片顯示標題）；卡片標示類型與字數，長文可展開看全文
- 操作：點卡片複製、左滑刪除；置頂、拖曳排序（⠿ 把手，置頂區獨立）、編輯／刪除圖示固定顯示；相同內容重複加入會被擋下並跳到既有卡片
- 空分類有新增引導，首次開啟有操作提示；外觀可切換跟隨系統／亮色／暗色（⋯ 選單）
- **匯出／匯入 JSON 備份**（圖片一併打包）：選單顯示上次匯出時間；匯入可選合併（同名分類併入、重複跳過）或覆蓋全部
- 可安裝為 PWA（manifest + service worker），離線可開啟

## 資料與隱私

- 所有資料只存在你的裝置：文字與設定存 localStorage、圖片存 IndexedDB。
- 不上傳任何伺服器。清除瀏覽器資料會一併清除，請定期用「管理 → 匯出備份」保存。

## 開發

樣式使用 Tailwind CSS **預編譯**（不再用 Play CDN）。修改 `index.html` 的 class
或 `src.css` 後，重新產生 `app.css`：

```bash
npm install tailwindcss@3.4 @tailwindcss/forms@0.5
npx tailwindcss -c tailwind.config.js -i src.css -o app.css --minify
```

- `index.html` — 全部介面與邏輯（單檔）
- `src.css` — Tailwind 指令 + 自訂樣式來源
- `app.css` — 編譯產物（部署用，勿手改）
- `sw.js` — service worker（快取 app shell 與字體）；改版時請同步調升 `CACHE_VERSION`
- `manifest.json` / `icon-*.png` — PWA 安裝資訊與圖示
