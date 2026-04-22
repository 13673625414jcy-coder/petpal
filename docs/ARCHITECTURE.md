# 架构演进说明

## 总体形态

当前采用前端单体应用，未来演进为：

```text
Vue 3 ERP 前端
  -> NestJS API
    -> MongoDB
    -> 对象存储/附件服务
    -> AI Provider / RAG 服务
```

短期重点是让前端的业务边界、类型和 service 层先稳定下来。后端接入时，只替换 service 实现，不大改页面组件。

## 前端分层

```text
src/
  views/                 路由页面，只做组合和页面级布局
  components/
    layout/              应用骨架
    <feature>/           功能组件
  composables/           复用逻辑和副作用
  services/              API/mock 访问层
  store/                 跨页面共享状态
  types/                 领域类型
  mocks/                 临时 mock 数据
```

### 组件拆分规则

- route view 不承载复杂业务细节。
- 表格、筛选、详情、编辑表单、弹窗独立为组件。
- 列表分页、筛选条件、远程请求等逻辑优先放 composable。
- 多页面共享状态放 Pinia store，单页面状态保留在组件或 composable。

### Service 规则

在后端未实现前，也按真实 API 的方式写 service：

```ts
export interface ListAppointmentsParams {
  date?: string
  status?: string
}

export async function listAppointments(params: ListAppointmentsParams) {
  return mockAppointments
}
```

这样未来替换为 `fetch`、`axios` 或 OpenAPI client 时，视图层不需要知道数据来源变化。

## 后端模块建议

NestJS 推荐使用模块化单体起步，而不是一开始拆微服务。

| 模块 | 职责 |
| --- | --- |
| AuthModule | 登录、JWT、租户、角色权限 |
| TenantModule | 门店/机构、组织配置 |
| CustomerModule | 宠主、宠物、标签、会员信息 |
| AppointmentModule | 预约、候诊队列、状态流转 |
| MedicalRecordModule | SOAP 病历、诊断、处方、附件索引 |
| InventoryModule | 商品、SKU、库存流水、预警 |
| OrderModule | 订单、收费、退款、支付记录 |
| AnalyticsModule | 营收、预约、库存、客户指标聚合 |
| KnowledgeBaseModule | 系统问答、知识条目、版本 |
| AiAssistantModule | 对话、意图识别、工具调用、审计 |

## MongoDB 集合建议

| Collection | 用途 |
| --- | --- |
| tenants | 门店/机构 |
| users | 员工账号 |
| roles | 角色和权限 |
| customers | 宠主 |
| pets | 宠物 |
| appointments | 预约和排队 |
| medical_records | 病历 |
| prescriptions | 处方 |
| inventory_items | 商品/SKU |
| inventory_movements | 出入库流水 |
| orders | 订单 |
| knowledge_articles | 问答知识库 |
| ai_conversations | AI 会话 |
| ai_action_drafts | AI 动作草稿 |
| audit_logs | 审计日志 |

## API 设计取舍

### 方案 A：REST API 起步

优点：

- NestJS 支持成熟，上手快。
- 与后台 ERP 的 CRUD 场景匹配。
- 易于接入权限、审计和 OpenAPI 文档。

缺点：

- 聚合查询容易出现多个接口拼装。
- 前端字段选择不如 GraphQL 灵活。

适合当前阶段，建议优先采用。

### 方案 B：GraphQL 起步

优点：

- 前端可按页面声明数据需求。
- 多资源聚合体验好。

缺点：

- 权限、缓存、错误处理和团队约定复杂度更高。
- 当前业务模型未稳定，过早引入会增加心智负担。

暂不建议作为第一阶段主方案。

## AI 架构边界

AI 不应该直接散落在业务组件里。建议分三层：

1. 前端 UI：对话框、引用来源、操作预览、确认按钮。
2. AI API：对话、知识检索、意图识别、动作草稿生成。
3. 业务工具层：创建预约、查询库存、生成病历草稿等受控工具。

任何写操作都走“草稿 -> 预览 -> 用户确认 -> 执行 -> 审计”的链路。

```text
用户输入
  -> AI Assistant
    -> 识别意图
    -> 读取知识库或业务数据
    -> 生成回答或动作草稿
      -> 用户确认
        -> 调用业务服务
        -> 写审计日志
```

## 权限和审计

- 后台 ERP 默认多租户，所有业务数据都应带 `tenantId`。
- 病历、处方、影像、客户手机号等属于敏感数据。
- AI 查询业务数据时必须复用当前用户权限。
- AI 写操作必须记录审计日志，包含输入、草稿、确认人、执行结果。
