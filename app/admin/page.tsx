'use client';

import React, { useState } from 'react';
import RiskBadge from '../components/RiskBadge';
import Modal from '../components/Modal';
import {
  ShieldIcon,
  CheckIcon,
  CrossIcon,
  UserIcon,
  ModelIcon,
  LockIcon,
} from '../components/SVGIcons';

interface AccessRequest {
  id: string;
  employee: string;
  department: string;
  model: string;
  provider: string;
  purpose: string;
  risk: 'low' | 'medium' | 'high' | 'critical';
  estimatedCost: string;
  requestedDate: string;
  usage: string;
  status: 'pending' | 'approved' | 'rejected';
}

const initialRequests: AccessRequest[] = [
  {
    id: 'REQ-001',
    employee: 'John',
    department: 'Engineering',
    model: 'Claude',
    provider: 'Anthropic',
    purpose: 'Software documentation and code review assistance',
    risk: 'low',
    estimatedCost: '$20/month',
    requestedDate: '2025-07-20',
    usage: '5,000 tokens/day',
    status: 'pending',
  },
  {
    id: 'REQ-002',
    employee: 'Sarah',
    department: 'Finance',
    model: 'GPT-5',
    provider: 'OpenAI',
    purpose: 'Financial report analysis and forecasting',
    risk: 'high',
    estimatedCost: '$80/month',
    requestedDate: '2025-07-19',
    usage: '15,000 tokens/day',
    status: 'pending',
  },
  {
    id: 'REQ-003',
    employee: 'Mike',
    department: 'Marketing',
    model: 'DeepSeek',
    provider: 'DeepSeek',
    purpose: 'Content generation and campaign copy',
    risk: 'low',
    estimatedCost: '$15/month',
    requestedDate: '2025-07-18',
    usage: '3,000 tokens/day',
    status: 'pending',
  },
];

