'use client';

import React, { useState } from 'react';
import RiskBadge from '../components/RiskBadge';
import Modal from '../components/Modal';
import {
  AlertIcon,
  UserIcon,
  BrainIcon,
  ShieldIcon,
  ReviewIcon,
  ExceptionIcon,
  PolicyIcon,
  ClockIcon,
} from '../components/SVGIcons';

interface Incident {
  id: string;
  number: number;
  user: string;
  department: string;
  model: string;
  issue: string;
  issueDetail: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  status: 'open' | 'reviewing' | 'resolved';
  prompt?: string;
}

const incidents: Incident[] = [
  {
    id: '1',
    number: 1045,
    user: 'Sarah',
    department: 'Finance',
    model: 'ChatGPT',
    issue: 'Sensitive Financial Data',
    issueDetail: 'Employee attempted to send payroll spreadsheet data including employee salaries, bank details, and tax information to an external AI model.',
    severity: 'critical',
    timestamp: '2025-07-21 14:32',
    status: 'open',
    prompt: 'Analyze this payroll spreadsheet:\nEmployee: John Doe\nSalary: $85,000\nBank: CIMB 1234567890\nTax ID: TX-9901234',
  },
  {
    id: '2',
    number: 1044,
    user: 'Alex',
    department: 'Legal',
    model: 'Claude',
    issue: 'Confidential Contract Data',
    issueDetail: 'Legal department user attempted to process confidential client contract terms through AI for summary generation.',
    severity: 'high',
    timestamp: '2025-07-21 11:15',
    status: 'reviewing',
    prompt: 'Summarize the key terms of this NDA between CompanyX and our client...',
  },
  {
    id: '3',
    number: 1043,
    user: 'Tom',
    department: 'Engineering',
    model: 'GPT-5',
    issue: 'API Key Exposure',
    issueDetail: 'Developer included production API keys and database credentials in a code review prompt sent to AI.',
    severity: 'high',
    timestamp: '2025-07-21 09:45',
    status: 'resolved',
  },
  {
    id: '4',
    number: 1042,
    user: 'Maria',
    department: 'HR',
    model: 'Gemini',
    issue: 'Employee PII',
    issueDetail: 'HR staff attempted to process employee performance reviews containing personal identifiers and health information.',
    severity: 'medium',
    timestamp: '2025-07-20 16:20',
    status: 'resolved',
  },
  {
    id: '5',
    number: 1041,
    user: 'David',
    department: 'Marketing',
    model: 'Claude',
    issue: 'Customer Contact Data',
    issueDetail: 'Marketing team member pasted a customer mailing list with names, emails, and phone numbers into AI for segmentation analysis.',
    severity: 'medium',
    timestamp: '2025-07-20 13:50',
    status: 'resolved',
  },
];

const statusConfig = {
  open: { label: 'Open', color: 'var(--giq-red)', bg: 'var(--giq-red-glow)' },
  reviewing: { label: 'Reviewing', color: 'var(--giq-amber)', bg: 'var(--giq-amber-glow)' },
  resolved: { label: 'Resolved', color: 'var(--giq-green)', bg: 'var(--giq-green-glow)' },
};

