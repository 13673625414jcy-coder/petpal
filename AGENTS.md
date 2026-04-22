# PetPal AI 协作规则

本项目是宠物行业后台 ERP，当前以前端原型和业务界面为主，技术栈为 Vue 3 + TypeScript + Vite + Pinia + Vue Router + Element Plus。后端计划采用 Node.js + NestJS + MongoDB，未来会逐步引入 AI 问答、知识库和流程辅助能力。

## 项目目标

- 优先服务宠物医院、宠物门店、洗护/美容机构的日常经营管理。
- 当前核心模块包括工作台、医疗/预约、进销存、客户中心、统计分析。
- 网站营销页可以保留，但后台 ERP 是当前主线。
- AI 能力先从“辅助用户理解系统和填写表单”开始，再演进到“读取业务数据并辅助创建流程”。

## 默认技术约束

- 前端使用 Vue 3 Composition API，单文件组件采用 `<script setup lang="ts">`。
- UI 组件优先使用 Element Plus 和 `@element-plus/icons-vue`，保持现有深色后台风格。
- 全局样式与设计 token 优先放在 `src/style.scss`，组件样式使用 `<style scoped lang="scss">`。
- 路由页面保持薄层，复杂业务拆到 `src/components/<feature>/`、`src/composables/`、`src/store/`、`src/services/`。
- TypeScript 类型不要随手写成 `any`；如果后端尚未实现，先定义前端领域类型和 mock service 边界。
- 不要在视图组件里无限堆 mock 数据；可迁移到 `src/mocks/` 或 service 层，方便未来替换真实 API。

## Vibe Coding 工作方式

每次新增功能前，先写清楚这四件事：

1. 业务对象：这次改的是预约、病例、库存、客户、统计，还是 AI 助手。
2. 用户动作：用户在界面上要完成什么动作。
3. 数据边界：数据来自 mock、前端本地状态、未来 API，还是 AI 服务。
4. 验收标准：正常、loading、empty、error 至少覆盖哪些状态。

实现时按“小步可运行”推进：

- 先完成最窄可用路径，再补交互细节。
- 先复用现有布局、颜色、组件，再考虑新抽象。
- 一次只引入一个明确的新概念，例如 service 层、store、composable 或 AI 工具调用。
- 代码变动后优先运行 `npm run build`，确认 Vue 类型检查和 Vite 构建通过。

## 前端模块边界

- `src/views/`：路由级组合层，只负责页面布局和模块拼装。
- `src/components/layout/`：应用骨架、导航、全局框架。
- `src/components/<feature>/`：功能组件，如预约列表、库存表格、AI 助手面板。
- `src/composables/`：可复用的状态和副作用逻辑，如 `useAppointments`、`useAiChat`。
- `src/services/`：API 或 mock API 访问层，隐藏 HTTP/mock 的差异。
- `src/store/`：跨页面共享状态，如登录用户、门店上下文、权限、主题。
- `src/types/`：领域类型，如 Pet、Customer、Appointment、MedicalRecord、InventoryItem。

## 后端规划边界

后端尚未创建时，不要在前端直接假设具体接口已经存在。需要接口时先写成稳定的前端 service 方法，例如：

- `appointmentService.listTodayAppointments()`
- `medicalRecordService.saveSoapRecord(payload)`
- `inventoryService.listLowStockItems()`
- `aiAssistantService.askOperationQuestion(payload)`

未来 NestJS 推荐按业务模块拆分：

- `auth`：登录、门店租户、角色权限。
- `appointments`：预约、排队、接诊状态。
- `medical-records`：SOAP 病历、处方、影像附件索引。
- `customers`：宠主、宠物、会员标签。
- `inventory`：商品、库存、入库、出库、盘点。
- `analytics`：经营指标和报表聚合。
- `ai-assistant`：知识库、问答、工具调用、审计记录。

## AI 功能护栏

- AI 第一期只做操作答疑和知识库问答，不直接改业务数据。
- 任何“创建预约、生成处方、调整库存、发消息给客户”的 AI 操作都必须先展示预览，并由用户确认。
- AI 输出不能替代兽医诊断，只能作为系统操作、资料整理、流程建议的辅助。
- 涉及客户、宠物、病历、处方、影像等数据时，必须考虑权限、脱敏和审计。
- 工具调用要可追踪：记录用户输入、AI 建议、最终确认人、执行结果和失败原因。

## 代码审查重点

- 是否让视图组件过重。
- 是否有未处理的 loading、empty、error 状态。
- 是否把 mock 数据和真实 API 边界混在一起。
- 是否引入了难以替换的 AI 提示词或模型供应商耦合。
- 是否破坏现有深色 ERP 风格和 Element Plus 交互习惯。
- 是否缺少关键类型、权限判断或用户确认。
