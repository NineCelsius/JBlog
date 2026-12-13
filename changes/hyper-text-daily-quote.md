### 变更

- 新增 `app/components/common/HyperText.vue`，按 Inspira UI `hyper-text` 的观感在 Vue 里移植：文字逐字乱序抖动后从左到右依次落定，每个字落定时有轻微上移回弹与淡入。
- 实现不引入 `motion-v` 与 `@vueuse/core`，用 `requestAnimationFrame` 按 `duration / (字数 × 10)` 的步长推进；乱序字符对中文取常用字池、对英文保留大小写，空格与标点原样保留，抖动期间不改变原有换行与标点位置。
- 抖动结束后切回整段文本节点渲染，换行、标点挤压与 `font-style` 沿用原样式，布局高度全程不变（长句实测 3 行 103.375px 稳定）。
- 交互：数字内容变化时自动重播，鼠标悬停重播，`animateOnLoad` 控制首屏是否播放；`prefers-reduced-motion` 下直接显示原文。
- 首页「每日一言」卡片 `themes/nexus/app/components/DailyQuoteCard.vue` 接入该效果（`duration` 900ms），点击刷新换新句子时同样重新抖动落定。

### 升级说明

- 仅前端展示变更，不改数据、接口和内容包版本，无迁移。
- 仅 Nexus 主题有每日一言卡片，其余主题无对应入口，未改动。