export default function IncidentsPage() {
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [localIncidents, setLocalIncidents] = useState(incidents);

  function handleAction(action: string, incidentId: string) {
    if (action === 'resolve') {
      setLocalIncidents((prev) =>
        prev.map((inc) => (inc.id === incidentId ? { ...inc, status: 'resolved' as const } : inc))
      );
      setSelectedIncident(null);
    } else if (action === 'review') {
      setLocalIncidents((prev) =>
        prev.map((inc) => (inc.id === incidentId ? { ...inc, status: 'reviewing' as const } : inc))
      );
    }
  }

  const openCount = localIncidents.filter((i) => i.status === 'open').length;
  const criticalCount = localIncidents.filter((i) => i.severity === 'critical' && i.status !== 'resolved').length;

  return (
    <div style={{ padding: 'var(--giq-page-padding)', maxWidth: '1200px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px', animation: 'giq-fadeIn 0.5s ease-out' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <AlertIcon size={24} color="var(--giq-red)" />
          <h1 className="giq-heading" style={{ fontSize: '26px', margin: 0 }}>Incident Management</h1>
          {openCount > 0 && (
            <span
              style={{
                padding: '3px 10px',
                borderRadius: '100px',
                background: 'var(--giq-red-glow)',
                color: 'var(--giq-red)',
                fontSize: '12px',
                fontWeight: 700,
                animation: 'giq-pulse 2s ease-in-out infinite',
              }}
            >
              {openCount} Open
            </span>
          )}
          {criticalCount > 0 && (
            <span
              style={{
                padding: '3px 10px',
                borderRadius: '100px',
                background: 'rgba(240, 72, 72, 0.25)',
                color: 'var(--giq-red)',
                fontSize: '12px',
                fontWeight: 700,
              }}
            >
              {criticalCount} Critical
            </span>
          )}
        </div>
        <p style={{ color: 'var(--giq-muted)', fontSize: '14px', margin: 0, marginLeft: '34px' }}>
          Security incidents detected by the AI Gateway — review, investigate, and take action.
        </p>
      </div>

      {/* Incident Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {localIncidents.map((incident, i) => {
          const st = statusConfig[incident.status];
          return (
            <div
              key={incident.id}
              className="giq-card"
              style={{
                padding: '20px 24px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                animation: `giq-fadeIn 0.5s ease-out ${100 + i * 80}ms both`,
              }}
              onClick={() => setSelectedIncident(incident)}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--giq-glass-border)';
                (e.currentTarget as HTMLDivElement).style.background = 'var(--giq-slate)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--giq-glass-border)';
                (e.currentTarget as HTMLDivElement).style.background = 'var(--giq-charcoal)';
              }}
            >
              {/* Accent for severity */}
              {(incident.severity === 'critical' || incident.severity === 'high') && (
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: incident.severity === 'critical'
                      ? 'linear-gradient(90deg, var(--giq-red), transparent 50%)'
                      : 'linear-gradient(90deg, var(--giq-amber), transparent 50%)',
                  }}
                />
              )}

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, minWidth: '250px' }}>
                  {/* Incident number */}
                  <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--giq-muted)', fontFamily: 'monospace', minWidth: '60px' }}>
                    #{incident.number}
                  </div>

                  {/* Severity */}
                  <RiskBadge level={incident.severity} />

                  {/* Issue */}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--giq-text-bright)', marginBottom: '2px' }}>
                      {incident.issue}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--giq-muted)' }}>
                      {incident.user} &middot; {incident.department} &middot; {incident.model}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--giq-steel)' }}>
                    {incident.timestamp}
                  </span>

                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 10px',
                      borderRadius: '100px',
                      fontSize: '11px',
                      fontWeight: 600,
                      background: st.bg,
                      color: st.color,
                    }}
                  >
                    {st.label}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Incident Detail Modal */}
      <Modal
        open={selectedIncident !== null}
        onClose={() => setSelectedIncident(null)}
        title={`Incident #${selectedIncident?.number ?? ''}`}
        width="600px"
      >
        {selectedIncident && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Severity Banner */}
            {selectedIncident.severity === 'critical' && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 16px',
                  borderRadius: 'var(--giq-radius)',
                  background: 'rgba(240, 72, 72, 0.12)',
                  border: '1px solid rgba(240, 72, 72, 0.2)',
                  color: 'var(--giq-red)',
                  fontSize: '13px',
                  fontWeight: 600,
                  animation: 'giq-pulse 2s ease-in-out infinite',
                }}
              >
                <AlertIcon size={16} />
                Critical Severity — Immediate Action Required
              </div>
            )}

            {/* Details Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <DetailRow icon={<UserIcon size={14} />} label="User" value={selectedIncident.user} />
              <DetailRow icon={<ShieldIcon size={14} />} label="Department" value={selectedIncident.department} />
              <DetailRow icon={<BrainIcon size={14} />} label="Model" value={selectedIncident.model} />
              <DetailRow icon={<ClockIcon size={14} />} label="Time" value={selectedIncident.timestamp} />
            </div>

            {/* Issue */}
            <div>
              <div style={{ fontSize: '11px', color: 'var(--giq-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>
                Issue Details
              </div>
              <div style={{ fontSize: '13px', color: 'var(--giq-text)', lineHeight: 1.6, padding: '12px 14px', borderRadius: 'var(--giq-radius)', background: 'var(--giq-obsidian)' }}>
                {selectedIncident.issueDetail}
              </div>
            </div>

            {/* Prompt that triggered */}
            {selectedIncident.prompt && (
              <div>
                <div style={{ fontSize: '11px', color: 'var(--giq-red)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>
                  Blocked Prompt
                </div>
                <div
                  style={{
                    fontSize: '12px',
                    color: 'var(--giq-text-dim)',
                    lineHeight: 1.6,
                    padding: '12px 14px',
                    borderRadius: 'var(--giq-radius)',
                    background: 'rgba(240, 72, 72, 0.06)',
                    border: '1px solid rgba(240, 72, 72, 0.12)',
                    fontFamily: 'monospace',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {selectedIncident.prompt}
                </div>
              </div>
            )}

            {/* Severity + Status */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <RiskBadge level={selectedIncident.severity} />
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: '100px',
                  fontSize: '11px',
                  fontWeight: 600,
                  background: statusConfig[selectedIncident.status].bg,
                  color: statusConfig[selectedIncident.status].color,
                }}
              >
                {statusConfig[selectedIncident.status].label}
              </span>
            </div>

            {/* Actions */}
            {selectedIncident.status !== 'resolved' && (
              <div>
                <div style={{ fontSize: '11px', color: 'var(--giq-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>
                  Actions
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <ActionBtn
                    icon={<ReviewIcon size={14} />}
                    label="Review"
                    color="var(--giq-cyan)"
                    onClick={() => handleAction('review', selectedIncident.id)}
                  />
                  <ActionBtn
                    icon={<ExceptionIcon size={14} />}
                    label="Approve Exception"
                    color="var(--giq-amber)"
                    onClick={() => handleAction('resolve', selectedIncident.id)}
                  />
                  <ActionBtn
                    icon={<PolicyIcon size={14} />}
                    label="Update Policy"
                    color="var(--giq-blue)"
                    onClick={() => handleAction('resolve', selectedIncident.id)}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

function DetailRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: 'var(--giq-radius-sm)', background: 'var(--giq-obsidian)' }}>
      <span style={{ color: 'var(--giq-cyan)', flexShrink: 0, display: 'flex' }}>{icon}</span>
      <span style={{ fontSize: '11px', color: 'var(--giq-muted)', minWidth: '70px' }}>{label}</span>
      <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--giq-text-bright)' }}>{value}</span>
    </div>
  );
}

function ActionBtn({ icon, label, color, onClick }: { icon: React.ReactNode; label: string; color: string; onClick: () => void }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 16px',
        borderRadius: 'var(--giq-radius)',
        background: `color-mix(in srgb, ${color} 15%, transparent)`,
        color: color,
        border: `1px solid color-mix(in srgb, ${color} 25%, transparent)`,
        fontSize: '12px',
        fontWeight: 600,
        cursor: 'pointer',
        fontFamily: 'inherit',
        transition: 'all 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = `color-mix(in srgb, ${color} 25%, transparent)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = `color-mix(in srgb, ${color} 15%, transparent)`;
      }}
    >
      {icon}
      {label}
    </button>
  );
}
