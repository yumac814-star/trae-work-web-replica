import React, { useState } from 'react';
import {
  ChevronDown,
  Check,
  PanelLeftClose,
  Search,
  User,
  Users,
} from 'lucide-react';
import { AppMode } from '../types';
import { TEAM_WORKSPACES } from '../data/mockWorkspace';

interface Props {
  mode: AppMode;
  onModeChange: (m: AppMode) => void;
  onCollapseSidebar: () => void;
  currentTeamId: string;
  onSelectTeam: (id: string) => void;
  onSearchClick: () => void;
}

export const TopLeftSwitcher: React.FC<Props> = ({
  mode,
  onModeChange,
  onCollapseSidebar,
  currentTeamId,
  onSelectTeam,
  onSearchClick,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="topbar-controls">
      <button
        className="icon-btn"
        title="收起侧边栏"
        onClick={onCollapseSidebar}
        aria-label="收起侧边栏"
      >
        <PanelLeftClose size={16} />
      </button>

      {mode === 'personal' && (
        <button
          className="icon-btn"
          title="搜索任务"
          onClick={onSearchClick}
          aria-label="搜索任务"
        >
          <Search size={15} />
        </button>
      )}

      <div className="mode-switch" role="tablist" aria-label="工作模式切换">
        <button
          className={`mode-btn ${mode === 'personal' ? 'active' : ''}`}
          onClick={() => onModeChange('personal')}
          aria-label="个人"
        >
          <User size={13} />
          {mode === 'personal' && <span>个人</span>}
        </button>
        <button
          className={`mode-btn ${mode === 'team' ? 'active' : ''}`}
          onClick={() => onModeChange('team')}
          aria-label="团队"
        >
          <Users size={13} />
          {mode === 'team' && <span>团队</span>}
        </button>
      </div>

      {mode === 'team' && (
        <div className="team-switcher-wrap">
          <button
            className="team-avatar-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="选择团队"
          >
            <span className="team-avatar-orb">T</span>
            <ChevronDown size={13} />
          </button>

          {menuOpen && (
            <div className="dropdown-menu" role="menu">
              <div
                style={{
                  fontSize: 11,
                  color: 'var(--text-muted)',
                  padding: '4px 10px 6px',
                }}
              >
                切换演示工作空间
              </div>
              {TEAM_WORKSPACES.map((ws) => (
                <button
                  key={ws.id}
                  className={`dropdown-item ${ws.id === currentTeamId ? 'selected' : ''}`}
                  onClick={() => {
                    onSelectTeam(ws.id);
                    setMenuOpen(false);
                  }}
                >
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {ws.name}
                  </span>
                  {ws.id === currentTeamId && <Check size={14} color="var(--brand-green)" />}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
