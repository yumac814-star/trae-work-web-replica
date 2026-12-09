import { AgentFlowDef, ArtifactItem, PersonalTask, TeamAgent } from '../types';

export const TEAM_WORKSPACES = [
  { id: 'ws-main', name: 'TRAE 产研团队直播间演示', roleCount: 5 },
  { id: 'ws-pm', name: '产品经理个人 Agent Team', roleCount: 4 },
  { id: 'ws-ops', name: '用户运营个人 Agent Team', roleCount: 3 },
  { id: 'ws-da', name: '数据分析个人 Agent Team', roleCount: 3 },
];

export const PERSONAL_TASKS: PersonalTask[] = [
  {
    id: 'task-1',
    title: 'W49 核心经营周报与移动端红线排查',
    unread: true,
    updatedLabel: '10 分钟前',
    timeGroup: 'today',
    category: '数据分析',
    summary: 'W49 有效周活 23.3 万（+8.4%），任务完成成功率 87.1%（-1.8pp）触发质量红线，Mobile 端 78.6%（-7.8pp）为唯一显著拖累。',
    messages: [
      {
        id: 'pt-1-u',
        sender: 'user',
        timestamp: '今天 10:15',
        content: '帮我核对一下 W48–W49 的核心经营周报数据，重点标出触发预警红线的指标，并整理一段能直接发到产品群里的结论摘要。',
      },
      {
        id: 'pt-1-a',
        sender: 'agent',
        timestamp: '今天 10:16',
        content:
          '已完成 W48–W49 经营周报与双红线校验。以下是带 Markdown 排版的原始结论（可点右下角测试当前复制行为，对应仓库 Issue #2）：',
        rawMarkdown: `### W49 核心经营周报结论（11/30–12/06）

- **大盘判断**：增长中的局部质量预警，商业化与渗透双升，但 **任务完成成功率 87.1%（-1.8pp）** 触发质量红线。
- **核心亮点**：有效周活 WAU **23.3 万（+8.4%）**、Agent 渗透率 **38.4%（+2.6pp，触发增长预警）**、付费转化率 **4.92%（+0.32pp）**。
- **主因锁定**：分端下钻显示 **Mobile 端任务成功率 78.6%（-7.8pp）** 为唯一显著拖累，对应 12/03 社区反馈的入口加载失败与并发受限。

\`\`\`json
{
  "week": "W49",
  "wau_wan": 23.3,
  "agent_penetration": "38.4%",
  "task_success_rate": "87.1%",
  "mobile_success_rate": "78.6%"
}
\`\`\``,
      },
    ],
  },
  {
    id: 'task-2',
    title: '手机端会话列表折叠与置顶交互方案',
    unread: true,
    updatedLabel: '32 分钟前',
    timeGroup: 'today',
    category: '体验优化',
    summary: '对应 REQ-204（v3.5.0 预计 12-22）：按今天/本周/更早折叠、单条置顶、仅看未读筛选胶囊。',
    messages: [
      {
        id: 'pt-2-u',
        sender: 'user',
        timestamp: '今天 09:42',
        content: '把竞品体验周报里的会话列表折叠方案整理成轻量原型说明，标清楚哪些必须等研发合入主仓。',
      },
      {
        id: 'pt-2-a',
        sender: 'agent',
        timestamp: '今天 09:44',
        content: '已整理完成，当前原型左侧的任务列表即为优化前平铺态，适合直接基于 Issue #1 迭代验证。',
        rawMarkdown: `### 手机端会话列表体验微优化（REQ-204）

- **前端轻量可验证**：按 **今天 / 本周 / 更早** 时间分组折叠、单条会话一键置顶、顶部 **「仅看未读」** 筛选胶囊。
- **必须移交团队研发的 3 个边界**：
  1. 服务端游标分页接口适配折叠分组计数；
  2. 置顶状态跨端持久化（避免换设备丢失）；
  3. 多端已读状态统一口径（防止出现假未读红点）。`,
      },
    ],
  },
  {
    id: 'task-3',
    title: 'TRAE 社区用户反馈 14 条四路分诊',
    unread: true,
    updatedLabel: '1 小时前',
    timeGroup: 'today',
    category: '用户运营',
    summary: '14 条原始社区反馈去重为 11 条：产品咨询 3 条、已修复/已排期 4 条、暂无排期 4 条、需查代码确认 2 处。',
    messages: [
      {
        id: 'pt-3-u',
        sender: 'user',
        timestamp: '今天 09:05',
        content: '帮我对本周社区反馈多维表格做一次去重分诊，并逐条核对需求排期清单。',
      },
      {
        id: 'pt-3-a',
        sender: 'agent',
        timestamp: '今天 09:06',
        content: '14 条原帖已去重归类为 11 条议题，表内缺失字段均严格留空、未做越界承诺。',
        rawMarkdown: `### 社区反馈四路分诊汇总

- **一路 · 产品咨询（3 条）**：快捷键切 Agent（v3.4.20）、合盖云端续跑提醒（v3.4.25）、历史会话搜索（v3.4.22）均已上线，可直接发 1v1 路径指引。
- **二路 · 已修复或已排期（4 条）**：v3.4.30（预计 12-12）、v3.4.31（预计 12-16）、v3.5.0（预计 12-22）。
- **三路 · 暂无排期（4 条）**：跨电脑并发额度、自选模型、两台电脑同步、一键复制纯净摘要。
- **四路 · 需查代码问研发**：\`REQ-305\` 极简小任务直出路由阈值、远程并行拦截上限具体数值。`,
      },
    ],
  },
  {
    id: 'task-4',
    title: '结论卡片一键复制纯净摘要原型设计',
    unread: true,
    updatedLabel: '2 小时前',
    timeGroup: 'today',
    category: '体验优化',
    summary: '对应 REQ-304：分级清洗 Markdown 符号，去除 ** 与 ###，同时保留代码块与结构缩进。',
    messages: [
      {
        id: 'pt-4-u',
        sender: 'user',
        timestamp: '今天 08:20',
        content: '为什么直接把 AI 回复复制到群里总带着一堆 ** 和 ###？帮我设计一个不毁代码块的清洗规则。',
      },
      {
        id: 'pt-4-a',
        sender: 'agent',
        timestamp: '今天 08:21',
        content: '核心原则是「块级分离 + 分级清洗」，绝不能对整段字符串粗暴 replace。',
        rawMarkdown: `### 一键复制纯净摘要清洗规范（REQ-304）

1. 先按 \`\`\` 围栏切分普通文本区与代码块区；
2. 仅对普通文本区去除 **标题井号**、**粗体星号**、行内反引号；
3. **代码块区原样保留**，避免代码缩进与操作符被破坏；
4. 取数源必须使用完整序列化内容而非 DOM 渲染文本，防止流式输出或折叠态下复制残缺。`,
      },
    ],
  },
  {
    id: 'task-5',
    title: 'v3.4.30 社区更新公告草稿与 1v1 回访话术',
    unread: false,
    updatedLabel: '昨天',
    timeGroup: 'week',
    category: '用户运营',
    summary: '面向社区的 v3.4.30 修复公告草稿，只讲用户可感知变化与验证路径。',
    messages: [
      {
        id: 'pt-5-u',
        sender: 'user',
        timestamp: '昨天 18:30',
        content: '把 v3.4.30 已修复的两条反馈整理成一份简洁真诚的社区发版公告草稿。',
      },
      {
        id: 'pt-5-a',
        sender: 'agent',
        timestamp: '昨天 18:31',
        content: '已按「修了什么 + 升级后怎么验证」结构整理好草稿，不含未排期承诺。',
        rawMarkdown: `### TRAE v3.4.30 更新公告（草稿）

- 修复部分场景下点击「我的助理」偶发加载失败的问题，升级后重新进入即可恢复正常展示；
- 优化远程任务状态回传稳定性，减少网络切换时的状态卡顿。`,
      },
    ],
  },
  {
    id: 'task-6',
    title: '竞品体验细节动态周报（第 49 周）拆解',
    unread: false,
    updatedLabel: '昨天',
    timeGroup: 'week',
    category: '竞品洞察',
    summary: '拆解 4 个高频体验微创新，筛选出 2 个低改动门槛高感知项。',
    messages: [],
  },
  {
    id: 'task-7',
    title: '跨电脑并发派发 409 保护契约与自测用例',
    unread: false,
    updatedLabel: '2 天前',
    timeGroup: 'week',
    category: '全栈开发',
    summary: '定义并发上限拦截返回结构与 4 条端到端回归用例。',
    messages: [],
  },
  {
    id: 'task-8',
    title: '有效周活 WAU 统计口径核对与报表缺口说明',
    unread: true,
    updatedLabel: '3 天前',
    timeGroup: 'week',
    category: '数据分析',
    summary: '规范要求剔除无交互误触访问，建议向数据侧确认底层报表落地校验记录。',
    messages: [],
  },
  {
    id: 'task-9',
    title: '移动端可用性回升验收标准（Mobile ≥ 86%）',
    unread: false,
    updatedLabel: '5 天前',
    timeGroup: 'week',
    category: '服务运维',
    summary: 'P0 优先修复移动端入口可用性，设定灰度开关与回滚阈值。',
    messages: [],
  },
  {
    id: 'task-10',
    title: 'TRAE 产研团队工作规范 AGENTS.md 整理',
    unread: false,
    updatedLabel: '12/02',
    timeGroup: 'earlier',
    category: '团队协作',
    summary: '五章标准团队工作规范，严格锁定 5 份只读飞书演示数据源白名单。',
    messages: [],
  },
  {
    id: 'task-11',
    title: '极简小任务直出模式路由阈值调研备忘',
    unread: false,
    updatedLabel: '11/28',
    timeGroup: 'earlier',
    category: '产品评估',
    summary: 'REQ-305 需向研发确认直出触发条件与复杂任务回落策略。',
    messages: [],
  },
  {
    id: 'task-12',
    title: 'W44–W48 历史经营指标基线梳理',
    unread: false,
    updatedLabel: '11/25',
    timeGroup: 'earlier',
    category: '数据分析',
    summary: '五周趋势基线整理，用于校准双预警红线灵敏度。',
    messages: [],
  },
];

