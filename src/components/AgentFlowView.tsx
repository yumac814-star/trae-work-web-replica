import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Globe,
  Loader2,
  Lock,
  Play,
  Plus,
} from 'lucide-react';
import { AgentFlowDef, TeamAgent } from '../types';
import { AgentAvatar } from './AgentAvatar';

interface Props {
  flows: AgentFlowDef[];
  agents: TeamAgent[];
  initialFlowId?: string | null;
  onToggleSchedule: (flowId: string) => void;
  onToggleShare: (flowId: string) => void;
  onShowToast: (msg: string) => void;
}

export const AgentFlowView: React.FC<Props> = ({
  flows,
  agents,
  initialFlowId = null,
  onToggleSchedule,
  onToggleShare,
  onShowToast,
}) => {
  const [selectedFlowId, setSelectedFlowId] = useState<string | null>(initialFlowId);
  const [detailTab, setDetailTab] = useState<'config' | 'runs'>('config');
  const [runningStage, setRunningStage] = useState<number | null>(null);
  const [completedStages, setCompletedStages] = useState<number[]>([]);
  const [runLogs, setRunLogs] = useState<
    { id: string; time: string; status: 'done' | 'running'; summary: string; nodeOutputs: { title: string; agent: string; out: string }[] }[]
  >([]);

  const agentMap = Object.fromEntries(agents.map((a) => [a.id, a]));
  const selectedFlow = flows.find((f) => f.id === selectedFlowId) || null;

  const handleRunSimulation = (flow: AgentFlowDef) => {
    if (runningStage !== null) return;
    const maxStage = Math.max(...flow.nodes.map((n) => n.stage));
    setDetailTab('config');
    setCompletedStages([]);
    setRunningStage(0);
    onShowToast(`已启动 Agent Flow「${flow.name}」多角色并行试跑`);

    const runId = `run-${Date.now()}`;
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

    const step = (stage: number) => {
      if (stage > maxStage) {
        setRunningStage(null);
        setRunLogs((prev) => [
          {
            id: runId,
            time: `今天 ${timeStr}`,
            status: 'done',
            summary: `${flow.nodes.length} 个节点全部跑通，产研多角色结论与产物已同步至产物空间。`,
            nodeOutputs: flow.nodes.map((n) => ({
              title: n.title,
              agent: n.agentLabel,
              out: n.outputSummary,
            })),
          },
          ...prev,
        ]);
        onShowToast(`Agent Flow「${flow.name}」全部 ${flow.nodes.length} 个节点执行完成`);
        return;
      }
      setRunningStage(stage);
      setTimeout(() => {
        setCompletedStages((prev) => [...prev, stage]);
        step(stage + 1);
      }, 1100);
    };

    step(0);
  };

  if (!selectedFlow) {
    return (
      <div className="flow-page">
        <div className="flow-header">
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 600 }}>Agent Flow</h2>
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 3 }}>
              把重复的跨角色协作沉淀为可视化多 Agent 编排流，支持手动 @ 触发与定时自动巡检
            </p>
          </div>
          <button
            className="primary-btn"
            onClick={() => onShowToast('原型已内置 3 条产研高频多角色 Flow，点任意一行可看拓扑图并一键试跑')}
          >
            <Plus size={15} />
            <span>新建</span>
          </button>
        </div>

        <div style={{ display: 'flex', gap: 20, borderBottom: '1px solid var(--border-subtle)', marginBottom: 8 }}>
          <span style={{ padding: '8px 0', borderBottom: '2px solid var(--text-primary)', fontWeight: 500 }}>
            全部 ({flows.length})
          </span>
          <span style={{ padding: '8px 0', color: 'var(--text-muted)' }}>由我创建</span>
          <span style={{ padding: '8px 0', color: 'var(--text-muted)' }}>共享给我</span>
        </div>

        <div style={{ overflowY: 'auto', flex: 1 }}>
          <table className="flow-table">
            <thead>
              <tr>
                <th>名称</th>
                <th>执行 Agent</th>
                <th>共享范围</th>
                <th>触发方式</th>
                <th>最近运行</th>
                <th style={{ textAlign: 'right' }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {flows.map((flow) => (
                <tr key={flow.id}>
                  <td>
                    <button
                      style={{ fontWeight: 500, fontSize: 13.5, textAlign: 'left' }}
                      onClick={() => {
                        setSelectedFlowId(flow.id);
                        setCompletedStages([]);
                        setRunningStage(null);
                      }}
                    >
                      {flow.name}
                    </button>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      {flow.agentIds.slice(0, 3).map((aid) => {
                        const ag = agentMap[aid];
                        return ag ? (
                          <AgentAvatar key={aid} styleType={ag.badgeStyle} size={22} accentColor={ag.accentColor} />
                        ) : null;
                      })}
                      {flow.agentsCountExtra > 0 && (
                        <span
                          style={{
                            fontSize: 11,
                            color: 'var(--text-muted)',
                            padding: '1px 5px',
                            borderRadius: 6,
                            background: 'var(--bg-elevated)',
                          }}
                        >
                          +{flow.agentsCountExtra}
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    <button
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: 12.5,
                        color: flow.shared ? 'var(--brand-green)' : 'var(--text-secondary)',
                      }}
                      onClick={() => onToggleShare(flow.id)}
                    >
                      {flow.shared ? <Globe size={13} /> : <Lock size={13} />}
                      <span>{flow.shared ? '团队共享' : '仅自己'}</span>
                    </button>
                  </td>
                  <td>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        padding: '3px 9px',
                        borderRadius: 7,
                        border: '1px solid var(--border-subtle)',
                        fontSize: 12,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {flow.triggerType === 'scheduled' ? <Clock size={12} /> : <Play size={11} />}
                      {flow.triggerLabel}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text-muted)', fontSize: 12.5 }}>{flow.lastRunLabel}</td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                      {flow.triggerType === 'scheduled' && (
                        <button
                          className={`toggle-pill ${flow.scheduleEnabled ? 'on' : ''}`}
                          onClick={() => onToggleSchedule(flow.id)}
                          aria-label="切换定时开关"
                        >
                          <span className="toggle-knob" />
                        </button>
                      )}
                      <button
                        className="copy-action-btn"
                        onClick={() => {
                          setSelectedFlowId(flow.id);
                          setCompletedStages([]);
                          setRunningStage(null);
                        }}
                      >
                        查看画布
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  const nodeW = 224;
  const nodeH = 62;
  const maxX = Math.max(...selectedFlow.nodes.map((n) => n.x)) + nodeW + 40;
  const maxY = Math.max(...selectedFlow.nodes.map((n) => n.y)) + nodeH + 40;
  const nodeMap = Object.fromEntries(selectedFlow.nodes.map((n) => [n.id, n]));

  return (
    <div className="flow-page" style={{ overflowY: 'auto' }}>
      <div style={{ marginBottom: 10 }}>
        <button
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)', fontSize: 12.5 }}
          onClick={() => {
            setSelectedFlowId(null);
            setRunningStage(null);
          }}
        >
          <ArrowLeft size={14} />
          <span>返回列表</span>
        </button>
      </div>

      <div className="flow-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <h2 style={{ fontSize: 18, fontWeight: 600 }}>{selectedFlow.name}</h2>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '3px 9px',
              borderRadius: 7,
              border: '1px solid var(--border-subtle)',
              fontSize: 12,
              color: 'var(--text-secondary)',
            }}
          >
            {selectedFlow.triggerType === 'scheduled' ? <Clock size={12} /> : <Play size={11} />}
            {selectedFlow.triggerLabel}
          </span>
        </div>

        <button
          className="primary-btn"
          disabled={runningStage !== null}
          onClick={() => handleRunSimulation(selectedFlow)}
        >
          {runningStage !== null ? <Loader2 size={14} className="spin" /> : <Play size={14} />}
          <span>{runningStage !== null ? '并行执行中…' : '运行'}</span>
        </button>
      </div>

      <div className="wb-tabs" style={{ marginBottom: 14 }}>
        <button
          className={`wb-tab ${detailTab === 'config' ? 'active' : ''}`}
          onClick={() => setDetailTab('config')}
        >
          配置详情（DAG 拓扑图）
        </button>
        <button
          className={`wb-tab ${detailTab === 'runs' ? 'active' : ''}`}
          onClick={() => setDetailTab('runs')}
        >
          运行记录 ({runLogs.length})
        </button>
      </div>

      {detailTab === 'config' ? (
        <>
          <div className="flow-canvas-box">
            <div style={{ position: 'relative', width: maxX, height: maxY }}>
              <svg
                width={maxX}
                height={maxY}
                style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
              >
                {selectedFlow.edges.map((edge, idx) => {
                  const s = nodeMap[edge.from];
                  const t = nodeMap[edge.to];
                  if (!s || !t) return null;
                  const x1 = s.x + nodeW;
                  const y1 = s.y + nodeH / 2;
                  const x2 = t.x;
                  const y2 = t.y + nodeH / 2;
                  const mx = (x1 + x2) / 2;
                  const isActive = completedStages.includes(s.stage);
                  return (
                    <g key={idx}>
                      <path
                        d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                        fill="none"
                        stroke={isActive ? '#32f08c' : 'rgba(161,161,166,0.34)'}
                        strokeWidth={isActive ? 2 : 1.5}
                      />
                      <circle cx={mx} cy={(y1 + y2) / 2} r={3.5} fill={isActive ? '#32f08c' : '#52525b'} />
                    </g>
                  );
                })}
              </svg>

              {/* Edge pill labels */}
              {selectedFlow.edges.map((edge, idx) => {
                const s = nodeMap[edge.from];
                const t = nodeMap[edge.to];
                if (!s || !t) return null;
                const lx = (s.x + nodeW + t.x) / 2;
                const ly = (s.y + nodeH / 2 + t.y + nodeH / 2) / 2;
                return (
                  <div
                    key={`lbl-${idx}`}
                    style={{
                      position: 'absolute',
                      left: lx,
                      top: ly,
                      transform: 'translate(-50%, -50%)',
                      fontSize: 10.5,
                      padding: '2px 7px',
                      borderRadius: 99,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-secondary)',
                      whiteSpace: 'nowrap',
                      zIndex: 2,
                    }}
                  >
                    {edge.label}
                  </div>
                );
              })}

              {/* DAG Nodes */}
              {selectedFlow.nodes.map((node) => {
                const ag = agentMap[node.agentId];
                const isRunning = runningStage === node.stage;
                const isDone = completedStages.includes(node.stage);
                return (
                  <div
                    key={node.id}
                    className={isRunning ? 'node-running-pulse' : ''}
                    style={{
                      position: 'absolute',
                      left: node.x,
                      top: node.y,
                      width: nodeW,
                      height: nodeH,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: isRunning
                        ? '1.5px solid var(--brand-green)'
                        : isDone
                          ? '1px solid rgba(50,240,140,0.45)'
                          : '1px solid var(--border-strong)',
                      padding: '10px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      zIndex: 3,
                    }}
                  >
                    {ag && <AgentAvatar styleType={ag.badgeStyle} size={28} accentColor={ag.accentColor} />}
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div
                        style={{
                          fontSize: 12,
                          fontWeight: 500,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        title={node.title}
                      >
                        {node.title}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                        <span>{node.agentLabel}</span>
                        {isDone && <CheckCircle2 size={12} color="var(--brand-green)" />}
                        {isRunning && <span style={{ color: 'var(--brand-green)' }}>执行中</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              marginTop: 16,
              borderRadius: 14,
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-card)',
              padding: '16px 18px',
            }}
          >
            <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 8 }}>流程说明</div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {selectedFlow.description}
            </p>

            {completedStages.length > 0 && (
              <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--brand-green)', marginBottom: 8 }}>
                  实时节点产出追踪
                </div>
                <div style={{ display: 'grid', gap: 8 }}>
                  {selectedFlow.nodes
                    .filter((n) => completedStages.includes(n.stage))
                    .map((n) => (
                      <div
                        key={n.id}
                        style={{
                          padding: '8px 12px',
                          borderRadius: 9,
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-subtle)',
                          fontSize: 12.5,
                        }}
                      >
                        <strong style={{ color: 'var(--text-primary)' }}>
                          {n.agentLabel} · {n.title}
                        </strong>
                        <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{n.outputSummary}</div>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {runLogs.length === 0 ? (
            <div className="wb-card" style={{ textAlign: 'center', padding: 36 }}>
              暂无运行记录，点击右上角「运行」即可体验多角色并行执行轨迹。
            </div>
          ) : (
            runLogs.map((log) => (
              <div key={log.id} className="wb-card" style={{ padding: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <CheckCircle2 size={14} color="var(--brand-green)" />
                    手动触发执行成功
                  </span>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{log.time}</span>
                </div>
                <p style={{ fontSize: 12.5, marginBottom: 10 }}>{log.summary}</p>
                <div style={{ display: 'grid', gap: 6 }}>
                  {log.nodeOutputs.map((no, i) => (
                    <div key={i} style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                      <span style={{ color: 'var(--brand-green)' }}>{no.agent}</span>：{no.out}
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
