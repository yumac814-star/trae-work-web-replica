import React from 'react';
import { TeamAgent } from '../types';

interface Props {
  styleType: TeamAgent['badgeStyle'];
  size?: number;
  accentColor?: string;
}

export const AgentAvatar: React.FC<Props> = ({ styleType, size = 34, accentColor = '#32f08c' }) => {
  const isAssistant = styleType === 'assistant';
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        background: isAssistant ? '#18181b' : '#26262a',
        border: '1px solid rgba(255,255,255,0.12)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none">
        <rect
          x="3"
          y="5"
          width="18"
          height="14"
          rx="4"
          fill={isAssistant ? '#27272a' : '#323238'}
          stroke={isAssistant ? '#f4f4f5' : '#d4d4d8'}
          strokeWidth="1.6"
        />
        <circle cx="9.2" cy="12" r="1.7" fill={isAssistant ? '#32f08c' : '#fafafa'} />
        <circle cx="14.8" cy="12" r="1.7" fill={isAssistant ? '#32f08c' : '#fafafa'} />
      </svg>
      {!isAssistant && (
        <span
          style={{
            position: 'absolute',
            right: -2,
            bottom: -2,
            width: Math.max(10, size * 0.3),
            height: Math.max(10, size * 0.3),
            borderRadius: '50%',
            background: accentColor,
            border: '2px solid var(--bg-sidebar)',
          }}
        />
      )}
    </div>
  );
};
