import React, { useState } from 'react';
import {
  CheckCircle2,
  Moon,
  PanelLeftOpen,
  Sun,
  X,
} from 'lucide-react';
import {
  AGENT_FLOWS,
  ARTIFACTS,
  PERSONAL_TASKS,
  TEAM_AGENTS,
  TEAM_WORKSPACES,
} from './data/mockWorkspace';
import { AppMode, PersonalTask, TeamAgent, TeamSection, ThemeMode } from './types';
import { TopLeftSwitcher } from './components/TopLeftSwitcher';
import { PersonalMainStage, PersonalSidebarContent } from './components/PersonalWorkspace';
import { TeamChatWithWorkbench, TeamSidebarContent } from './components/TeamWorkspace';
import { AgentFlowView } from './components/AgentFlowView';
import { ArtifactsView } from './components/ArtifactsView';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [mode, setMode] = useState<AppMode>('team');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentTeamId, setCurrentTeamId] = useState(TEAM_WORKSPACES[0].id);

  // Personal state
  const [tasks, setTasks] = useState<PersonalTask[]>(PERSONAL_TASKS);
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Team state
  const [teamSection, setTeamSection] = useState<TeamSection>('chat');
  const [agents, setAgents] = useState<TeamAgent[]>(TEAM_AGENTS);
  const [activeAgentId, setActiveAgentId] = useState<string>('assistant');
  const [flows, setFlows] = useState(AGENT_FLOWS);
  const [focusFlowId, setFocusFlowId] = useState<string | null>(null);
  const [focusArtifactId, setFocusArtifactId] = useState<string | null>(null);

  // Toast
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((cur) => (cur === msg ? null : cur));
    }, 3200);
  };

  const currentTeam = TEAM_WORKSPACES.find((t) => t.id === currentTeamId) || TEAM_WORKSPACES[0];
  const activeAgent = agents.find((a) => a.id === activeAgentId) || agents[0];

  const handleCreatePersonalTask = (prompt: string) => {
    const newId = `task-${Date.now()}`;
    const newTask: PersonalTask = {
      id: newId,
      title: prompt.slice(0, 28),
      unread: false,
      updatedLabel: '刚刚',
      timeGroup: 'today',
      category: '新任务',
      summary: '已创建原型演示任务，等待进一步迭代。',
      messages: [
        { id: `${newId}-u`, sender: 'user', timestamp: '刚刚', content: prompt },
        {
          id: `${newId}-a`,
          sender: 'agent',
          timestamp: '刚刚',
          content: '收到任务。当前运行在 1:1 前端原型演示仓中，你可以直接在仓库里迭代对应组件并实时预览效果。',
          rawMarkdown: `### 任务已受理\n\n- **目标**：${prompt}\n- **推荐修改入口**：\`src/components/PersonalWorkspace.tsx\` 与 \`src/components/TeamWorkspace.tsx\``,
        },
      ],
    };
    setTasks((prev) => [newTask, ...prev]);
    setActiveTaskId(newId);
  };

  const handleSendTeamMessage = (agentId: string, text: string) => {
    const now = new Date();
    const ts = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const userMsgId = `u-${Date.now()}`;
    const replyMsgId = `a-${Date.now() + 1}`;

    setAgents((prev) =>
      prev.map((a) => {
        if (a.id !== agentId) return a;
        return {
          ...a,
          lastTime: ts,
          lastPreview: text,
          messages: [
            ...a.messages,
            { id: userMsgId, sender: 'user', timestamp: ts, content: text },
            {
              id: replyMsgId,
              sender: 'agent',
              timestamp: ts,
              content: `收到指令「${text}」。已按团队白名单规范与已挂载 Skill 完成响应（前端原型演示模式）。如需查看多角色并行拓扑图，可点左侧「Agent Flow」试跑。`,
            },
          ],
        };
      }),
    );
  };

  const handleToggleSchedule = (flowId: string) => {
    setFlows((prev) =>
      prev.map((f) => (f.id === flowId ? { ...f, scheduleEnabled: !f.scheduleEnabled } : f)),
    );
    showToast('已切换定时触发开关');
  };

  const handleToggleShare = (flowId: string) => {
    setFlows((prev) =>
      prev.map((f) => (f.id === flowId ? { ...f, shared: !f.shared } : f)),
    );
    showToast('已更新团队共享权限');
  };

  return (
    <div className="app-shell" data-theme={theme}>
      {/* Left Sidebar */}
      <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <TopLeftSwitcher
          mode={mode}
          onModeChange={(m) => {
            setMode(m);
            setSearchOpen(false);
          }}
          onCollapseSidebar={() => setSidebarCollapsed(true)}
          currentTeamId={currentTeamId}
          onSelectTeam={(id) => {
            setCurrentTeamId(id);
            const target = TEAM_WORKSPACES.find((w) => w.id === id);
            if (target) showToast(`已切换至「${target.name}」`);
          }}
          onSearchClick={() => setSearchOpen((o) => !o)}
        />

        {mode === 'personal' && searchOpen && (
          <div style={{ padding: '0 12px 8px' }}>
            <input
              className="chat-input"
              style={{
                width: '100%',
                padding: '6px 10px',
                borderRadius: 8,
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                fontSize: 12.5,
              }}
              placeholder="搜索任务标题..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
          </div>
        )}

        {mode === 'personal' ? (
          <PersonalSidebarContent
            tasks={tasks}
            activeTaskId={activeTaskId}
            onSelectTask={(id) => {
              setActiveTaskId(id);
              if (id) {
                setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, unread: false } : t)));
              }
            }}
            onShowToast={showToast}
            searchQuery={searchQuery}
          />
        ) : (
          <TeamSidebarContent
            section={teamSection}
            onSelectSection={(s) => {
              setTeamSection(s);
              if (s !== 'flow') setFocusFlowId(null);
            }}
            agents={agents}
            activeAgentId={activeAgentId}
            onSelectAgent={(id) => {
              setActiveAgentId(id);
              setAgents((prev) => prev.map((a) => (a.id === id ? { ...a, unread: false } : a)));
            }}
            onShowToast={showToast}
          />
        )}

        <div className="sidebar-footer">
          <div className="user-pill">
            <span className="user-avatar">M</span>
            <span>Demo PM</span>
            <span className="pro-badge">Pro+</span>
          </div>

          <button
            className="icon-btn"
            title={theme === 'dark' ? '切换浅色外观' : '切换深色外观'}
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </aside>

      {/* Main Content Stage */}
      <main className="main-stage">
        {sidebarCollapsed && (
          <button
            className="icon-btn"
            style={{
              position: 'absolute',
              top: 12,
              left: 12,
              zIndex: 30,
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
            }}
            onClick={() => setSidebarCollapsed(false)}
            title="展开侧边栏"
          >
            <PanelLeftOpen size={16} />
          </button>
        )}

        {mode === 'personal' ? (
          <PersonalMainStage
            tasks={tasks}
            activeTaskId={activeTaskId}
            onSelectTask={setActiveTaskId}
            onCreateTask={handleCreatePersonalTask}
            onShowToast={showToast}
            searchQuery={searchQuery}
          />
        ) : teamSection === 'flow' ? (
          <AgentFlowView
            flows={flows}
            agents={agents}
            initialFlowId={focusFlowId}
            onToggleSchedule={handleToggleSchedule}
            onToggleShare={handleToggleShare}
            onShowToast={showToast}
          />
        ) : teamSection === 'artifacts' ? (
          <ArtifactsView
            artifacts={ARTIFACTS}
            initialArtifactId={focusArtifactId}
            onShowToast={showToast}
          />
        ) : teamSection === 'tasks' ? (
          <div className="flow-page">
            <div className="flow-header">
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>任务总览</h2>
                <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 3 }}>
                  {currentTeam.name} · 全部跨角色协作任务追踪
                </p>
              </div>
            </div>
            <div style={{ display: 'grid', gap: 10, maxWidth: 820 }}>
              {agents.flatMap((a) =>
                a.recentTasks.map((t, i) => (
                  <div
                    key={`${a.id}-${i}`}
                    className="wb-card"
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <div>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{t.title}</span>
                      <span style={{ marginLeft: 10, fontSize: 12, color: 'var(--text-muted)' }}>
                        负责角色：{a.name}
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: 11.5,
                        padding: '2px 8px',
                        borderRadius: 99,
                        background: 'var(--brand-green-dim)',
                        color: 'var(--brand-green)',
                      }}
                    >
                      已完成
                    </span>
                  </div>
                )),
              )}
            </div>
          </div>
        ) : (
          <TeamChatWithWorkbench
            teamName={currentTeam.name}
            agent={activeAgent}
            allAgents={agents}
            flows={flows}
            artifacts={ARTIFACTS}
            onSendMessage={handleSendTeamMessage}
            onOpenArtifact={(aid) => {
              setFocusArtifactId(aid);
              setTeamSection('artifacts');
            }}
            onOpenFlow={(fid) => {
              setFocusFlowId(fid);
              setTeamSection('flow');
            }}
            onShowToast={showToast}
          />
        )}
      </main>

      {toast && (
        <div className="toast-banner">
          <CheckCircle2 size={15} color="var(--brand-green)" />
          <span>{toast}</span>
          <button className="icon-btn" style={{ width: 20, height: 20 }} onClick={() => setToast(null)}>
            <X size={13} />
          </button>
        </div>
      )}
    </div>
  );
}