export const ARTIFACTS: ArtifactItem[] = [
  {
    id: 'art-da-hub',
    title: 'TRAE 经营周报 · W49 ｜ 自助答疑看板',
    filename: 'trae-w48-w49-executive-dashboard.html',
    category: 'dashboard',
    updatedAt: '01:09',
    authorAgent: '数据分析',
    summary: 'W44–W49 六周趋势、W49 双红线高亮（渗透率 +2.6pp / 成功率 -1.8pp）、分端下钻与三组自助答疑。',
  },
  {
    id: 'art-ops-hub',
    title: 'TRAE 社区反馈分诊台 · Ops Workbench',
    filename: 'trae-ops-feedback-triage-hub.html',
    category: 'workbench',
    updatedAt: '01:06',
    authorAgent: '用户运营',
    summary: '14 条反馈四路分流工作台，命中 12 条需求排期记录，支持一键复制 1v1 话术与 v3.4.30 公告草稿。',
  },
  {
    id: 'art-pm-onepager',
    title: '立项决策一页纸 · 手机端会话列表折叠（轻量版）',
    filename: 'decision-onepager-mobile-session-folding.html',
    category: 'prototype',
    updatedAt: '00:55',
    authorAgent: '产品经理',
    summary: '聚合竞品拆解、数据约束校验、研发 14–23 人天摸底与 3 个核心架构边界的立项一页纸。',
  },
];

