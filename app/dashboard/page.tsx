'use client';

import React from 'react';
import StatCard from '../components/StatCard';
import RiskBadge from '../components/RiskBadge';
import {
  DashboardIcon,
  ChartIcon,
  CostIcon,
  AlertIcon,
  TokenIcon,
  BrainIcon,
} from '../components/SVGIcons';

interface DeptUsage {
  department: string;
  model: string;
  tokens: string;
  tokensNum: number;
  cost: string;
  risk: 'low' | 'medium' | 'high' | 'critical';
  trend: number;
}

const departments: DeptUsage[] = [
  { department: 'Engineering', model: 'Claude', tokens: '500,000', tokensNum: 500000, cost: '$80', risk: 'low', trend: 12 },
  { department: 'Marketing', model: 'GPT', tokens: '200,000', tokensNum: 200000, cost: '$40', risk: 'low', trend: -5 },
  { department: 'Finance', model: 'GPT', tokens: '300,000', tokensNum: 300000, cost: '$55', risk: 'high', trend: 28 },
  { department: 'HR', model: 'Claude', tokens: '150,000', tokensNum: 150000, cost: '$25', risk: 'medium', trend: 8 },
  { department: 'Legal', model: 'Gemini', tokens: '120,000', tokensNum: 120000, cost: '$20', risk: 'low', trend: -2 },
  { department: 'Operations', model: 'GPT', tokens: '180,000', tokensNum: 180000, cost: '$30', risk: 'low', trend: 15 },
];

const maxTokens = Math.max(...departments.map((d) => d.tokensNum));

const recentActivity = [
  { time: '2 min ago', user: 'John D.', action: 'Claude prompt', tokens: '1,250', status: 'approved' },
  { time: '5 min ago', user: 'Sarah K.', action: 'GPT-4 prompt', tokens: '3,400', status: 'blocked' },
  { time: '8 min ago', user: 'Mike R.', action: 'Gemini prompt', tokens: '890', status: 'approved' },
  { time: '12 min ago', user: 'Lisa W.', action: 'Claude prompt', tokens: '2,100', status: 'approved' },
  { time: '15 min ago', user: 'Tom H.', action: 'GPT-4 prompt', tokens: '5,600', status: 'flagged' },
  { time: '22 min ago', user: 'Amy C.', action: 'Claude prompt', tokens: '780', status: 'approved' },
];

