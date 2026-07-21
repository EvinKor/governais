'use client';

import React, { useState } from 'react';
import RiskBadge from '../components/RiskBadge';
import {
  AuditIcon,
  UserIcon,
  BrainIcon,
  CheckIcon,
  BlockIcon,
  MaskIcon,
  FilterIcon,
  SearchIcon,
} from '../components/SVGIcons';

interface AuditEntry {
  id: string;
  timestamp: string;
  user: string;
  department: string;
  action: string;
  model: string;
  tokensIn: number;
  tokensOut: number;
  risk: 'low' | 'medium' | 'high' | 'critical';
  outcome: 'approved' | 'blocked' | 'masked';
  detail: string;
}

const auditData: AuditEntry[] = [
  { id: '1', timestamp: '2025-07-21 14:45:32', user: 'John D.', department: 'Engineering', action: 'Code Review', model: 'Claude', tokensIn: 1250, tokensOut: 890, risk: 'low', outcome: 'approved', detail: 'Code review for React component optimization' },
  { id: '2', timestamp: '2025-07-21 14:32:15', user: 'Sarah K.', department: 'Finance', action: 'Data Analysis', model: 'ChatGPT', tokensIn: 3400, tokensOut: 0, risk: 'critical', outcome: 'blocked', detail: 'Attempted payroll data analysis — blocked by DLP policy' },
  { id: '3', timestamp: '2025-07-21 14:18:03', user: 'Mike R.', department: 'Marketing', action: 'Content Generation', model: 'Gemini', tokensIn: 890, tokensOut: 2100, risk: 'low', outcome: 'approved', detail: 'Blog post draft on Q3 product features' },
  { id: '4', timestamp: '2025-07-21 13:55:47', user: 'Lisa W.', department: 'HR', action: 'Resume Summary', model: 'Claude', tokensIn: 2100, tokensOut: 1500, risk: 'medium', outcome: 'masked', detail: 'Candidate resume summarized with PII masked' },
  { id: '5', timestamp: '2025-07-21 13:42:21', user: 'Tom H.', department: 'Engineering', action: 'Debug Assistance', model: 'GPT-5', tokensIn: 5600, tokensOut: 3200, risk: 'low', outcome: 'approved', detail: 'Debugging memory leak in Node.js microservice' },
  { id: '6', timestamp: '2025-07-21 13:28:10', user: 'Amy C.', department: 'Legal', action: 'Contract Review', model: 'Claude', tokensIn: 780, tokensOut: 0, risk: 'high', outcome: 'blocked', detail: 'Confidential contract terms — blocked by legal policy' },
  { id: '7', timestamp: '2025-07-21 12:55:33', user: 'David L.', department: 'Operations', action: 'Process Analysis', model: 'GPT-5', tokensIn: 1800, tokensOut: 2400, risk: 'low', outcome: 'approved', detail: 'Supply chain optimization analysis' },
  { id: '8', timestamp: '2025-07-21 12:30:18', user: 'Emily Chen', department: 'HR', action: 'Policy Draft', model: 'Claude', tokensIn: 920, tokensOut: 3100, risk: 'low', outcome: 'approved', detail: 'Remote work policy draft generation' },
  { id: '9', timestamp: '2025-07-21 11:45:02', user: 'Alex T.', department: 'Marketing', action: 'SEO Analysis', model: 'Gemini', tokensIn: 1500, tokensOut: 1800, risk: 'low', outcome: 'approved', detail: 'Website content SEO optimization suggestions' },
  { id: '10', timestamp: '2025-07-21 11:15:44', user: 'Rachel P.', department: 'Finance', action: 'Report Summary', model: 'ChatGPT', tokensIn: 4200, tokensOut: 2800, risk: 'medium', outcome: 'masked', detail: 'Quarterly financial report summarized with amounts redacted' },
  { id: '11', timestamp: '2025-07-21 10:58:12', user: 'James W.', department: 'Engineering', action: 'Architecture Review', model: 'Claude', tokensIn: 3800, tokensOut: 4500, risk: 'low', outcome: 'approved', detail: 'Microservices architecture review and recommendations' },
  { id: '12', timestamp: '2025-07-21 10:30:55', user: 'Maria G.', department: 'HR', action: 'Candidate Screening', model: 'GPT-5', tokensIn: 1600, tokensOut: 900, risk: 'high', outcome: 'masked', detail: 'AI-assisted candidate evaluation with bias checks applied' },
];

