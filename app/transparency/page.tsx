'use client';

import React, { useState } from 'react';
import RiskBadge from '../components/RiskBadge';
import Modal from '../components/Modal';
import {
  TransparencyIcon,
  BrainIcon,
  UserIcon,
  CheckIcon,
  ClockIcon,
  ReviewIcon,
  ShieldIcon,
} from '../components/SVGIcons';

interface AIDecision {
  id: string;
  subject: string;
  subjectType: string;
  aiTool: string;
  purpose: string;
  aiReasoning: string;
  score?: number;
  humanReview: 'required' | 'completed' | 'pending';
  department: string;
  timestamp: string;
  risk: 'low' | 'medium' | 'high';
  reviewer?: string;
  reviewNotes?: string;
}

const decisions: AIDecision[] = [
  {
    id: '1',
    subject: 'John',
    subjectType: 'Candidate',
    aiTool: 'GPT-5',
    purpose: 'Resume Ranking',
    aiReasoning: 'Candidate scored 82% based on: technical skills match (90%), experience relevance (78%), education alignment (75%), and cultural fit indicators (85%).',
    score: 82,
    humanReview: 'required',
    department: 'HR',
    timestamp: '2025-07-21 10:30',
    risk: 'high',
  },
  {
    id: '2',
    subject: 'Emily Chen',
    subjectType: 'Candidate',
    aiTool: 'Claude',
    purpose: 'Interview Analysis',
    aiReasoning: 'Communication skills rated 4.2/5. Technical depth rated 3.8/5. Problem-solving approach demonstrated structured thinking with minor gaps in system design knowledge.',
    score: 76,
    humanReview: 'completed',
    department: 'HR',
    timestamp: '2025-07-20 15:45',
    risk: 'medium',
    reviewer: 'Linda Park',
    reviewNotes: 'AI assessment aligned with interviewer feedback. Proceeding to final round.',
  },
  {
    id: '3',
    subject: 'Invoice #89234',
    subjectType: 'Transaction',
    aiTool: 'GPT-5',
    purpose: 'Fraud Detection',
    aiReasoning: 'Transaction flagged with 67% fraud probability. Anomaly detected: vendor billing pattern inconsistent with historical data. Amount exceeds 3x average for this category.',
    score: 67,
    humanReview: 'pending',
    department: 'Finance',
    timestamp: '2025-07-21 09:15',
    risk: 'high',
  },
  {
    id: '4',
    subject: 'Product Campaign Q3',
    subjectType: 'Campaign',
    aiTool: 'Gemini',
    purpose: 'Content Optimization',
    aiReasoning: 'Recommended adjusting headline tone for 18% higher engagement prediction. Suggested A/B variants based on competitor analysis and audience sentiment patterns.',
    score: 91,
    humanReview: 'completed',
    department: 'Marketing',
    timestamp: '2025-07-19 14:00',
    risk: 'low',
    reviewer: 'Michael Torres',
    reviewNotes: 'Good recommendations. Implemented variant B with minor tone adjustments.',
  },
  {
    id: '5',
    subject: 'Security Patch CR-451',
    subjectType: 'Code Review',
    aiTool: 'Claude',
    purpose: 'Vulnerability Assessment',
    aiReasoning: 'Patch addresses CVE-2025-3421. Code review indicates no regression risks. Dependency chain verified. Deployment safe for production.',
    score: 95,
    humanReview: 'completed',
    department: 'Engineering',
    timestamp: '2025-07-19 11:30',
    risk: 'low',
    reviewer: 'James Wong',
    reviewNotes: 'AI review accurate. Approved for deployment.',
  },
];

const reviewConfig = {
  required: { label: 'Human Review Required', color: 'var(--giq-red)', bg: 'var(--giq-red-glow)' },
  pending: { label: 'Review Pending', color: 'var(--giq-amber)', bg: 'var(--giq-amber-glow)' },
  completed: { label: 'Review Completed', color: 'var(--giq-green)', bg: 'var(--giq-green-glow)' },
};

