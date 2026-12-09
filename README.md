# TRAE Work — Web Workspace Prototype

高保真纯前端交互原型，1:1 复刻 `work.trae.cn` 的核心网页端界面与交互流，专为产品原型快速验证、体验细节迭代与前端研发协作演示打造。所有数据均为脱敏模拟数据，零后端依赖，开箱即用。

## 已覆盖的核心页面与能力

- **个人工作台（Personal Mode）**：顶部 `个人 / 团队` 模式切换、侧边导航（新建任务、插件市场、自动化、模板库、我的产物、我的站点）、任务列表、`Build with TRAE` 对话首页与任务详情对话流。
- **团队工作空间（Agent Team Mode）**：三栏式团队协作台，包含多角色侧边栏（`团队助理`、`用户运营`、`数据分析`、`产品经理`、`全栈开发`、`服务运维`）、`@` 提及与跨角色消息流、右侧挂绳工牌（`工作详情` + `能力配置` 含插件、技能、知识库）。
- **Agent Flow 可视化画布**：内置 3 条产研典型多角色并行/汇聚协作流（线上质量预警应急闭环、社区反馈每日四路分诊、体验微优化立项前并行评审），支持 DAG 拓扑图浏览与交互式节点逐级试跑动画。
- **产物空间（Artifacts Hub）**：支持在线切换预览交互式数据看板、运营分诊台与立项决策一页纸。

## 快速启动

```bash
npm install
npm run dev
```

打开浏览器访问 `http://localhost:5173` 即可预览与交互。

## 推荐体验迭代演示场景（对照仓库 Issues）

本原型刻意保留了两处未优化的初始体验状态，适合直接用 AI 编码 Agent 现场演示「基于 1:1 复刻原型做产品微创新迭代」：

1. **Issue #1（`REQ-204`）**：个人模式左侧 `任务列表` 当前为平铺长列表，演示迭代为「按今天 / 本周 / 更早时间分组折叠 + 单条任务一键置顶 + 仅看未读筛选胶囊」（核心文件：`src/components/PersonalWorkspace.tsx`）。
2. **Issue #2（`REQ-304`）**：任务对话结论卡片当前复制按钮仅复制含 `**`、`###` 符号的原始 Markdown，演示迭代为「一键复制纯净摘要（去除标题与加粗符号，同时完整保留代码块内容）」（核心文件：`src/components/PersonalWorkspace.tsx`、`src/components/TeamWorkspace.tsx`）。

## 项目结构

```text
src/
├── App.tsx                         # 模式切换、主题切换与全局状态
├── index.css                       # 1:1 深色/浅色 Design Tokens 与组件样式
├── types.ts                        # 数据结构定义
├── data/
│   └── mockWorkspace.ts            # 脱敏演示数据（任务、Agent、Flow、产物）
└── components/
    ├── TopLeftSwitcher.tsx         # 顶部模式切换与团队选择器
    ├── PersonalWorkspace.tsx       # 个人工作台（Build with TRAE + 任务列表与对话）
    ├── TeamWorkspace.tsx           # 团队三栏工作空间（对话流 + 挂绳工牌）
    ├── AgentFlowView.tsx           # Agent Flow 列表、SVG 拓扑图与动态试跑
    └── ArtifactsView.tsx           # 产物空间与预览面板
```