export const AGENT_FLOWS: AgentFlowDef[] = [
  {
    id: 'flow-warroom',
    name: '线上质量预警多角色应急闭环',
    triggerType: 'manual',
    triggerLabel: '手动触发',
    shared: true,
    agentsCountExtra: 3,
    agentIds: ['data', 'ops', 'sre', 'dev', 'pm'],
    lastRunLabel: '刚刚演示就绪',
    description:
      '当周报或监控触发质量红线时，并行启动数据分析（指标下钻）与用户运营（社区取证），汇聚至服务运维定 P 级与拆解独立缺陷，再并行派发全栈开发（兼容修复与 409 契约）与用户运营（零越界公告），最终由产品经理汇总输出应急战报。',
    nodes: [
      {
        id: 'n1',
        title: '分支 A · 数据分析校验双红线并下钻分端',
        agentId: 'data',
        agentLabel: '@数据分析',
        stage: 0,
        x: 24,
        y: 34,
        outputSummary: 'W49 渗透率 38.4%（+2.6pp 预警）、成功率 87.1%（-1.8pp 红线），锁定 Mobile 78.6%（-7.8pp）唯一拖累。',
      },
      {
        id: 'n2',
        title: '分支 B · 用户运营合并同源故障帖并核对排期',
        agentId: 'ops',
        agentLabel: '@用户运营',
        stage: 0,
        x: 24,
        y: 138,
        outputSummary: '合并 3 条「打开我的助理失败」同源帖，确认 REQ-201/202 在 v3.4.30（12-12）、REQ-203 在 v3.4.31（12-16）。',
      },
      {
        id: 'n3',
        title: '汇聚定级 · 服务运维定 P 级、拆独立缺陷与止血清单',
        agentId: 'sre',
        agentLabel: '@服务运维',
        stage: 1,
        x: 310,
        y: 86,
        outputSummary: '定级 P1：拆分为 2 个独立缺陷（入口加载鉴权异常 vs 远程并发拦截），明确责任模块 POC 与监控回滚线。',
      },
      {
        id: 'n4',
        title: '分支 C · 全栈开发出兼容修复顺序与 409 契约',
        agentId: 'dev',
        agentLabel: '@全栈开发',
        stage: 2,
        x: 598,
        y: 34,
        outputSummary: '输出向后兼容修复顺序、409 并发拦截响应规范、5 条端到端自测用例与 12 项发版回归清单。',
      },
      {
        id: 'n5',
        title: '分支 D · 用户运营起草 v3.4.30 安抚公告与回访话术',
        agentId: 'ops',
        agentLabel: '@用户运营',
        stage: 2,
        x: 598,
        y: 138,
        outputSummary: '生成 v3.4.30 社区更新公告草稿与 1v1 用户回复，严格对照排期表字段、零越界承诺。',
      },
      {
        id: 'n6',
        title: '终态战报 · 产品经理确认验收边界并生成应急战报',
        agentId: 'pm',
        agentLabel: '@产品经理',
        stage: 3,
        x: 882,
        y: 86,
        outputSummary: '确认验收线 Mobile 成功率 ≥ 86%，汇总全部五角色证据与公告，落地应急战报看板。',
      },
    ],
    edges: [
      { from: 'n1', to: 'n3', label: '指标证据' },
      { from: 'n2', to: 'n3', label: '用户证据' },
      { from: 'n3', to: 'n4', label: '缺陷拆解' },
      { from: 'n3', to: 'n5', label: '定级与排期' },
      { from: 'n4', to: 'n6', label: '修复方案' },
      { from: 'n5', to: 'n6', label: '公告与话术' },
    ],
  },
  {
    id: 'flow-ops-daily',
    name: '社区反馈每日四路分诊与产研联动闭环',
    triggerType: 'scheduled',
    triggerLabel: '每天 09:30',
    scheduleEnabled: true,
    shared: true,
    agentsCountExtra: 1,
    agentIds: ['ops', 'dev', 'pm'],
    lastRunLabel: '每天 09:30 自动巡检',
    description:
      '每天 09:30 自动巡检社区反馈表并与排期清单核对成四路：第 ④ 路需查代码项交全栈开发定技术红线，第 ③ 路未排期诉求交产品经理结合竞品与数据评优先级，最后回流用户运营产出 1v1 回复与社区公告。',
    nodes: [
      {
        id: 'o1',
        title: '四路分诊 · 用户运营分诊 14 条反馈并对齐 12 条排期',
        agentId: 'ops',
        agentLabel: '@用户运营',
        stage: 0,
        x: 40,
        y: 86,
        outputSummary: '14 条原帖去重为 11 条：产品咨询 3、已修复/排期 4、暂无排期 4、需查代码 2。',
      },
      {
        id: 'o2',
        title: '分支 A · 全栈开发查代码厘清技术边界与承诺红线',
        agentId: 'dev',
        agentLabel: '@全栈开发',
        stage: 1,
        x: 360,
        y: 34,
        outputSummary: '明确 REQ-305 直出路由阈值与并发上限属底层配置，对外仅答「暂无排期 / 保护上限动态调整」。',
      },
      {
        id: 'o3',
        title: '分支 B · 产品经理对标竞品与数据评定待排期优先级',
        agentId: 'pm',
        agentLabel: '@产品经理',
        stage: 1,
        x: 360,
        y: 138,
        outputSummary: 'REQ-304 纯净摘要复制列为高感知轻优化优先推原型；REQ-302 自选模型涉计费策略维持「待确认」。',
      },
      {
        id: 'o4',
        title: '汇聚交付 · 用户运营出 1v1 回复清单、公告与闭环看板',
        agentId: 'ops',
        agentLabel: '@用户运营',
        stage: 2,
        x: 690,
        y: 86,
        outputSummary: '合入研发红线与产品优先级，生成 13 条可一键复制回复、v3.4.30 公告草稿与每日闭环看板。',
      },
    ],
    edges: [
      { from: 'o1', to: 'o2', label: '第④路需查代码项' },
      { from: 'o1', to: 'o3', label: '第③路待排期诉求' },
      { from: 'o2', to: 'o4', label: '技术边界与红线' },
      { from: 'o3', to: 'o4', label: '优先级结论' },
    ],
  },
  {
    id: 'flow-prd-review',
    name: '体验微优化立项前多角色并行评审流',
    triggerType: 'manual',
    triggerLabel: '手动触发',
    shared: true,
    agentsCountExtra: 2,
    agentIds: ['pm', 'data', 'dev', 'sre'],
    lastRunLabel: '替代 2 小时需求评审会',
    description:
      '替代传统低效需求评审会：产品经理提交 REQ-204 与 REQ-304 两项轻量体验提案，数分、全栈开发、服务运维三路并行挑刺评审，汇聚回产品经理产出 Go / Conditional-Go / Hold 立项决策一页纸。',
    nodes: [
      {
        id: 'p1',
        title: '提案 · 产品经理提炼 REQ-204 与 REQ-304 并出待决问题',
        agentId: 'pm',
        agentLabel: '@产品经理',
        stage: 0,
        x: 30,
        y: 102,
        outputSummary: '提交两项高感知体验微优化提案：手机端列表折叠置顶（REQ-204）与结论纯净摘要复制（REQ-304）。',
      },
      {
        id: 'p2',
        title: '分支 A · 数据分析校验数据支撑并定义验证漏斗',
        agentId: 'data',
        agentLabel: '@数据分析',
        stage: 1,
        x: 350,
        y: 22,
        outputSummary: '诚实指出移动端留存下滑主因是故障、不强行背书，补齐曝光→折叠/置顶→二次进入与复制→分享漏斗。',
      },
      {
        id: 'p3',
        title: '分支 B · 全栈开发评架构边界、人天与 MVP 裁剪',
        agentId: 'dev',
        agentLabel: '@全栈开发',
        stage: 1,
        x: 350,
        y: 102,
        outputSummary: '评估 14–23 人天（全量）/ 5 人天（前端轻量 MVP），强调复制必须取序列化内容而非 DOM 文本。',
      },
      {
        id: 'p4',
        title: '分支 C · 服务运维评稳定风险、灰度与回滚预案',
        agentId: 'sre',
        agentLabel: '@服务运维',
        stage: 1,
        x: 350,
        y: 182,
        outputSummary: '建议按 5%→20%→100% 灰度放量，列表分组接口超时 > 800ms 自动降级回平铺列表。',
      },
      {
        id: 'p5',
        title: '汇聚拍板 · 产品经理出 Go / Conditional-Go / Hold 结论',
        agentId: 'pm',
        agentLabel: '@产品经理',
        stage: 2,
        x: 680,
        y: 102,
        outputSummary: '结论：REQ-204 按 v3.5.0（12-22）Go；REQ-304 补齐埋点后 Conditional-Go，生成立项一页纸。',
      },
    ],
    edges: [
      { from: 'p1', to: 'p2', label: '两项轻量提案' },
      { from: 'p1', to: 'p3', label: '两项轻量提案' },
      { from: 'p1', to: 'p4', label: '两项轻量提案' },
      { from: 'p2', to: 'p5', label: '数据支撑与漏斗' },
      { from: 'p3', to: 'p5', label: '人天与 MVP' },
      { from: 'p4', to: 'p5', label: '风险与预案' },
    ],
  },
];