export default function DashboardPage() {
  return (
    <div style={{ padding: 'var(--giq-page-padding)', maxWidth: '1200px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px', animation: 'giq-fadeIn 0.5s ease-out' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <DashboardIcon size={24} color="var(--giq-cyan)" />
          <h1 className="giq-heading" style={{ fontSize: '26px', margin: 0 }}>AI Usage Dashboard</h1>
        </div>
        <p style={{ color: 'var(--giq-muted)', fontSize: '14px', margin: 0, marginLeft: '34px' }}>
          Today&apos;s AI usage across all departments — real-time metrics and cost tracking.
        </p>
      </div>

      {/* Top Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '28px' }}>
        <StatCard
          icon={<ChartIcon size={20} />}
          label="Total Requests"
          value={25430}
          accentColor="var(--giq-cyan)"
          trend={{ value: '12%', positive: true }}
          delay={0}
        />
        <StatCard
          icon={<TokenIcon size={20} />}
          label="Tokens Used"
          value={2.4}
          suffix="M"
          decimals={1}
          accentColor="var(--giq-blue)"
          trend={{ value: '8%', positive: true }}
          delay={100}
        />
        <StatCard
          icon={<CostIcon size={20} />}
          label="Total Cost"
          value={320}
          prefix="$"
          accentColor="var(--giq-amber)"
          trend={{ value: '5%', positive: false }}
          delay={200}
        />
        <StatCard
          icon={<AlertIcon size={20} />}
          label="Risk Events"
          value={17}
          accentColor="var(--giq-red)"
          trend={{ value: '3', positive: false }}
          delay={300}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '20px' }}>
        {/* Department Breakdown */}
        <div
          className="giq-card"
          style={{
            padding: '24px',
            animation: 'giq-fadeIn 0.5s ease-out 400ms both',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h2 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: 'var(--giq-text-bright)', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>
              Department Usage
            </h2>
            <span style={{ fontSize: '11px', color: 'var(--giq-muted)' }}>Today</span>
          </div>

          {/* Table Header */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 0.8fr 1.5fr 0.7fr 0.6fr 0.6fr',
              padding: '8px 12px',
              fontSize: '10px',
              fontWeight: 600,
              color: 'var(--giq-steel)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              borderBottom: '1px solid var(--giq-glass-border)',
            }}
          >
            <span>Department</span>
            <span>Model</span>
            <span>Token Usage</span>
            <span>Cost</span>
            <span>Risk</span>
            <span>Trend</span>
          </div>

          {/* Rows */}
          {departments.map((dept, i) => (
            <div
              key={dept.department}
              style={{
                display: 'grid',
                gridTemplateColumns: '1.2fr 0.8fr 1.5fr 0.7fr 0.6fr 0.6fr',
                padding: '14px 12px',
                alignItems: 'center',
                borderBottom: i < departments.length - 1 ? '1px solid rgba(58, 69, 89, 0.2)' : 'none',
                animation: `giq-fadeIn 0.4s ease-out ${500 + i * 60}ms both`,
              }}
            >
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--giq-text-bright)' }}>
                {dept.department}
              </span>

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '12px',
                  color: 'var(--giq-text-dim)',
                }}
              >
                <BrainIcon size={12} />
                {dept.model}
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ flex: 1, height: '5px', borderRadius: '3px', background: 'var(--giq-graphite)', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${(dept.tokensNum / maxTokens) * 100}%`,
                      borderRadius: '3px',
                      background: dept.risk === 'high'
                        ? 'linear-gradient(90deg, var(--giq-amber), var(--giq-red))'
                        : 'linear-gradient(90deg, var(--giq-cyan-dim), var(--giq-cyan))',
                      animation: `giq-progressFill 1s ease-out ${600 + i * 60}ms both`,
                    }}
                  />
                </div>
                <span style={{ fontSize: '11px', color: 'var(--giq-muted)', minWidth: '65px' }}>
                  {dept.tokens}
                </span>
              </div>

              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--giq-text-bright)' }}>
                {dept.cost}
              </span>

              <RiskBadge level={dept.risk} />

              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: dept.trend > 0 ? 'var(--giq-green)' : 'var(--giq-red)',
                }}
              >
                {dept.trend > 0 ? '\u2191' : '\u2193'}{Math.abs(dept.trend)}%
              </span>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div
          className="giq-card"
          style={{
            padding: '24px',
            animation: 'giq-fadeIn 0.5s ease-out 500ms both',
          }}
        >
          <h2 style={{ margin: '0 0 16px', fontSize: '15px', fontWeight: 700, color: 'var(--giq-text-bright)', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>
            Live Activity
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {recentActivity.map((activity, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  borderRadius: 'var(--giq-radius-sm)',
                  animation: `giq-fadeIn 0.3s ease-out ${600 + i * 80}ms both`,
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(196, 208, 224, 0.04)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                {/* Status dot */}
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background:
                      activity.status === 'approved' ? 'var(--giq-green)' :
                      activity.status === 'blocked' ? 'var(--giq-red)' :
                      'var(--giq-amber)',
                    flexShrink: 0,
                  }}
                />

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '12px', color: 'var(--giq-text-bright)', fontWeight: 500 }}>
                    <span style={{ fontWeight: 600 }}>{activity.user}</span>{' '}
                    <span style={{ color: 'var(--giq-muted)' }}>{activity.action}</span>
                  </div>
                </div>

                <span style={{ fontSize: '11px', color: 'var(--giq-muted)', flexShrink: 0 }}>
                  {activity.tokens} tok
                </span>

                <span style={{ fontSize: '10px', color: 'var(--giq-steel)', flexShrink: 0 }}>
                  {activity.time}
                </span>
              </div>
            ))}
          </div>

          {/* Quick stats at bottom */}
          <div
            style={{
              marginTop: '20px',
              padding: '16px',
              borderRadius: 'var(--giq-radius)',
              background: 'var(--giq-obsidian)',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
            }}
          >
            <div>
              <div style={{ fontSize: '10px', color: 'var(--giq-steel)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Active Users</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--giq-text-bright)', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>50</div>
            </div>
            <div>
              <div style={{ fontSize: '10px', color: 'var(--giq-steel)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Risks Prevented</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--giq-green)', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>5</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