export default function TransparencyPage() {
  const [selectedDecision, setSelectedDecision] = useState<AIDecision | null>(null);
  const [requestedReviews, setRequestedReviews] = useState<string[]>([]);

  function handleRequestReview(id: string) {
    setRequestedReviews((prev) => [...prev, id]);
  }

  return (
    <div style={{ padding: 'var(--giq-page-padding)', maxWidth: '1200px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px', animation: 'giq-fadeIn 0.5s ease-out' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <TransparencyIcon size={24} color="var(--giq-cyan)" />
          <h1 className="giq-heading" style={{ fontSize: '26px', margin: 0 }}>Responsible AI</h1>
        </div>
        <p style={{ color: 'var(--giq-muted)', fontSize: '14px', margin: 0, marginLeft: '34px' }}>
          Transparency and accountability for every AI-assisted decision. Ensuring fairness, explainability, and human oversight.
        </p>
      </div>

      {/* Principles Banner */}
      <div
        className="giq-card"
        style={{
          padding: '20px 24px',
          marginBottom: '24px',
          animation: 'giq-fadeIn 0.5s ease-out 100ms both',
        }}
      >
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          <PrincipleItem icon={<TransparencyIcon size={16} />} title="Transparency" desc="Full visibility into AI reasoning" />
          <PrincipleItem icon={<ShieldIcon size={16} />} title="Accountability" desc="Clear ownership and audit trails" />
          <PrincipleItem icon={<UserIcon size={16} />} title="Human Oversight" desc="Required human review for high-impact decisions" />
          <PrincipleItem icon={<ReviewIcon size={16} />} title="Right to Redress" desc="Affected parties can request explanations" />
        </div>
      </div>

      {/* Decisions Table */}
      <div
        className="giq-card"
        style={{
          padding: '24px',
          animation: 'giq-fadeIn 0.5s ease-out 200ms both',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: 'var(--giq-text-bright)', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>
            AI-Assisted Decisions
          </h2>
          <span style={{ fontSize: '11px', color: 'var(--giq-muted)' }}>
            {decisions.length} decisions tracked
          </span>
        </div>

        {/* Table Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr 1fr 0.6fr 0.8fr 1fr',
            padding: '8px 12px',
            fontSize: '10px',
            fontWeight: 600,
            color: 'var(--giq-steel)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            borderBottom: '1px solid var(--giq-glass-border)',
          }}
        >
          <span>Subject</span>
          <span>AI Tool</span>
          <span>Purpose</span>
          <span>Score</span>
          <span>Risk</span>
          <span>Human Review</span>
        </div>

        {/* Rows */}
        {decisions.map((decision, i) => {
          const rc = reviewConfig[decision.humanReview];
          const reviewRequested = requestedReviews.includes(decision.id);

          return (
            <div
              key={decision.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '1.2fr 0.8fr 1fr 0.6fr 0.8fr 1fr',
                padding: '14px 12px',
                alignItems: 'center',
                borderBottom: i < decisions.length - 1 ? '1px solid rgba(58, 69, 89, 0.2)' : 'none',
                cursor: 'pointer',
                transition: 'background 0.2s',
                animation: `giq-fadeIn 0.4s ease-out ${300 + i * 60}ms both`,
              }}
              onClick={() => setSelectedDecision(decision)}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(196, 208, 224, 0.04)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--giq-text-bright)' }}>{decision.subject}</div>
                <div style={{ fontSize: '11px', color: 'var(--giq-muted)' }}>{decision.subjectType} &middot; {decision.department}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--giq-text-dim)' }}>
                <BrainIcon size={12} />
                {decision.aiTool}
              </div>

              <span style={{ fontSize: '12px', color: 'var(--giq-text-dim)' }}>{decision.purpose}</span>

              {decision.score !== undefined && (
                <span
                  style={{
                    fontSize: '14px',
                    fontWeight: 700,
                    fontFamily: 'var(--font-syne), system-ui, sans-serif',
                    color: decision.score >= 80 ? 'var(--giq-green)' : decision.score >= 60 ? 'var(--giq-amber)' : 'var(--giq-red)',
                  }}
                >
                  {decision.score}%
                </span>
              )}

              <RiskBadge level={decision.risk} />

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '4px 10px',
                  borderRadius: '100px',
                  fontSize: '10px',
                  fontWeight: 600,
                  background: reviewRequested && decision.humanReview === 'required' ? 'var(--giq-amber-glow)' : rc.bg,
                  color: reviewRequested && decision.humanReview === 'required' ? 'var(--giq-amber)' : rc.color,
                }}
              >
                {reviewRequested && decision.humanReview === 'required' ? 'Review Requested' : rc.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Decision Detail Modal */}
      <Modal
        open={selectedDecision !== null}
        onClose={() => setSelectedDecision(null)}
        title="AI-Assisted Decision Detail"
        width="600px"
      >
        {selectedDecision && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Subject header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, var(--giq-cyan-dim), var(--giq-blue))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--giq-obsidian)',
                  fontSize: '16px',
                  fontWeight: 700,
                }}
              >
                {selectedDecision.subject[0]}
              </div>
              <div>
                <div style={{ fontSize: '17px', fontWeight: 700, color: 'var(--giq-text-bright)', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>
                  {selectedDecision.subject}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--giq-muted)' }}>
                  {selectedDecision.subjectType} &middot; {selectedDecision.department} &middot; {selectedDecision.timestamp}
                </div>
              </div>
            </div>

            {/* AI Tool + Purpose */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <InfoBox icon={<BrainIcon size={14} />} label="AI Tool" value={selectedDecision.aiTool} />
              <InfoBox icon={<TransparencyIcon size={14} />} label="Purpose" value={selectedDecision.purpose} />
            </div>

            {/* Score */}
            {selectedDecision.score !== undefined && (
              <div>
                <div style={{ fontSize: '11px', color: 'var(--giq-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                  AI Score
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ flex: 1, height: '8px', borderRadius: '4px', background: 'var(--giq-graphite)', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${selectedDecision.score}%`,
                        borderRadius: '4px',
                        background:
                          selectedDecision.score >= 80 ? 'var(--giq-green)' :
                          selectedDecision.score >= 60 ? 'var(--giq-amber)' :
                          'var(--giq-red)',
                        animation: 'giq-progressFill 0.8s ease-out',
                      }}
                    />
                  </div>
                  <span style={{ fontSize: '18px', fontWeight: 700, fontFamily: 'var(--font-syne), system-ui, sans-serif', color: 'var(--giq-text-bright)', minWidth: '45px' }}>
                    {selectedDecision.score}%
                  </span>
                </div>
              </div>
            )}

            {/* AI Reasoning — Key transparency feature */}
            <div>
              <div style={{ fontSize: '11px', color: 'var(--giq-cyan)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px', fontWeight: 600 }}>
                AI Reasoning (Why?)
              </div>
              <div
                style={{
                  padding: '16px',
                  borderRadius: 'var(--giq-radius)',
                  background: 'var(--giq-cyan-subtle)',
                  border: '1px solid rgba(14, 240, 216, 0.1)',
                  fontSize: '13px',
                  color: 'var(--giq-text)',
                  lineHeight: 1.7,
                }}
              >
                {selectedDecision.aiReasoning}
              </div>
            </div>

            {/* Human Review Status */}
            <div>
              <div style={{ fontSize: '11px', color: 'var(--giq-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                Human Review Status
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: selectedDecision.reviewNotes ? '12px' : '0' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '4px 12px',
                    borderRadius: '100px',
                    fontSize: '11px',
                    fontWeight: 600,
                    background: reviewConfig[selectedDecision.humanReview].bg,
                    color: reviewConfig[selectedDecision.humanReview].color,
                  }}
                >
                  {reviewConfig[selectedDecision.humanReview].label}
                </span>
                {selectedDecision.reviewer && (
                  <span style={{ fontSize: '12px', color: 'var(--giq-muted)' }}>by {selectedDecision.reviewer}</span>
                )}
              </div>

              {selectedDecision.reviewNotes && (
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: 'var(--giq-radius)',
                    background: 'var(--giq-obsidian)',
                    fontSize: '12px',
                    color: 'var(--giq-text-dim)',
                    lineHeight: 1.6,
                    borderLeft: '3px solid var(--giq-green)',
                  }}
                >
                  {selectedDecision.reviewNotes}
                </div>
              )}
            </div>

            {/* Request Review Button */}
            {selectedDecision.humanReview === 'required' && (
              <button
                onClick={() => {
                  handleRequestReview(selectedDecision.id);
                  setSelectedDecision(null);
                }}
                disabled={requestedReviews.includes(selectedDecision.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '12px',
                  borderRadius: 'var(--giq-radius)',
                  background: requestedReviews.includes(selectedDecision.id) ? 'var(--giq-graphite)' : 'var(--giq-cyan)',
                  color: requestedReviews.includes(selectedDecision.id) ? 'var(--giq-muted)' : 'var(--giq-obsidian)',
                  border: 'none',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: requestedReviews.includes(selectedDecision.id) ? 'default' : 'pointer',
                  fontFamily: 'var(--font-syne), system-ui, sans-serif',
                  transition: 'all 0.2s',
                }}
              >
                <ReviewIcon size={16} />
                {requestedReviews.includes(selectedDecision.id) ? 'Review Requested' : 'Request Human Review'}
              </button>
            )}

            {/* Affected Person Question */}
            <div
              style={{
                padding: '14px 16px',
                borderRadius: 'var(--giq-radius)',
                background: 'rgba(68, 136, 255, 0.08)',
                border: '1px solid rgba(68, 136, 255, 0.15)',
                fontSize: '12px',
                color: 'var(--giq-text-dim)',
                lineHeight: 1.6,
              }}
            >
              <span style={{ fontWeight: 600, color: 'var(--giq-blue)' }}>Right to Explanation: </span>
              The person affected by this AI decision can request a full explanation of why AI was involved, what data was used, and how the decision was made. This ensures compliance with responsible AI governance principles.
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function PrincipleItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: '200px' }}>
      <div
        style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          background: 'var(--giq-cyan-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--giq-cyan)',
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div>
        <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--giq-text-bright)' }}>{title}</div>
        <div style={{ fontSize: '11px', color: 'var(--giq-muted)' }}>{desc}</div>
      </div>
    </div>
  );
}

function InfoBox({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: 'var(--giq-radius-sm)', background: 'var(--giq-obsidian)' }}>
      <span style={{ color: 'var(--giq-cyan)', flexShrink: 0, display: 'flex' }}>{icon}</span>
      <span style={{ fontSize: '11px', color: 'var(--giq-muted)', minWidth: '50px' }}>{label}</span>
      <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--giq-text-bright)' }}>{value}</span>
    </div>
  );
}