export const TEAM_AGENTS: TeamAgent[] = [
  {
    id: 'assistant',
    name: '团队助理',
    subtitle: '跟进你的所有任务',
    isSuper: true,
    accentColor: '#32f08c',
    badgeStyle: 'assistant',
    lastPreview: '三条 Agent Flow 与场景 Skill 均已就绪，随时 @ 调用。',
    lastTime: '02:10',
    roleDescription:
      '团队背景：TRAE 产品研发与运营团队，核心关注「产品迭代 + 用户反馈闭环 + 数据监控复盘」。负责拆解跨角色需求并派给对应职能 Agent，汇总结论、证据与待办；严格只读团队工作规范白名单数据源。',
    plugins: ['飞书'],
    skills: [
      {
        name: 'ops-feedback-cross-role-loop',
        desc: '串联用户运营、全栈开发与产品经理完成社区反馈四路分诊与产研联动闭环。',
      },
      {
        name: 'data-weekly-redline-warroom',
        desc: '串联数据分析、用户运营、服务运维与全栈开发完成周报双红线预警应急闭环。',
      },
    ],
    knowledgeBases: [
      { name: 'TRAE 社区用户反馈（直播演示版）', tag: '多维表格' },
      { name: 'TRAE 产品需求排期与历史清单（演示版）', tag: '多维表格' },
      { name: 'TRAE 竞品体验细节动态周报（演示版）', tag: '云文档' },
      { name: 'TRAE 核心经营周报数据（脱敏演示版）', tag: '多维表格' },
      { name: 'TRAE 核心业务指标口径与周报分析规范', tag: '云文档' },
    ],
    recentTasks: [
      { title: '经营周报可视化看板', status: 'done' },
      { title: '反馈分诊工作台网页', status: 'done' },
      { title: '生成立项决策一页纸', status: 'done' },
      { title: '运营→研发→产品三方联动', status: 'done' },
    ],
    artifactIds: ['art-da-hub', 'art-ops-hub', 'art-pm-onepager'],
    messages: [
      {
        id: 'ta-1',
        sender: 'user',
        timestamp: '01:02',
        content: '把本周经营周报可视化看板与社区反馈四路分诊台并行生成出来，顺便按团队规范锁定 5 份脱敏白名单数据源。',
      },
      {
        id: 'ta-2',
        sender: 'agent',
        timestamp: '01:09',
        dispatches: [
          { agentName: '用户运营', taskTitle: '反馈分诊工作台网页', status: 'done' },
          { agentName: '数据分析', taskTitle: '经营周报可视化看板', status: 'done' },
        ],
        content:
          '两个投屏看板都已生成完毕并落入产物空间。W49 经营周报标红了 Agent 渗透率（+2.6pp）与任务完成成功率（-1.8pp）双红线；社区分诊台完成 14 条帖子四路分流并全部命中排期记录。',
        rawMarkdown: `### 本周双看板交付结论

- **经营周报看板**：六周趋势 + W49 双红线高亮 + W48/W49 分端下钻 + 3 组预置问答秒答（带口径与缺口说明）。
- **社区分诊工作台**：14 条原帖四路分流（咨询 3 / 已排期 6 / 待排期 3 / 需查代码 2），附一键复制话术与 v3.4.30 公告草稿。`,
        artifactRefId: 'art-da-hub',
      },
      {
        id: 'ta-3',
        sender: 'agent',
        timestamp: '02:03',
        content:
          '另外三条跨角色 Agent Flow 均已在列表建好（应急闭环、每日 09:30 反馈分诊、体验微优化立项前并行评审）。你可以直接在左侧点开 Agent Flow 查看拓扑图并点击运行体验。',
        flowRefId: 'flow-prd-review',
      },
    ],
  },
  {
    id: 'ops',
    name: '用户运营',
    subtitle: '用户反馈闭环与社区沟通',
    accentColor: '#38bdf8',
    badgeStyle: 'ops',
    lastPreview: '14 条社区反馈已去重分诊为 11 条，四路核对完毕。',
    lastTime: '01:06',
    roleDescription:
      '负责 TRAE 社区海量用户反馈巡检：批量去重归类、逐条比对《产品需求排期与历史清单》完成四路分流，输出 1v1 回复与社区更新公告；严禁编造表外排期或做越界承诺。',
    plugins: ['飞书'],
    skills: [
      { name: 'ops-4way-roadmap-triage', desc: '社区反馈对齐排期表严格四路分流与零越界画饼。' },
      { name: 'community-feedback-triage', desc: '同源问题智能去重合并与紧急度初筛分级。' },
      { name: 'release-notes-and-user-followup', desc: '批量产出社区发版公告草稿与 1v1 回访话术。' },
    ],
    knowledgeBases: [
      { name: 'TRAE 社区用户反馈（直播演示版）', tag: '多维表格' },
      { name: 'TRAE 产品需求排期与历史清单（演示版）', tag: '多维表格' },
    ],
    recentTasks: [
      { title: '确认三四两路分流', status: 'done' },
      { title: '反馈分诊工作台网页', status: 'done' },
    ],
    artifactIds: ['art-ops-hub'],
    messages: [
      {
        id: 'ops-1',
        sender: 'user',
        timestamp: '01:01',
        content: '有用户追问「手机端任务列表太长什么时候优化」和「极简小任务直接回答什么时候支持」，帮我对照排期表给准话。',
      },
      {
        id: 'ops-2',
        sender: 'agent',
        timestamp: '01:02',
        content: '已逐条对照《产品需求排期与历史清单》，两问结论边界分明：',
        rawMarkdown: `### 排期核对结论

- **手机端任务列表太长（REQ-204）**：状态「已排期开发中」，目标版本 **v3.5.0**，预计 **2026-12-22** 上线。一期覆盖按时间折叠、置顶与仅看未读；表内未写明灰度节奏，对外勿说死。
- **极简小任务直接回答（REQ-305）**：状态「需查代码确认」，**暂无排期**。需转团队「全栈开发」核实直出路由阈值与降级规则，对外统一答「暂无排期」。`,
        artifactRefId: 'art-ops-hub',
      },
    ],
  },
  {
    id: 'data',
    name: '数据分析',
    subtitle: '经营周报与红线归因',
    accentColor: '#a78bfa',
    badgeStyle: 'data',
    lastPreview: 'W49 商业化转化率 4.92%，Mobile 端成功率 -7.8pp 触红线。',
    lastTime: '01:09',
    roleDescription:
      '按《核心业务指标口径与周报分析规范》输出标准四段式产品与商业化周报，校验双预警红线，下钻分端贡献度，承接老板/产品/运营高频查数，并显式标注置信度与数据缺口。',
    plugins: ['飞书'],
    skills: [
      { name: 'weekly-report-4part-builder', desc: '标准四段式周报生成、双预警红线校验与大屏 HTML 输出。' },
      { name: 'metric-anomaly-attribution', desc: '分端下钻拆解并交叉社区反馈定位异常主因。' },
      { name: 'metric-caliber-faq-guard', desc: '高频临时查数白话秒答、强制引口径与缺口声明。' },
    ],
    knowledgeBases: [
      { name: 'TRAE 核心业务指标口径与周报分析规范', tag: '云文档' },
      { name: 'TRAE 核心经营周报数据（脱敏演示版）', tag: '多维表格' },
      { name: 'TRAE 社区用户反馈（直播演示版）', tag: '多维表格' },
    ],
    recentTasks: [
      { title: '经营周报可视化看板', status: 'done' },
      { title: 'W49 查数与口径核对', status: 'done' },
    ],
    artifactIds: ['art-da-hub'],
    messages: [
      {
        id: 'da-1',
        sender: 'user',
        timestamp: '01:06',
        content: '老板问 W49 商业化付费转化率和 Pro 续费率表现怎么样？顺便确认有效 WAU 口径有没有剔除误触访问。',
      },
      {
        id: 'da-2',
        sender: 'agent',
        timestamp: '01:07',
        content: '已核对脱敏周报与口径规范，以下段落可直接转发老板，并附带一处报表层缺口提醒：',
        rawMarkdown: `### 可直接转发老板

「W49（11/30–12/06）商业化付费转化率 **4.92%**（W48 4.60%，+0.32pp），Pro 次月续费率 **79.4%**（W48 78.9%，+0.5pp），收入侧平稳偏强。同周需重点关注任务完成成功率 **87.1%（-1.8pp）** 已触质量红线，主要拖累在 Mobile 端。」

- **口径核查提醒**：规范明文要求剔除「仅打开未交互的误触访问」，但当前脱敏周报表仅标注字段名、缺少落地校验记录，建议向数仓侧二次确认。`,
        artifactRefId: 'art-da-hub',
      },
    ],
  },
  {
    id: 'pm',
    name: '产品经理',
    subtitle: '需求优先级与体验微优化',
    accentColor: '#fbbf24',
    badgeStyle: 'pm',
    lastPreview: 'REQ-304 纯净摘要列高优推进，REQ-302 自选模型标记待确认。',
    lastTime: '00:55',
    unread: true,
    roleDescription:
      '交叉评估竞品体验微创新、社区原声反馈与业务数据约束，界定高感知体验优化优先级与立项范围，涉及商业化或重策略取舍显式标为「待确认」交真人拍板。',
    plugins: ['飞书'],
    skills: [
      { name: 'competitor-ux-teardown', desc: '拆解竞品体验微创新触发路径与避坑点。' },
      { name: 'ux-priority-and-backlog-sync', desc: '对齐需求排期清单并区分体验轻优化与重策略项。' },
      { name: 'feedback-priority-skill', desc: '按影响面、频次与改动成本量化评估反馈优先级。' },
    ],
    knowledgeBases: [
      { name: 'TRAE 竞品体验细节动态周报（演示版）', tag: '云文档' },
      { name: 'TRAE 产品需求排期与历史清单（演示版）', tag: '多维表格' },
      { name: 'TRAE 社区用户反馈（直播演示版）', tag: '多维表格' },
    ],
    recentTasks: [
      { title: '生成立项决策一页纸', status: 'done' },
      { title: '第③路优先级判定', status: 'done' },
    ],
    artifactIds: ['art-pm-onepager'],
    messages: [
      {
        id: 'pm-1',
        sender: 'agent',
        timestamp: '00:55',
        content: '已完成两条高讨论度反馈的优先级判定与策略边界标注：',
        rawMarkdown: `### 体验微优化优先级判定

- **建议推进｜REQ-304 结论卡片一键复制纯净摘要**：纯前端为主、高频强感知，可直接在当前 1:1 前端原型仓迭代验证。
- **待确认｜REQ-302 自选模型（策略项不拍板）**：影响面与频次高，但牵涉模型开放策略与商业化计费边界，按规范标记「待确认」交真人决策。`,
        artifactRefId: 'art-pm-onepager',
      },
    ],
  },
  {
    id: 'dev',
    name: '全栈开发',
    subtitle: '架构摸底、契约与前端迭代',
    accentColor: '#34d399',
    badgeStyle: 'dev',
    lastPreview: '已完成 409 并发保护契约、端到端自测用例与架构边界摸底。',
    lastTime: '00:52',
    roleDescription:
      '承接产品方案与线上缺陷拆分，输出清晰的前后端接口契约、并发保护规则、工作量评估区间与可执行的端到端自测用例；支持基于原型仓快速迭代前端体验细节。',
    plugins: ['GitHub'],
    skills: [
      { name: 'frontend-backend-integration', desc: '前后端接口契约、向后兼容修复顺序与 E2E 用例输出。' },
    ],
    knowledgeBases: [
      { name: 'trae-work-web-replica（原型代码仓）', tag: 'GitHub' },
    ],
    recentTasks: [
      { title: '第④路技术边界核实', status: 'done' },
      { title: '摸底会话折叠改动边界', status: 'done' },
    ],
    artifactIds: [],
    messages: [
      {
        id: 'dev-1',
        sender: 'agent',
        timestamp: '00:52',
        content: '手机端会话折叠与跨端置顶的核心技术边界及 4 条端到端自测用例已整理完毕：',
        rawMarkdown: `### 核心工程边界与自测用例

- **服务端游标分页**：分组计数必须由列表接口返回，避免前端截断导致计数失真。
- **并发拦截契约**：超限时返回 \`HTTP 409\` + \`retry_after_sec\` 与当前活跃任务列表，客户端显式提示而非静默失败。
- **纯净复制取数**：必须读取完整消息序列化文本而非 DOM \`innerText\`，防止流式输出或折叠态丢字。`,
      },
    ],
  },
  {
    id: 'sre',
    name: '服务运维',
    subtitle: '故障定级、根因拆解与灰度预案',
    accentColor: '#f87171',
    badgeStyle: 'sre',
    lastPreview: 'H1（高置信 60%）：远程派发/配额网关策略拦截与入口鉴权异常。',
    lastTime: '00:50',
    unread: true,
    roleDescription:
      '面对指标红线与线上异常，交叉比对分端指标与社区原声，输出 P 级严重度、独立缺陷拆分、高置信根因假设、责任模块 POC 以及灰度/降级/回滚止血清单。',
    plugins: ['飞书'],
    skills: [
      { name: 'incident-triage-root-cause', desc: '四步故障定级、根因假设置信度评估与回滚预案生成。' },
    ],
    knowledgeBases: [
      { name: 'TRAE 核心经营周报数据（脱敏演示版）', tag: '多维表格' },
    ],
    recentTasks: [
      { title: 'W49 线上异常四步排查', status: 'done' },
    ],
    artifactIds: [],
    messages: [
      {
        id: 'sre-1',
        sender: 'agent',
        timestamp: '00:50',
        content: 'W49 移动端任务成功率 -7.8pp 异常四步排查结论如下：',
        rawMarkdown: `### 根因判断与责任模块（POC）

- **严重定级**：P1（影响移动端核心任务主链路，触发 -1.0pp 质量红线）。
- **缺陷拆分**：独立拆出「我的助理入口鉴权加载失败」与「跨端并行派发配额 409 拦截」两个问题，避免混修掩盖根因。
- **验收与回滚**：发布后按 5% → 20% → 100% 灰度放量，Mobile 成功率恢复至 ≥ 86% 视为止血达标。`,
      },
    ],
  },
];