const outcomeConfig = {
  approved: { label: 'Approved', icon: <CheckIcon size={12} />, color: 'var(--giq-green)', bg: 'var(--giq-green-glow)' },
  blocked: { label: 'Blocked', icon: <BlockIcon size={12} />, color: 'var(--giq-red)', bg: 'var(--giq-red-glow)' },
  masked: { label: 'Masked', icon: <MaskIcon size={12} />, color: 'var(--giq-amber)', bg: 'var(--giq-amber-glow)' },
};

export default function AuditPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState<string>('all');
  const [outcomeFilter, setOutcomeFilter] = useState<string>('all');
  const [deptFilter, setDeptFilter] = useState<string>('all');

  const filtered = auditData.filter((entry) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (
        !entry.user.toLowerCase().includes(q) &&
        !entry.action.toLowerCase().includes(q) &&
        !entry.detail.toLowerCase().includes(q) &&
        !entry.model.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    if (riskFilter !== 'all' && entry.risk !== riskFilter) return false;
    if (outcomeFilter !== 'all' && entry.outcome !== outcomeFilter) return false;
    if (deptFilter !== 'all' && entry.department !== deptFilter) return false;
    return true;
  });

  const departments = [...new Set(auditData.map((e) => e.department))];

  const totalTokens = filtered.reduce((sum, e) => sum + e.tokensIn + e.tokensOut, 0);

  return (
    <div style={{ padding: 'var(--giq-page-padding)', maxWidth: '1200px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px', animation: 'giq-fadeIn 0.5s ease-out' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <AuditIcon size={24} color="var(--giq-cyan)" />
          <h1 className="giq-heading" style={{ fontSize: '26px', margin: 0 }}>Audit Trail</h1>
        </div>
        <p style={{ color: 'var(--giq-muted)', fontSize: '14px', margin: 0, marginLeft: '34px' }}>
          Complete chronological record of every AI interaction across the organization.
        </p>
      </div>

      {/* Filters Bar */}
      <div
        className="giq-card"
        style={{
          padding: '16px 20px',
          marginBottom: '20px',
          animation: 'giq-fadeIn 0.5s ease-out 100ms both',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <FilterIcon size={16} color="var(--giq-muted)" />

          {/* Search */}
          <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
            <div style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--giq-steel)', display: 'flex' }}>
              <SearchIcon size={14} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search users, actions, models..."
              style={{
                width: '100%',
                padding: '8px 12px 8px 30px',
                borderRadius: 'var(--giq-radius)',
                border: '1px solid var(--giq-glass-border)',
                background: 'var(--giq-obsidian)',
                color: 'var(--giq-text-bright)',
                fontSize: '12px',
                fontFamily: 'inherit',
                outline: 'none',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--giq-cyan)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--giq-glass-border)')}
            />
          </div>

          <FilterSelect value={riskFilter} onChange={(v) => setRiskFilter(v)} options={[{ value: 'all', label: 'All Risks' }, { value: 'low', label: 'Low' }, { value: 'medium', label: 'Medium' }, { value: 'high', label: 'High' }, { value: 'critical', label: 'Critical' }]} />
          <FilterSelect value={outcomeFilter} onChange={(v) => setOutcomeFilter(v)} options={[{ value: 'all', label: 'All Outcomes' }, { value: 'approved', label: 'Approved' }, { value: 'blocked', label: 'Blocked' }, { value: 'masked', label: 'Masked' }]} />
          <FilterSelect value={deptFilter} onChange={(v) => setDeptFilter(v)} options={[{ value: 'all', label: 'All Depts' }, ...departments.map((d) => ({ value: d, label: d }))]} />

          {/* Results count */}
          <span style={{ fontSize: '11px', color: 'var(--giq-muted)', whiteSpace: 'nowrap' }}>
            {filtered.length} entries &middot; {totalTokens.toLocaleString()} tokens
          </span>
        </div>
      </div>

      {/* Audit Table */}
      <div
        className="giq-card"
        style={{
          animation: 'giq-fadeIn 0.5s ease-out 200ms both',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '150px 1fr 0.7fr 0.8fr 0.8fr 0.8fr 0.7fr 100px',
            padding: '12px 20px',
            fontSize: '10px',
            fontWeight: 600,
            color: 'var(--giq-steel)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            borderBottom: '1px solid var(--giq-glass-border)',
            background: 'rgba(12, 16, 23, 0.5)',
          }}
        >
          <span>Timestamp</span>
          <span>User</span>
          <span>Action</span>
          <span>Model</span>
          <span>Tokens</span>
          <span>Risk</span>
          <span>Outcome</span>
          <span></span>
        </div>

        {/* Rows */}
        {filtered.map((entry, i) => {
          const oc = outcomeConfig[entry.outcome];
          return (
            <div
              key={entry.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '150px 1fr 0.7fr 0.8fr 0.8fr 0.8fr 0.7fr 100px',
                padding: '12px 20px',
                alignItems: 'center',
                borderBottom: i < filtered.length - 1 ? '1px solid rgba(58, 69, 89, 0.15)' : 'none',
                transition: 'background 0.2s',
                animation: `giq-fadeIn 0.3s ease-out ${100 + i * 40}ms both`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(196, 208, 224, 0.03)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              {/* Timestamp */}
              <span style={{ fontSize: '11px', color: 'var(--giq-muted)', fontFamily: 'monospace' }}>
                {entry.timestamp.split(' ')[1]}
              </span>

              {/* User */}
              <div>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--giq-text-bright)' }}>
                  {entry.user}
                </span>
                <span style={{ fontSize: '11px', color: 'var(--giq-steel)', marginLeft: '6px' }}>
                  {entry.department}
                </span>
              </div>

              {/* Action */}
              <span style={{ fontSize: '12px', color: 'var(--giq-text-dim)' }}>{entry.action}</span>

              {/* Model */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--giq-text-dim)' }}>
                <BrainIcon size={12} />
                {entry.model}
              </div>

              {/* Tokens */}
              <div style={{ fontSize: '11px', color: 'var(--giq-muted)' }}>
                <span style={{ color: 'var(--giq-text-dim)' }}>{entry.tokensIn.toLocaleString()}</span>
                {entry.tokensOut > 0 && (
                  <>
                    <span style={{ margin: '0 2px' }}>/</span>
                    <span>{entry.tokensOut.toLocaleString()}</span>
                  </>
                )}
              </div>

              {/* Risk */}
              <RiskBadge level={entry.risk} />

              {/* Outcome */}
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '3px 8px',
                  borderRadius: '100px',
                  fontSize: '10px',
                  fontWeight: 600,
                  background: oc.bg,
                  color: oc.color,
                }}
              >
                {oc.icon}
                {oc.label}
              </span>

              {/* Detail tooltip trigger */}
              <div
                style={{
                  fontSize: '11px',
                  color: 'var(--giq-steel)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
                title={entry.detail}
              >
                {entry.detail}
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--giq-muted)', fontSize: '13px' }}>
            No entries match your filters.
          </div>
        )}
      </div>
    </div>
  );
}

function FilterSelect({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: '7px 28px 7px 10px',
        borderRadius: 'var(--giq-radius)',
        border: '1px solid var(--giq-glass-border)',
        background: 'var(--giq-obsidian)',
        color: 'var(--giq-text-dim)',
        fontSize: '11px',
        fontFamily: 'inherit',
        fontWeight: 600,
        outline: 'none',
        cursor: 'pointer',
        appearance: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='8' height='5' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%235a6a84' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 10px center',
        transition: 'border-color 0.2s',
      }}
      onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--giq-cyan)')}
      onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--giq-glass-border)')}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
