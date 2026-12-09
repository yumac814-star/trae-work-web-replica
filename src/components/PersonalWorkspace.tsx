import React, { useState } from 'react';
import {
  ArrowUp,
  AudioLines,
  BookOpen,
  Check,
  ChevronDown,
  Clock,
  Code2,
  Copy,
  FileCode2,
  FolderOpen,
  Gamepad2,
  GitBranch,
  Globe,
  LayoutGrid,
  ListFilter,
  Mic,
  Plus,
  Rocket,
  Smartphone,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { PersonalTask } from '../types';

interface Props {
  tasks: PersonalTask[];
  activeTaskId: string | null;
  onSelectTask: (id: string | null) => void;
  onCreateTask: (prompt: string) => void;
  onShowToast: (msg: string) => void;
  searchQuery: string;
}

export const PersonalSidebarContent: React.FC<{
  tasks: PersonalTask[];
  activeTaskId: string | null;
  onSelectTask: (id: string | null) => void;
  onShowToast: (msg: string) => void;
  searchQuery: string;
}> = ({ tasks, activeTaskId, onSelectTask, onShowToast, searchQuery }) => {
  const filtered = searchQuery.trim()
    ? tasks.filter((t) => t.title.toLowerCase().includes(searchQuery.trim().toLowerCase()))
    : tasks;

  return (
    <div className="sidebar-scroll">
      <button
        className={`nav-item ${activeTaskId === null ? 'active' : ''}`}
        onClick={() => onSelectTask(null)}
      >
        <Sparkles size={15} />
        <span>新建任务</span>
        <span className="nav-shortcut">⌘⌃N</span>
      </button>
      <button className="nav-item" onClick={() => onShowToast('插件市场：已连接飞书与 GitHub 演示插件')}>
        <LayoutGrid size={15} />
        <span>插件市场</span>
      </button>
      <button className="nav-item" onClick={() => onShowToast('自动化任务：可切至「团队 → Agent Flow」体验多角色编排流')}>
        <Clock size={15} />
        <span>自动化</span>
      </button>
      <button className="nav-item" onClick={() => onShowToast('模板库：已预置产研周报、社区分诊与体验原型模板')}>
        <BookOpen size={15} />
        <span>模板库</span>
      </button>
      <button className="nav-item" onClick={() => onShowToast('我的产物：可切至「团队 → 产物空间」浏览交互式网页看板')}>
        <FolderOpen size={15} />
        <span>我的产物</span>
      </button>
      <button className="nav-item" onClick={() => onShowToast('我的站点：当前演示原型支持一键静态部署')}>
        <Globe size={15} />
        <span>我的站点</span>
        <span className="nav-badge-green">限免</span>
      </button>

      {/*
        DEMO EXTENSION POINT (Issue #1 / REQ-204):
        当前为平铺长列表，适合现场演示迭代为「按今天/本周/更早折叠分组 + 单条置顶 + 仅看未读筛选胶囊」
      */}
      <div className="sidebar-section-header">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          任务列表 <ChevronDown size={13} />
        </span>
        <button
          className="icon-btn"
          style={{ width: 22, height: 22 }}
          title="筛选（待迭代支持仅看未读，见 Issue #1）"
          onClick={() => onShowToast('提示：当前列表为平铺态，可按 Issue #1 现场迭代折叠、置顶与仅看未读')}
        >
          <ListFilter size={13} />
        </button>
      </div>

      <div>
        {filtered.map((task) => (
          <button
            key={task.id}
            className={`task-row ${activeTaskId === task.id ? 'active' : ''}`}
            onClick={() => onSelectTask(task.id)}
            title={task.title}
          >
            <span className="task-row-title">{task.title}</span>
            {task.unread && <span className="unread-dot" aria-label="未读" />}
          </button>
        ))}
      </div>
    </div>
  );
};

export const PersonalMainStage: React.FC<Props> = ({
  tasks,
  activeTaskId,
  onCreateTask,
  onShowToast,
}) => {
  const [heroPrompt, setHeroPrompt] = useState('');
  const [selectedRepo, setSelectedRepo] = useState('yumac814-star/trae-work-web-replica');
  const [repoMenuOpen, setRepoMenuOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [followUp, setFollowUp] = useState('');

  const activeTask = tasks.find((t) => t.id === activeTaskId) || null;

  const handleSubmitHero = () => {
    const trimmed = heroPrompt.trim();
    if (!trimmed) {
      onShowToast('请输入任务描述，或点击下方快捷场景开始体验');
      return;
    }
    onCreateTask(trimmed);
    setHeroPrompt('');
  };

  // DEMO EXTENSION POINT (Issue #2 / REQ-304):
  // 当前直接复制原始 Markdown（含 ** 与 ###），适合现场演示迭代为「分级清洗纯净摘要且保留代码块」
  const handleCopyMarkdown = (msgId: string, rawText: string) => {
    navigator.clipboard?.writeText(rawText).catch(() => {});
    setCopiedId(msgId);
    onShowToast('已复制原始 Markdown（含 ** / ###，可按 Issue #2 迭代为纯净摘要复制）');
    setTimeout(() => setCopiedId(null), 1800);
  };

  if (!activeTask) {
    return (
      <div className="personal-home">
        <h1 className="hero-title">Build with TRAE</h1>

        <div className="hero-composer">
          <textarea
            className="hero-textarea"
            placeholder="@ 添加上下文，/ 使用命令和技能"
            value={heroPrompt}
            onChange={(e) => setHeroPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmitHero();
              }
            }}
          />

          <div className="hero-toolbar">
            <div className="toolbar-left">
              <button
                className="icon-btn"
                title="添加附件或上下文"
                onClick={() => onShowToast('已关联脱敏飞书演示数据源与当前原型仓')}
              >
                <Plus size={16} />
              </button>
              <div className="plugin-stack" title="已挂载工具：一键部署 / 代码审查 / 飞书">
                <Rocket size={13} color="#60a5fa" />
                <Code2 size={13} color="#f4f4f5" />
                <Sparkles size={13} color="#32f08c" />
              </div>
            </div>

            <div className="toolbar-right">
              <span className="auto-pill" title="智能路由（演示环境固定为 Auto）">
                Auto <ChevronDown size={13} />
              </span>
              <button className="icon-btn" title="语音输入">
                <Mic size={15} />
              </button>
              <button
                className="send-green-btn"
                onClick={handleSubmitHero}
                title={heroPrompt.trim() ? '发送任务' : '开始对话'}
              >
                {heroPrompt.trim() ? <ArrowUp size={16} strokeWidth={2.5} /> : <AudioLines size={16} />}
              </button>
            </div>
          </div>

          <div className="hero-repo-bar" style={{ position: 'relative' }}>
            <button
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                fontSize: 12.5,
                color: 'var(--text-secondary)',
              }}
              onClick={() => setRepoMenuOpen((v) => !v)}
            >
              <GitBranch size={14} />
              <span>{selectedRepo || '选择仓库（可选）'}</span>
              <ChevronDown size={13} />
            </button>
            <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>1:1 前端原型演示仓</span>

            {repoMenuOpen && (
              <div className="dropdown-menu" style={{ top: 'auto', bottom: 'calc(100% + 6px)', left: 12, width: 290 }}>
                {['yumac814-star/trae-work-web-replica', '不关联仓库（纯对话任务）'].map((r) => (
                  <button
                    key={r}
                    className={`dropdown-item ${selectedRepo === r ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedRepo(r.startsWith('不关联') ? '' : r);
                      setRepoMenuOpen(false);
                    }}
                  >
                    <span>{r}</span>
                    {selectedRepo === r && <Check size={14} color="var(--brand-green)" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="quick-chips">
          {[
            { icon: <Smartphone size={14} />, label: '应用开发', prompt: '基于当前原型仓给左侧任务列表加上按今天/本周/更早折叠、一键置顶与仅看未读筛选（Issue #1）' },
            { icon: <FileCode2 size={14} />, label: '项目理解', prompt: '梳理当前 work.trae.cn 前端原型仓的组件结构与扩展点' },
            { icon: <Gamepad2 size={14} />, label: '游戏创意', prompt: '给结论卡片加上一键复制纯净摘要（去 ** 与 ### 且保留代码块，Issue #2）' },
            { icon: <Wrench size={14} />, label: '工具脚本', prompt: '生成 W49 核心经营周报脱敏指标与双红线校验脚本' },
          ].map((chip) => (
            <button
              key={chip.label}
              className="quick-chip"
              onClick={() => setHeroPrompt(chip.prompt)}
            >
              {chip.icon}
              <span>{chip.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const messages =
    activeTask.messages.length > 0
      ? activeTask.messages
      : [
          {
            id: `${activeTask.id}-default`,
            sender: 'agent' as const,
            timestamp: activeTask.updatedLabel,
            content: activeTask.summary,
            rawMarkdown: `### ${activeTask.title}\n\n- **摘要结论**：${activeTask.summary}\n- **状态**：已归档至个人工作台（脱敏演示数据）。`,
          },
        ];

  return (
    <div className="chat-pane">
      <div className="floating-agent-pill-wrap">
        <div className="floating-agent-pill">
          <Sparkles size={14} color="var(--brand-green)" />
          <span style={{ fontWeight: 500, fontSize: 13 }}>{activeTask.title}</span>
          <span
            style={{
              fontSize: 11,
              padding: '1px 7px',
              borderRadius: 99,
              background: 'var(--bg-elevated)',
              color: 'var(--text-secondary)',
            }}
          >
            {activeTask.category}
          </span>
        </div>
      </div>

      <div className="chat-scroll">
        {messages.map((m) => (
          <div key={m.id} className={`msg-row ${m.sender}`}>
            <span className="msg-time">{m.timestamp}</span>
            <div className={`msg-bubble ${m.sender}`}>
              <div style={{ whiteSpace: 'pre-wrap' }}>{m.content}</div>
              {m.rawMarkdown && (
                <div
                  style={{
                    marginTop: 10,
                    padding: '12px 14px',
                    borderRadius: 10,
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                    fontSize: 12.5,
                    whiteSpace: 'pre-wrap',
                    color: 'var(--text-primary)',
                  }}
                >
                  {m.rawMarkdown}
                  <div className="conclusion-copy-bar">
                    <span>原始 Markdown 结论块（适合按 Issue #2 迭代一键复制纯净摘要）</span>
                    <button
                      className="copy-action-btn"
                      onClick={() => handleCopyMarkdown(m.id, m.rawMarkdown!)}
                    >
                      {copiedId === m.id ? <Check size={13} color="var(--brand-green)" /> : <Copy size={13} />}
                      <span>{copiedId === m.id ? '已复制' : '复制'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="chat-composer-wrap">
        <div className="chat-composer">
          <Plus size={16} color="var(--text-secondary)" />
          <input
            className="chat-input"
            placeholder="继续追问或下发原型修改指令..."
            value={followUp}
            onChange={(e) => setFollowUp(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && followUp.trim()) {
                onShowToast(`已收到跟进指令：「${followUp.trim().slice(0, 24)}…」`);
                setFollowUp('');
              }
            }}
          />
          <button
            className="send-green-btn"
            style={{ width: 28, height: 28 }}
            onClick={() => {
              if (followUp.trim()) {
                onShowToast(`已收到跟进指令：「${followUp.trim().slice(0, 24)}…」`);
                setFollowUp('');
              }
            }}
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};
