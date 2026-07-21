import React from 'react';

type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

interface RiskBadgeProps {
  level: RiskLevel;
  className?: string;
}

const config: Record<RiskLevel, { label: string; dotColor: string; bgColor: string; textColor: string }> = {
  low: {
    label: 'Low',
    dotColor: 'var(--giq-green)',
    bgColor: 'var(--giq-green-glow)',
    textColor: 'var(--giq-green)',
  },
  medium: {
    label: 'Medium',
    dotColor: 'var(--giq-amber)',
    bgColor: 'var(--giq-amber-glow)',
    textColor: 'var(--giq-amber)',
  },
  high: {
    label: 'High',
    dotColor: 'var(--giq-red)',
    bgColor: 'var(--giq-red-glow)',
    textColor: 'var(--giq-red)',
  },
  critical: {
    label: 'Critical',
    dotColor: 'var(--giq-red)',
    bgColor: 'rgba(240, 72, 72, 0.25)',
    textColor: 'var(--giq-red)',
  },
};

export default function RiskBadge({ level, className = '' }: RiskBadgeProps) {
  const c = config[level];
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 12px',
        borderRadius: '100px',
        background: c.bgColor,
        color: c.textColor,
        fontSize: '12px',
        fontWeight: 600,
        letterSpacing: '0.02em',
        textTransform: 'uppercase',
        lineHeight: 1,
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: c.dotColor,
          flexShrink: 0,
          animation: level === 'critical' ? 'giq-pulse 1.5s ease-in-out infinite' : undefined,
        }}
      />
      {c.label}
    </span>
  );
}
