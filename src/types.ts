export type AppMode = 'personal' | 'team';
export type TeamSection = 'chat' | 'tasks' | 'artifacts' | 'flow';
export type ThemeMode = 'dark' | 'light';

export interface PersonalTask {
  id: string;
  title: string;
  unread: boolean;
  updatedLabel: string;
  timeGroup: 'today' | 'week' | 'earlier';
  category: string;
  summary: string;
  messages: ChatMessage[];
}

export interface DispatchPill {
  agentName: string;
  taskTitle: string;
  status: 'done' | 'running';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  timestamp: string;
  content: string;
  rawMarkdown?: string;
  dispatches?: DispatchPill[];
  artifactRefId?: string;
  flowRefId?: string;
}

export interface TeamAgent {
  id: string;
  name: string;
  subtitle: string;
  isSuper?: boolean;
  accentColor: string;
  badgeStyle: 'assistant' | 'ops' | 'data' | 'pm' | 'dev' | 'sre';
  lastPreview: string;
  lastTime: string;
  unread?: boolean;
  roleDescription: string;
  plugins: string[];
  skills: { name: string; desc: string }[];
  knowledgeBases: { name: string; tag: string }[];
  recentTasks: { title: string; status: 'done' | 'running' }[];
  artifactIds: string[];
  messages: ChatMessage[];
}

export interface FlowNode {
  id: string;
  title: string;
  agentId: string;
  agentLabel: string;
  stage: number; // column index for staged DAG simulation
  x: number;
  y: number;
  outputSummary: string;
}

export interface FlowEdge {
  from: string;
  to: string;
  label: string;
}

export interface AgentFlowDef {
  id: string;
  name: string;
  triggerType: 'manual' | 'scheduled';
  triggerLabel: string;
  scheduleEnabled?: boolean;
  shared: boolean;
  agentsCountExtra: number;
  agentIds: string[];
  lastRunLabel: string;
  description: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
}

export interface ArtifactItem {
  id: string;
  title: string;
  filename: string;
  category: 'dashboard' | 'workbench' | 'prototype';
  updatedAt: string;
  authorAgent: string;
  summary: string;
}
