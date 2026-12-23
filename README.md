# Charles Chi · 个人作品集

使用 Vite 和 React 在构建时生成静态 HTML。浏览作品和打开链接无需 JavaScript。简红的短片由独立脚本控制，视频和脚本都作为静态文件发布，无需后端。

## 本地开发

使用 Node.js 22.12+ 和 pnpm 10。首次运行 `pnpm install --frozen-lockfile`，然后运行 `pnpm dev`。

- 在 `src/App.jsx` 的 featured 和 more 中维护项目文案、图片与入口。
- 在 `src/styles.css` 调整取景和排版。740px 及以下采用单列。
- 四张精选截图来自简红与 RepoMind 的公开仓库，以及 MPM 和 Insight a16z 的官网。内容按发布时保存的快照展示。更新素材时，请保留评论中的匿名处理。
- 简红的展示画面进入视野后，会在页面内静音播放一次。开启系统「减少动态效果」或遇到播放失败时，保留原有截图。
- `artwork/jianhong-demo.blend` 包含已打包的截图和丝绸纹理。桌面相机以 896 × 672 渲染，手机相机以 600 × 720 渲染。两版均为 24 帧每秒，帧范围 1–72。将渲染结果编码为无声 H.264 MP4 后放入 `public/media/`。

## 构建与验收

运行 `pnpm build`，然后运行 `node --test tests/*.test.mjs` 和 `pnpm preview`。发布时将 `dist/client/` 中的全部内容放到静态站点根目录。构建使用相对路径，也支持部署到子目录。
