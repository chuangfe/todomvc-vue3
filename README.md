# TodoMVC Vue 3

使用 Vue 3 + TypeScript 實作的 TodoMVC，是 [todomvc-react](https://github.com/chuangfe/todomvc-react) 的 Vue 版本，用來練習 Vue 3 Composition API。

- [Demo](https://chuangfe.github.io/todomvc-vue3/dist/)

## 技術棧

| 項目 | 使用 |
| --- | --- |
| 框架 | Vue 3 (`<script setup>`, Composition API) |
| 狀態管理 | Pinia (setup store) |
| 路由 | Vue Router (hash history) |
| 建置工具 | Vite |
| 樣式 | SCSS (scoped) |
| 測試 | Vitest + Vue Test Utils (jsdom) |

## 功能

- 新增、刪除 todo
- 雙擊編輯標題（Enter 儲存、Esc 取消、失焦儲存）
- 單一 todo 完成 / 取消完成、全部完成
- 以網址 hash 篩選：`#/all`、`#/active`、`#/completed`
- 顯示未完成數量、清除已完成項目

## 指令

```sh
# 安裝套件
npm install

# 開發 (http://localhost:5184)
npm run dev

# 型別檢查 + 打包 (輸出到 dist/，dist/ 會一併 commit 供 GitHub Pages 使用)
npm run build

# 預覽打包結果 (http://localhost:8080)
npm run preview

# 測試
npm run test        # watch 模式
npm run test:run    # 執行一次

# 格式化
npm run format
```

## 專案結構

```
src/
├── main.ts                 # 進入點：註冊 Pinia 與 Router
├── App.vue                 # <RouterView />
├── router.ts               # 路由 (hash history, /:filter 參數)
├── stores/
│   └── todos.ts            # useTodosStore：todos、篩選、全選等狀態
├── pages/Todo/
│   ├── index.vue           # Todo 頁面
│   └── components/         # TodoHeader / Input / Item / ToggleAll / Footer / Info
├── constants/colors.scss   # 色彩變數
├── styles/main.scss        # 全域樣式
└── __tests__/              # 測試
```

## 設計重點

- **篩選來自網址**：路由為 `/:filter(all|active|completed)?`，store 內以 `watch(() => route.params.filter)` 同步篩選狀態，其他網址導回首頁。
- **打包用相對路徑**：`vite.config.ts` 的 `base` 為 `''`，搭配 hash history，可部署在任意子路徑（如 GitHub Pages）而不需要伺服器改寫。
