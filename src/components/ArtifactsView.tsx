import React, { useState } from 'react';
import { Check, Copy, FileCode2 } from 'lucide-react';
import { ArtifactItem } from '../types';

interface Props {
  artifacts: ArtifactItem[];
  initialArtifactId?: string | null;
  onShowToast: (msg: string) => void;
}

const FAQ_PRESETS = [
  {
    id: 'boss',
    label: '老板问 · 商业化与续费',
    q: 'W49 付费转化率和 Pro 续费率怎么样？',
    a: 'W49 付费转化率 4.92%（+0.32pp）、Pro 次月续费率 79.4%（+0.5pp），延续 W44 以来平稳上行趋势。置信度：中（表内缺分子分母绝对量，未拆自动/手动续费）。',
  },
  {
    id: 'pm',
    label: '产品问 · 移动端留存',
    q: '移动端次周留存为什么掉这么多？',
    a: 'Mobile 次周留存 36.4%（-3.4pp，三端唯一下滑），同期任务成功率跌至 78.6%（-7.8pp），与 12/03 爆发的入口加载失败高度重合，主因是稳定性故障而非交互改版。',
  },
  {
    id: 'ops',
    label: '运营问 · 渗透率涨因',
    q: 'Agent 渗透率 +2.6pp 为什么触发增长预警？',
    a: 'W49 Agent 渗透率达 38.4%（+2.6pp），超过 ±1.5pp 波动红线，主要受内测预热放量拉动；需同步盯紧新增用户的任务成功率，防止新流量稀释质量。',
  },
];

