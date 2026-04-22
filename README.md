# PetPal - 宠物行业后台 ERP

PetPal 当前定位为面向宠物医院、宠物门店和洗护/美容机构的后台 ERP 系统。项目现阶段以前端 Vue 3 + TypeScript 原型为主，已包含工作台、医疗、进销存、客户中心、统计分析等后台页面，并保留官网营销页。

后续计划采用 Node.js + NestJS + MongoDB 实现后端服务，并逐步加入 AI 能力，例如系统操作问答、问答知识库、业务数据只读问答，以及带用户确认的流程创建辅助。

## Tech Stack

- **Frontend**: Vue 3 (Composition API) + TypeScript
- **Build Tool**: Vite
- **UI**: Element Plus + `@element-plus/icons-vue`
- **Styling**: SCSS + CSS Variables
- **Routing**: Vue Router
- **State Management**: Pinia
- **Future Backend**: Node.js + NestJS + MongoDB
- **Future AI**: Knowledge base QA, operation assistant, workflow draft assistant

## Project Structure

```
src/
├── components/          # 复用组件、官网组件、后台布局组件
│   ├── layout/          # 后台 ERP 应用骨架
│   ├── features/        # 官网功能展示组件
│   ├── pricing/         # 官网价格页组件
│   └── solutions/       # 官网方案页组件
├── views/               # 路由页面：后台模块 + 官网页面
├── router/              # Vue Router 配置
├── store/               # Pinia 状态管理
├── assets/              # 静态资源
├── style.scss           # 全局样式和设计 token
├── App.vue              # 根组件
└── main.ts              # 应用入口
```

## Project Docs

- [项目级 AI 协作规则](./AGENTS.md)
- [项目上下文](./docs/PROJECT_CONTEXT.md)
- [架构演进说明](./docs/ARCHITECTURE.md)
- [AI 能力路线图](./docs/AI_ROADMAP.md)
- [Vibe Coding 工作流](./docs/VIBE_CODING_WORKFLOW.md)

## Design System

The project uses CSS variables for a dark ERP-style interface.

### Colors

- `--app-bg`: `#0f1012`
- `--sidebar-bg`: `#1a1b1e`
- `--card-bg`: `#1e1f23`
- `--card-border`: `#2c2d33`
- `--brand-color`: `#e6a23c`
- `--text-primary`: `#ffffff`
- `--text-secondary`: `#909399`

### Typography

- Font Family: `PingFang SC`, `Helvetica Neue`, `Microsoft YaHei`, Arial, sans-serif

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## Features implemented

- **Workbench**: 候诊队列、宠物接诊信息、SOAP 病历界面、影像和医疗时间轴原型。
- **Medical Dashboard**: 今日营收、待处理处方、住院宠物、今日预约表格。
- **Internal Layout**: 深色后台侧边栏和主内容区。
- **Marketing Pages**: 官网首页、功能、方案、价格、联系页面。
- **Documentation**: 项目上下文、架构路线、AI 能力路线和 AI 协作工作流。