export default function AdminApprovalPage() {
  const [requests, setRequests] = useState(initialRequests);
  const [permissionModal, setPermissionModal] = useState<AccessRequest | null>(null);

  function handleApprove(id: string) {
    const req = requests.find((r) => r.id === id);
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'approved' as const } : r)));
    if (req) setPermissionModal(req);
  }

  function handleReject(id: string) {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'rejected' as const } : r)));
  }

  const pending = requests.filter((r) => r.status === 'pending');
  const processed = requests.filter((r) => r.status !== 'pending');

  return (
    <div style={{ padding: 'var(--giq-page-padding)', maxWidth: '1200px' }}>
      {/* Header */}
      <div style={{ marginBottom: '36px', animation: 'giq-fadeIn 0.5s ease-out' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <ShieldIcon size={24} color="var(--giq-cyan)" />
          <h1 className="giq-heading" style={{ fontSize: '26px', margin: 0 }}>
            Admin Approval
          </h1>
          {pending.length > 0 && (
            <span
              style={{
                padding: '3px 10px',
                borderRadius: '100px',
                background: 'var(--giq-amber-glow)',
                color: 'var(--giq-amber)',
                fontSize: '12px',
                fontWeight: 700,
              }}
            >
              {pending.length} Pending
            </span>
          )}
        </div>
        <p style={{ color: 'var(--giq-muted)', fontSize: '14px', margin: 0, marginLeft: '34px' }}>
          Review and approve AI model access requests from employees.
        </p>
      </div>

      {/* Pending Requests */}
      {pending.length > 0 && (
        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--giq-amber)', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 16px' }}>
            Pending Requests
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {pending.map((req, i) => (
              <div
                key={req.id}
                className="giq-card"
                style={{
                  padding: '24px',
                  animation: `giq-fadeIn 0.5s ease-out ${100 + i * 80}ms both`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
                  {/* Left: info */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: 1, minWidth: '300px' }}>
                    {/* Avatar */}
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, var(--giq-cyan-dim), var(--giq-blue))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--giq-obsidian)',
                        fontSize: '14px',
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {req.employee[0]}
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--giq-text-bright)', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>
                          {req.employee}
                        </span>
                        <span style={{ fontSize: '11px', color: 'var(--giq-muted)', padding: '2px 8px', background: 'var(--giq-graphite)', borderRadius: '100px' }}>
                          {req.department}
                        </span>
                      </div>
                      <div style={{ fontSize: '13px', color: 'var(--giq-text-dim)', marginBottom: '2px' }}>
                        {req.purpose}
                      </div>
                    </div>
                  </div>

                  {/* Center: details */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
                    <DetailPill label="Model" value={req.model} />
                    <DetailPill label="Cost" value={req.estimatedCost} />
                    <DetailPill label="Usage" value={req.usage} />
                    <div>
                      <div style={{ fontSize: '10px', color: 'var(--giq-steel)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Risk</div>
                      <RiskBadge level={req.risk} />
                    </div>
                  </div>

                  {/* Right: actions */}
                  <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                    <ActionButton
                      label="Approve"
                      icon={<CheckIcon size={14} />}
                      bg="var(--giq-green)"
                      onClick={() => handleApprove(req.id)}
                    />
                    <ActionButton
                      label="Reject"
                      icon={<CrossIcon size={14} />}
                      bg="var(--giq-red)"
                      onClick={() => handleReject(req.id)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Processed */}
      {processed.length > 0 && (
        <section>
          <h2 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--giq-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 16px' }}>
            Processed Requests
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {processed.map((req) => (
              <div
                key={req.id}
                className="giq-card"
                style={{
                  padding: '16px 24px',
                  opacity: 0.7,
                  animation: 'giq-fadeIn 0.4s ease-out',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--giq-text-dim)' }}>{req.employee}</span>
                    <span style={{ fontSize: '12px', color: 'var(--giq-muted)' }}>{req.department}</span>
                    <span style={{ fontSize: '12px', color: 'var(--giq-muted)' }}>{req.model}</span>
                  </div>

                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 10px',
                      borderRadius: '100px',
                      fontSize: '11px',
                      fontWeight: 600,
                      background: req.status === 'approved' ? 'var(--giq-green-glow)' : 'var(--giq-red-glow)',
                      color: req.status === 'approved' ? 'var(--giq-green)' : 'var(--giq-red)',
                    }}
                  >
                    {req.status === 'approved' ? <CheckIcon size={12} /> : <CrossIcon size={12} />}
                    {req.status === 'approved' ? 'Approved' : 'Rejected'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Permission Created Modal */}
      <Modal
        open={permissionModal !== null}
        onClose={() => setPermissionModal(null)}
        title="Permission Created"
        width="480px"
      >
        {permissionModal && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 16px',
                borderRadius: 'var(--giq-radius)',
                background: 'var(--giq-green-glow)',
                color: 'var(--giq-green)',
                fontSize: '13px',
                fontWeight: 600,
              }}
            >
              <CheckIcon size={16} />
              Access approved for {permissionModal.employee}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <PermissionRow icon={<UserIcon size={16} />} label="Employee" value={permissionModal.employee} />
              <PermissionRow icon={<ModelIcon size={16} />} label="Allowed Model" value={`${permissionModal.model} Sonnet`} />
              <PermissionRow icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7V12H16" strokeLinecap="round" strokeLinejoin="round"/></svg>} label="Daily Limit" value="50,000 tokens" />

              <div style={{ borderTop: '1px solid var(--giq-glass-border)', paddingTop: '12px' }}>
                <div style={{ fontSize: '11px', color: 'var(--giq-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                  Data Access Policy
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  <PolicyTag label="Public" allowed />
                  <PolicyTag label="Internal" allowed />
                  <PolicyTag label="Customer Data" allowed={false} />
                  <PolicyTag label="Financial Data" allowed={false} />
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function DetailPill({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: '10px', color: 'var(--giq-steel)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>{label}</div>
      <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--giq-text-bright)' }}>{value}</div>
    </div>
  );
}

function ActionButton({ label, icon, bg, onClick }: { label: string; icon: React.ReactNode; bg: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 16px',
        borderRadius: 'var(--giq-radius)',
        background: bg,
        color: 'var(--giq-obsidian)',
        border: 'none',
        fontSize: '12px',
        fontWeight: 700,
        cursor: 'pointer',
        transition: 'all 0.2s',
        fontFamily: 'inherit',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.opacity = '0.85';
        e.currentTarget.style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.opacity = '1';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {icon}
      {label}
    </button>
  );
}

function PermissionRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', borderRadius: 'var(--giq-radius)', background: 'var(--giq-obsidian)' }}>
      <span style={{ color: 'var(--giq-cyan)', flexShrink: 0, display: 'flex' }}>{icon}</span>
      <span style={{ fontSize: '12px', color: 'var(--giq-muted)', minWidth: '100px' }}>{label}</span>
      <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--giq-text-bright)' }}>{value}</span>
    </div>
  );
}

function PolicyTag({ label, allowed }: { label: string; allowed: boolean }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: '4px 10px',
        borderRadius: '100px',
        fontSize: '11px',
        fontWeight: 600,
        background: allowed ? 'var(--giq-green-glow)' : 'var(--giq-red-glow)',
        color: allowed ? 'var(--giq-green)' : 'var(--giq-red)',
      }}
    >
      {allowed ? (
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12L10 17L19 7"/></svg>
      ) : (
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M18 6L6 18"/><path d="M6 6L18 18"/></svg>
      )}
      {label}
    </span>
  );
}
