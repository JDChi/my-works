# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## 作品集设计

- 沿用白底、红色 CC 标识，以及桌面双列、手机单列的作品展示。中文为主，保留 Charles Chi 和 AI Native Builder。
- 简红排在首位。使用真实项目截图，保留示例中已经打码的用户信息。项目链接优先使用 GitHub 简介中列出的官网、商店或发布页。
- 简红卡片大部分进入视野时，静音播放三秒演示一次，停在「疑似推广」画面。减少动态效果或无法播放时，显示真实截图并保留项目入口。
