# Wordloom · 每日英语学习 H5

移动端优先的英语学习 MVP。每天 15 个初中进阶词汇，通过短文、朗读、跟读和随机默写形成完整练习闭环。

## 本地开发

```bash
npm install
npm run dev
```

## 校验命令

```bash
npm run typecheck
npm run build
```

## CloudBase

- 环境：`tetsenv-d7g1s7lox7b24e463`
- 线上地址：[Wordloom H5](https://wordloom-tetsenv-d7g1s7lox7b24e463.webapps.tcloudbase.com/)
- CloudBase 应用：`wordloom`，当前版本：`wordloom-002`
- 内容集合：`english_lessons`，当前包含 `day-001` 至 `day-030`，每天 15 个单词
- 文章支持按课程顺序切换、逐句朗读、适中/慢速/标准/稍快四档朗读速度，不保存录音
- 前端优先读取 CloudBase 课程内容，网络不可用时回退到 `src/data/lesson.ts`
- 学习进度 MVP 暂存在浏览器 LocalStorage，后续接入登录后再迁移到用户进度集合

## 视觉方向

Editorial / magazine：暖纸白、深墨蓝、蜂蜜橙和珊瑚红，使用 Fraunces、DM Sans、Noto Sans SC 与 IBM Plex Mono，配合错位版式和克制的页面进入动画。
