# 《独家童话》APP 项目介绍

《独家童话》是一款面向情侣的移动端情感记录 APP 原型，核心目标是帮助情侣记录日常、沉淀回忆、管理纪念日，并通过轻量 AI 能力把日记和照片转化为漫画或纪念视频。

## 当前版本能力

- 情侣登录与邀请码绑定流程原型
- 首页记录中心：快速写日记、上传照片、进入 AI 创作
- 情侣空间：双方动态流、点赞评论展示、关系天数展示
- 日记记录：情绪天气、图片占位、隐私等级
- 相册：上传、网格/时间线浏览
- 纪念日：倒计时、提醒配置、纪念日编辑
- AI 创作：漫画生成、视频生成、生成进度页
- 我的：会员信息、纪念日、导出备份、设置入口
- 数据导出与备份：纪念册导出、云端备份原型

## 技术栈

- React 18
- Vite 6
- JavaScript / JSX
- Tailwind CSS 4
- react-router
- lucide-react

## 运行方式

```bash
npm install
npm run dev
```

当前机器如默认 Node 未设置，可使用：

```bash
C:/Users/kele/.nvmd/versions/24.3.0/node.exe ./node_modules/vite/bin/vite.js
```

## 目录说明

- `src/app/pages`：移动端页面
- `src/app/components`：通用 UI 组件
- `src/api`：前端统一 API 封装与 mock 数据
- `src/assets/image/icons`：《独家童话》专属小图标
- `src/assets/image/illustrations`：AI 生成的大图素材归档，目前不作为页面主资源大量使用
- `docs`：项目说明、接口文档和后端开发参考

## 设计方向

当前视觉方向为“童话绘本”：奶油纸感、桃粉、干玫瑰、可可棕、手绘图标和贴纸式组件。页面重点避免大幅堆图，优先使用轻量专属图标提升品牌识别度。
