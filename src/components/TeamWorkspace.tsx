import React, { useState } from 'react';
import {
  ArrowUp,
  BookMarked,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  FileCode2,
  FolderOpen,
  GitBranch,
  Link2,
  ListTodo,
  Mic,
  Plus,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { AgentFlowDef, ArtifactItem, TeamAgent, TeamSection } from '../types';
import { AgentAvatar } from './AgentAvatar';

export const TeamSidebarContent: React.FC<{
  section: TeamSection;
  onSelectSection: (s: TeamSection) => void;
  agents: TeamAgent[];
  activeAgentId: string;
  onSelectAgent: (id: string) => void;
  onShowToast: (msg: string) => void;
}> = ({ section, onSelectSection, agents, activeAgentId, onSelectAgent, onShowToast }) => {
  const assistant = agents.find((a) => a.isSuper);
  const members = agents.filter((a) => !a.isSuper);

  return (
    <div className="sidebar-scroll">
      <button
        className={`nav-item ${section === 'tasks' ? 'active' : ''}`}
        onClick={() => onSelectSection('tasks')}
      >
        <ListTodo size={15} />
        <span>任务总览</span>
      </button>
      <button
        className={`nav-item ${section === 'artifacts' ? 'active' : ''}`}
        onClick={() => onSelectSection('artifacts')}
      >
        <FolderOpen size={15} />
        <span>产物空间</span>
      </button>
      <button
        className={`nav-item ${section === 'flow' ? 'active' : ''}`}
        onClick={() => onSelectSection('flow')}
      >
        <GitBranch size={15} />
        <span>Agent Flow</span>
      </button>

      {assistant && (
        <>
          <div className="sidebar-section-header">
            <span>置顶</span>
          </div>
          <button
            className={`agent-row ${section === 'chat' && activeAgentId === assistant.id ? 'active' : ''}`}
            onClick={() => {
              onSelectAgent(assistant.id);
              onSelectSection('chat');
            }}
          >
            <AgentAvatar styleType={assistant.badgeStyle} size={32} accentColor={assistant.accentColor} />
            <div className="agent-row-body">
              <div className="agent-row-top">
                <span className="agent-row-name">
                  {assistant.name}
                  <span className="super-tag">Super Agent</span>
                </span>
                <span className="agent-row-time">{assistant.lastTime}</span>
              </div>
              <div className="agent-row-preview">{assistant.lastPreview}</div>
            </div>
          </button>
        </>
      )}

      <div className="sidebar-section-header">
        <span>Agent 团队</span>
        <button
          className="icon-btn"
          style={{ width: 22, height: 22 }}
          title="创建新职能 Agent"
          onClick={() => onShowToast('当前演示团队已配齐 5 个核心产研职能 Agent')}
        >
          <Plus size={13} />
        </button>
      </div>

      {members.map((ag) => (
        <button
          key={ag.id}
          className={`agent-row ${section === 'chat' && activeAgentId === ag.id ? 'active' : ''}`}
          onClick={() => {
            onSelectAgent(ag.id);
            onSelectSection('chat');
          }}
        >
          <AgentAvatar styleType={ag.badgeStyle} size={32} accentColor={ag.accentColor} />
          <div className="agent-row-body">
            <div className="agent-row-top">
              <span className="agent-row-name">{ag.name}</span>
              <span className="agent-row-time">{ag.lastTime}</span>
            </div>
            <div className="agent-row-preview">{ag.lastPreview}</div>
          </div>
          {ag.unread && <span className="unread-dot" style={{ marginTop: 6 }} />}
        </button>
      ))}
    </div>
  );
};

interface TeamChatProps {
  teamName: string;
  agent: TeamAgent;
  allAgents: TeamAgent[];
  flows: AgentFlowDef[];
  artifacts: ArtifactItem[];
  onSendMessage: (agentId: string, text: string) => void;
  onOpenArtifact: (artifactId: string) => void;
  onOpenFlow: (flowId: string) => void;
  onShowToast: (msg: string) => void;
}

export const TeamChatWithWorkbench: React.FC<TeamChatProps> = ({
  teamName,
  agent,
  allAgents,
  flows,
  artifacts,
  onSendMessage,
  onOpenArtifact,
  onOpenFlow,
  onShowToast,
}) => {
  const [wbTab, setWbTab] = useState<'details' | 'config'>('details');
  const [inputVal, setInputVal] = useState('');
  const [mentionOpen, setMentionOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const artifactMap = Object.fromEntries(artifacts.map((a) => [a.id, a]));
  const flowMap = Object.fromEntries(flows.map((f) => [f.id, f]));

  const handleSend = () => {
    const t = inputVal.trim();
    if (!t) return;
    onSendMessage(agent.id, t);
    setInputVal('');
    setMentionOpen(false);
  };

  const handleCopy = (id: string, raw: string) => {
    navigator.clipboard?.writeText(raw).catch(() => {});
    setCopiedId(id);
    onShowToast('已复制原始 Markdown 内容（可按 Issue #2 迭代纯净摘要复制）');
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <>
      {/* Center Chat Pane */}
      <div className="chat-pane">
        <div className="floating-agent-pill-wrap">
          <div className="floating-agent-pill">
            <AgentAvatar styleType={agent.badgeStyle} size={26} accentColor={agent.accentColor} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.2 }}>{agent.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{agent.subtitle}</div>
            </div>
          </div>
        </div>

        <div className="chat-scroll">
          {agent.messages.map((m) => {
            const art = m.artifactRefId ? artifactMap[m.artifactRefId] : null;
            const flow = m.flowRefId ? flowMap[m.flowRefId] : null;
            return (
              <div key={m.id} className={`msg-row ${m.sender}`}>
                <span className="msg-time">{m.timestamp}</span>
                <div className={`msg-bubble ${m.sender}`}>
                  {m.dispatches && m.dispatches.length > 0 && (
                    <div className="dispatch-bar">
                      {m.dispatches.map((d, idx) => (
                        <span key={idx} className="dispatch-pill">
                          <CheckCircle2 size={12} color="var(--brand-green)" />
                          <strong style={{ color: 'var(--text-primary)' }}>{d.agentName}</strong>
                          <span>: {d.taskTitle}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  <div style={{ whiteSpace: 'pre-wrap' }}>{m.content}</div>

                  {m.rawMarkdown && (
                    <div
                      style={{
                        marginTop: 10,
                        padding: '11px 13px',
                        borderRadius: 10,
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-subtle)',
                        fontSize: 12.5,
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {m.rawMarkdown}
                      <div className="conclusion-copy-bar">
                        <span>原始 Markdown</span>
                        <button className="copy-action-btn" onClick={() => handleCopy(m.id, m.rawMarkdown!)}>
                          {copiedId === m.id ? <Check size={12} color="var(--brand-green)" /> : <Copy size={12} />}
                          <span>{copiedId === m.id ? '已复制' : '复制'}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {art && (
                    <div className="artifact-inline-card" onClick={() => onOpenArtifact(art.id)}>
                      <div className="artifact-inline-header">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                          <FileCode2 size={14} color="var(--brand-blue)" />
                          {art.filename}
                        </span>
                        <span style={{ fontSize: 11.5, color: 'var(--brand-green)' }}>打开预览 →</span>
                      </div>
                      <div className="artifact-inline-preview">
                        <div style={{ fontSize: 11, color: '#94a3b8' }}>TRAE · INTERACTIVE ARTIFACT</div>
                        <div style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }}>{art.title}</div>
                        <div style={{ fontSize: 12, color: '#cbd5e1', marginTop: 6 }}>{art.summary}</div>
                      </div>
                    </div>
                  )}

                  {flow && (
                    <div
                      className="artifact-inline-card"
                      onClick={() => onOpenFlow(flow.id)}
                      style={{ marginTop: 12 }}
                    >
                      <div className="artifact-inline-header">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                          <GitBranch size={14} color="var(--brand-green)" />
                          Agent Flow · {flow.name}
                        </span>
                        <span style={{ fontSize: 11.5, color: 'var(--brand-green)' }}>打开画布并试跑 →</span>
                      </div>
                      <div style={{ padding: '12px 14px', fontSize: 12, color: 'var(--text-secondary)' }}>
                        {flow.nodes.length} 个节点 · {flow.edges.length} 条数据边 · {flow.triggerLabel}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Composer with @ Mention Popup */}
        <div className="chat-composer-wrap">
          {mentionOpen && (
            <div className="mention-popover">
              <div className="mention-group-label">Agent Flow</div>
              {flows.map((f) => (
                <button
                  key={f.id}
                  className="dropdown-item"
                  onClick={() => {
                    setInputVal((v) => `${v.replace(/@$/, '')}@${f.name} `);
                    setMentionOpen(false);
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <GitBranch size={13} color="var(--brand-green)" />
                    {f.name}
                  </span>
                </button>
              ))}
              <div className="mention-group-label">调用 Agent</div>
              {allAgents
                .filter((a) => !a.isSuper)
                .map((a) => (
                  <button
                    key={a.id}
                    className="dropdown-item"
                    onClick={() => {
                      setInputVal((v) => `${v.replace(/@$/, '')}@${a.name} `);
                      setMentionOpen(false);
                    }}
                  >
                    <span>@{a.name}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{a.subtitle}</span>
                  </button>
                ))}
            </div>
          )}

          <div className="chat-composer">
            <button
              className="icon-btn"
              style={{ width: 28, height: 28 }}
              title="引用 Agent Flow 或职能 Agent"
              onClick={() => setMentionOpen((o) => !o)}
            >
              <Plus size={16} />
            </button>
            <input
              className="chat-input"
              placeholder="想做什么事，直接告诉我（输入 @ 可引用 Agent Flow 或角色）"
              value={inputVal}
              onChange={(e) => {
                setInputVal(e.target.value);
                if (e.target.value.endsWith('@')) setMentionOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSend();
                } else if (e.key === 'Escape') {
                  setMentionOpen(false);
                }
              }}
            />
            <button className="icon-btn" style={{ width: 28, height: 28 }} title="语音输入">
              <Mic size={15} />
            </button>
            <button
              className="send-green-btn"
              style={{ width: 28, height: 28 }}
              onClick={handleSend}
              title="发送"
            >
              <ArrowUp size={15} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Right Workbench Panel (Lanyard ID Badge + Details/Config) */}
      <aside className="workbench-pane">
        <div className="workbench-header">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <Sparkles size={14} color="var(--brand-green)" />
            {agent.name}的工作台
          </span>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Auto</span>
        </div>

        <div className="workbench-scroll">
          {/* Hanging Physical ID Badge */}
          <div className="badge-stage">
            <div className="lanyard-strap" />
            <div className="lanyard-clip" />
            <div className="id-badge-card">
              <div className="id-badge-slot" />
              <div className="id-badge-body">
                <AgentAvatar styleType={agent.badgeStyle} size={50} accentColor={agent.accentColor} />
                <div className="id-badge-meta">
                  <div className="id-badge-brand">TRAE</div>
                  <div className="id-badge-name">
                    <span>{agent.name}</span>
                    <CheckCircle2 size={14} color="var(--brand-green)" />
                  </div>
                  <div className="id-badge-team">@ {teamName}</div>
                </div>
              </div>
              <div className="id-badge-footer">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Link2 size={12} />
                  {agent.isSuper ? 'IM 连接' : '导师：Demo PM'}
                </span>
                <ChevronRight size={13} color="var(--text-muted)" />
              </div>
            </div>
          </div>

          <div className="wb-tabs">
            <button
              className={`wb-tab ${wbTab === 'details' ? 'active' : ''}`}
              onClick={() => setWbTab('details')}
            >
              工作详情
            </button>
            <button
              className={`wb-tab ${wbTab === 'config' ? 'active' : ''}`}
              onClick={() => setWbTab('config')}
            >
              能力配置
            </button>
          </div>

          {wbTab === 'details' ? (
            <>
              <div className="wb-section-title">
                <span>最近任务</span>
                <span style={{ fontSize: 11, fontWeight: 400, color: 'var(--text-muted)' }}>Auto</span>
              </div>
              <div>
                {agent.recentTasks.map((t, idx) => (
                  <div key={idx} className="wb-list-item">
                    <span>{t.title}</span>
                    <span className="unread-dot" style={{ background: 'var(--brand-blue)' }} />
                  </div>
                ))}
              </div>

              <div className="wb-section-title">
                <span>最近产物</span>
              </div>
              {agent.artifactIds.length === 0 ? (
                <div className="wb-card" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                  任务生成的文档与网页产物将保存在这里
                </div>
              ) : (
                <div>
                  {agent.artifactIds.map((aid) => {
                    const art = artifactMap[aid];
                    if (!art) return null;
                    return (
                      <button
                        key={aid}
                        className="wb-list-item"
                        onClick={() => onOpenArtifact(aid)}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                          <FileCode2 size={14} color="var(--brand-blue)" style={{ flexShrink: 0 }} />
                          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {art.title}
                          </span>
                        </span>
                        <ChevronRight size={13} color="var(--text-muted)" />
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <>
              <div className="wb-section-title">
                <span>角色设定</span>
              </div>
              <div className="wb-card">{agent.roleDescription}</div>

              <div className="wb-section-title">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Wrench size={13} /> 工具箱（插件 & 技能）
                </span>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                {agent.plugins.map((p) => (
                  <span
                    key={p}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 7,
                      fontSize: 12,
                      background: 'var(--brand-blue-dim)',
                      color: 'var(--brand-blue)',
                      fontWeight: 500,
                    }}
                  >
                    插件 · {p}
                  </span>
                ))}
              </div>
              {agent.skills.map((s) => (
                <div key={s.name} className="skill-chip">
                  <span className="skill-chip-name">{s.name}</span>
                  <span className="skill-chip-desc">{s.desc}</span>
                </div>
              ))}

              <div className="wb-section-title">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <BookMarked size={13} /> 知识库（只读白名单）
                </span>
              </div>
              {agent.knowledgeBases.map((kb) => (
                <div key={kb.name} className="wb-list-item" style={{ padding: '6px 8px' }}>
                  <span style={{ fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {kb.name}
                  </span>
                  <span
                    style={{
                      fontSize: 10.5,
                      padding: '1px 6px',
                      borderRadius: 5,
                      background: 'var(--bg-elevated)',
                      color: 'var(--text-muted)',
                      flexShrink: 0,
                    }}
                  >
                    {kb.tag}
                  </span>
                </div>
              ))}
            </>
          )}
        </div>
      </aside>
    </>
  );
};