export const ArtifactsView: React.FC<Props> = ({
  artifacts,
  initialArtifactId,
  onShowToast,
}) => {
  const [selectedId, setSelectedId] = useState<string>(initialArtifactId || artifacts[0].id);
  const [faqTab, setFaqTab] = useState('boss');
  const [opsTab, setOpsTab] = useState<'consult' | 'scheduled' | 'backlog' | 'code'>('consult');
  const [copiedReply, setCopiedReply] = useState<string | null>(null);

  const selected = artifacts.find((a) => a.id === selectedId) || artifacts[0];
  const activeFaq = FAQ_PRESETS.find((f) => f.id === faqTab) || FAQ_PRESETS[0];

  const copyText = (key: string, txt: string) => {
    navigator.clipboard?.writeText(txt).catch(() => {});
    setCopiedReply(key);
    onShowToast('话术已复制到剪贴板');
    setTimeout(() => setCopiedReply(null), 1600);
  };

  return (
    <div className="flow-page" style={{ flexDirection: 'row', gap: 18, padding: 20 }}>
      {/* Left Artifact List */}
      <div style={{ width: 290, minWidth: 290, display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto' }}>
        <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>产物空间</div>
        {artifacts.map((art) => (
          <button
            key={art.id}
            onClick={() => setSelectedId(art.id)}
            style={{
              textAlign: 'left',
              padding: '12px 14px',
              borderRadius: 12,
              background: art.id === selected.id ? 'var(--bg-elevated)' : 'var(--bg-card)',
              border: art.id === selected.id ? '1px solid var(--brand-green)' : '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 500, fontSize: 13 }}>
              <FileCode2 size={14} color="var(--brand-blue)" />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{art.title}</span>
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 4 }}>
              {art.authorAgent} · {art.updatedAt} · {art.filename}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 6, lineHeight: 1.5 }}>
              {art.summary}
            </div>
          </button>
        ))}
      </div>

      {/* Right Interactive Artifact Preview */}
      <div
        style={{
          flex: 1,
          borderRadius: 14,
          border: '1px solid var(--border-strong)',
          background: 'var(--bg-card)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '12px 16px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontWeight: 600, fontSize: 13.5 }}>{selected.title}</span>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{selected.filename}</span>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
          {selected.id === 'art-da-hub' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>TRAE 经营周报 · W48–W49 脱敏演示版</div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, marginTop: 2 }}>周报情报台与双红线预警</h3>
                </div>
                <span
                  style={{
                    fontSize: 12,
                    padding: '4px 10px',
                    borderRadius: 99,
                    background: 'var(--brand-red-dim)',
                    color: 'var(--brand-red)',
                    fontWeight: 600,
                  }}
                >
                  双红线 2 / 2 触线
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
                {[
                  { k: '有效周活 WAU', v: '23.3 万', d: '+8.4%', alert: false },
                  { k: 'Agent 渗透率', v: '38.4%', d: '+2.6pp 预警', alert: true },
                  { k: '任务完成成功率', v: '87.1%', d: '-1.8pp 红线', alert: true },
                  { k: '商业化付费转化', v: '4.92%', d: '+0.32pp', alert: false },
                ].map((kpi) => (
                  <div
                    key={kpi.k}
                    style={{
                      padding: 12,
                      borderRadius: 11,
                      background: 'var(--bg-surface)',
                      border: kpi.alert ? '1px solid rgba(246,70,70,0.45)' : '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{kpi.k}</div>
                    <div style={{ fontSize: 21, fontWeight: 700, marginTop: 4 }}>{kpi.v}</div>
                    <div style={{ fontSize: 11.5, marginTop: 3, color: kpi.alert ? 'var(--brand-red)' : 'var(--brand-green)' }}>
                      {kpi.d}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  padding: 14,
                  borderRadius: 11,
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  marginBottom: 16,
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>分端任务完成成功率（W48 → W49）</div>
                {[
                  { name: 'Desktop', w48: '90.2%', w49: '89.8%', delta: '-0.4pp', pct: 89.8, bad: false },
                  { name: 'Web', w48: '88.1%', w49: '87.6%', delta: '-0.5pp', pct: 87.6, bad: false },
                  { name: 'Mobile（核心拖累）', w48: '86.4%', w49: '78.6%', delta: '-7.8pp', pct: 78.6, bad: true },
                ].map((row) => (
                  <div key={row.name} style={{ marginBottom: 9 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 4 }}>
                      <span>{row.name}</span>
                      <span style={{ color: row.bad ? 'var(--brand-red)' : 'var(--text-secondary)' }}>
                        {row.w48} → {row.w49}（{row.delta}）
                      </span>
                    </div>
                    <div style={{ height: 6, borderRadius: 99, background: 'var(--bg-elevated)', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${row.pct}%`,
                          height: '100%',
                          background: row.bad ? 'var(--brand-red)' : 'var(--brand-green)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  padding: 14,
                  borderRadius: 11,
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>高频临时查数自助秒答</div>
                <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                  {FAQ_PRESETS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFaqTab(f.id)}
                      style={{
                        padding: '5px 11px',
                        borderRadius: 8,
                        fontSize: 12,
                        background: faqTab === f.id ? 'var(--brand-green-dim)' : 'var(--bg-elevated)',
                        color: faqTab === f.id ? 'var(--brand-green)' : 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 6 }}>问：{activeFaq.q}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.65 }}>答：{activeFaq.a}</div>
              </div>
            </div>
          )}

          {selected.id === 'art-ops-hub' && (
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>用户反馈四路分流工作台</h3>
              <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 14 }}>
                原始 14 条 → 去重 11 条（产品咨询 3 / 已排期或已修复 4 / 暂无排期 4 / 需查代码问研发 2 处）
              </p>

              <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
                {[
                  { id: 'consult' as const, label: '① 产品咨询 · 已有功能 (3)' },
                  { id: 'scheduled' as const, label: '② 已修复 / 已排期 (4)' },
                  { id: 'backlog' as const, label: '③ 暂无排期入池 (4)' },
                  { id: 'code' as const, label: '④ 需查代码问研发 (2)' },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setOpsTab(t.id)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 8,
                      fontSize: 12,
                      background: opsTab === t.id ? 'var(--brand-blue-dim)' : 'var(--bg-elevated)',
                      color: opsTab === t.id ? 'var(--brand-blue)' : 'var(--text-secondary)',
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {opsTab === 'consult' && (
                <div style={{ display: 'grid', gap: 10 }}>
                  {[
                    {
                      id: 'r1',
                      title: '快捷键切换 Agent（REQ-101 · 已上线 v3.4.20）',
                      reply: '你好，该能力已在 v3.4.20 上线。在对话输入框按 Cmd/Ctrl + K 或直接输入 @ 即可快速切换不同职能 Agent。',
                    },
                    {
                      id: 'r2',
                      title: '合盖后云端续跑提醒（REQ-102 · 已上线 v3.4.25）',
                      reply: '你好，任务提交至云端后合盖会自动托管续跑，在右上角设置中开启任务完成通知即可实时收到推送。',
                    },
                  ].map((item) => (
                    <div key={item.id} className="wb-card">
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6 }}>{item.title}</div>
                      <p style={{ marginBottom: 8 }}>{item.reply}</p>
                      <button className="copy-action-btn" onClick={() => copyText(item.id, item.reply)}>
                        {copiedReply === item.id ? <Check size={12} color="var(--brand-green)" /> : <Copy size={12} />}
                        <span>{copiedReply === item.id ? '已复制' : '一键复制 1v1 回复'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {opsTab === 'scheduled' && (
                <div style={{ display: 'grid', gap: 10 }}>
                  <div className="wb-card">
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>
                      v3.4.30（预计 12-12）· 修复「我的助理」偶发加载失败（已合并 3 条同源帖）
                    </div>
                    <p>对外口径仅同步目标版本与预计发版日期，不承诺精确上线时刻。</p>
                  </div>
                  <div className="wb-card">
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>
                      v3.5.0（预计 12-22）· REQ-204 手机端会话列表折叠、置顶与仅看未读
                    </div>
                    <p>状态：已排期开发中。表内未写明灰度节奏，对外回复统一附「以实际发布为准」。</p>
                  </div>
                </div>
              )}

              {opsTab === 'backlog' && (
                <div className="wb-card">
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6 }}>待排期需求池（已同步产品经理）</div>
                  <ul style={{ paddingLeft: 18, lineHeight: 1.8 }}>
                    <li>REQ-304：结论卡片一键复制纯净摘要（推荐 PM 优先原型验证）</li>
                    <li>REQ-302：自选模型（涉计费与模型策略，标记待确认）</li>
                    <li>REQ-301 / REQ-303：远程并发额度扩充、跨电脑状态同步</li>
                  </ul>
                </div>
              )}

              {opsTab === 'code' && (
                <div className="wb-card" style={{ borderColor: 'rgba(245,185,66,0.4)' }}>
                  <div style={{ fontWeight: 600, color: 'var(--brand-amber)', marginBottom: 6 }}>
                    需转交产研团队「全栈开发」查代码核实（禁止猜测画饼）
                  </div>
                  <ul style={{ paddingLeft: 18, lineHeight: 1.8 }}>
                    <li>REQ-305：极简小任务直出模式的路由触发阈值与复杂任务回落条件</li>
                    <li>远程并行任务拦截的具体单账号并发上限数值与 409 错误提示文案</li>
                  </ul>
                </div>
              )}
            </div>
          )}

          {selected.id === 'art-pm-onepager' && (
            <div style={{ display: 'grid', gap: 12 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700 }}>立项决策一页纸 · 手机端会话列表折叠（轻量版）</h3>
              <div className="wb-card">
                <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6 }}>一、结论先行</div>
                <p>
                  REQ-204（列表折叠 + 置顶 + 仅看未读）已在 v3.5.0（12-22）排期；REQ-304（一键复制纯净摘要）改动轻、体感强，建议先基于当前 1:1 前端原型仓快速迭代验收，再与两组验证埋点一并立项。
                </p>
              </div>
              <div className="wb-card">
                <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6 }}>二、研发摸底与四类必交工程边界</div>
                <ul style={{ paddingLeft: 18, lineHeight: 1.8 }}>
                  <li>服务端游标分页：折叠分组计数由后端下发，避免前端截断失真。</li>
                  <li>跨端持久化：置顶状态存服务端，避免换设备丢失。</li>
                  <li>多端未读口径对齐：与已读回执统一，防止假未读红点。</li>
                  <li>复制取数源：读取完整序列化内容而非 DOM 文本，避免流式态复制残缺。</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
