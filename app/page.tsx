'use client';

import React, { useState } from 'react';
import Modal from './components/Modal';
import {
  CheckIcon,
  BrainIcon,
  ModelIcon,
  ArrowRightIcon,
  PlusIcon,
} from './components/SVGIcons';

interface AIModel {
  id: string;
  name: string;
  provider: string;
  description: string;
  status: 'approved' | 'request';
  tier: string;
  dailyLimit?: string;
  monthlyCost?: string;
}

const models: AIModel[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT Enterprise',
    provider: 'OpenAI',
    description: 'Advanced language model for complex tasks, analysis, and content generation',
    status: 'approved',
    tier: 'Enterprise',
    dailyLimit: '100,000 tokens',
    monthlyCost: '$40',
  },
  {
    id: 'gemini',
    name: 'Gemini Pro',
    provider: 'Google',
    description: 'Multi-modal AI with strong reasoning and code capabilities',
    status: 'approved',
    tier: 'Enterprise',
    dailyLimit: '80,000 tokens',
    monthlyCost: '$35',
  },
  {
    id: 'claude',
    name: 'Claude',
    provider: 'Anthropic',
    description: 'AI assistant with advanced reasoning and safety features',
    status: 'request',
    tier: 'Standard',
    monthlyCost: '$20',
  },
  {
    id: 'gpt5',
    name: 'GPT-5',
    provider: 'OpenAI',
    description: 'Next-generation model with enhanced cognitive capabilities',
    status: 'request',
    tier: 'Premium',
    monthlyCost: '$80',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    provider: 'DeepSeek',
    description: 'High-performance open model optimized for code and reasoning',
    status: 'request',
    tier: 'Standard',
    monthlyCost: '$15',
  },
];

const providerColors: Record<string, string> = {
  OpenAI: '#10a37f',
  Google: '#4285f4',
  Anthropic: '#d4a574',
  DeepSeek: '#6c5ce7',
};

export default function MarketplacePage() {
  const [requestModal, setRequestModal] = useState<AIModel | null>(null);
  const [formData, setFormData] = useState({ reason: '', department: 'Engineering', usage: '' });
  const [submitted, setSubmitted] = useState<string[]>([]);

  const approved = models.filter((m) => m.status === 'approved');
  const requestable = models.filter((m) => m.status === 'request');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (requestModal) {
      setSubmitted((prev) => [...prev, requestModal.id]);
      setRequestModal(null);
      setFormData({ reason: '', department: 'Engineering', usage: '' });
    }
  }

  const inputStyles: React.CSSProperties = {
    width: '100%',
    padding: '10px 14px',
    borderRadius: 'var(--giq-radius)',
    border: '1px solid var(--giq-glass-border)',
    background: 'var(--giq-obsidian)',
    color: 'var(--giq-text-bright)',
    fontSize: '13px',
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  const labelStyles: React.CSSProperties = {
    display: 'block',
    fontSize: '12px',
    fontWeight: 600,
    color: 'var(--giq-text-dim)',
    marginBottom: '6px',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  };

  return (
    <div style={{ padding: 'var(--giq-page-padding)', maxWidth: '1200px' }}>
      {/* Page Header */}
      <div style={{ marginBottom: '36px', animation: 'giq-fadeIn 0.5s ease-out' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <MarketplaceHeaderIcon />
          <h1
            className="giq-heading"
            style={{ fontSize: '26px', margin: 0 }}
          >
            AI Marketplace
          </h1>
        </div>
        <p style={{ color: 'var(--giq-muted)', fontSize: '14px', margin: 0, marginLeft: '34px' }}>
          Browse available AI models and request access for your team.
        </p>
      </div>

      {/* Approved Models */}
      <section style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <CheckIcon size={16} color="var(--giq-green)" />
          <h2 style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: 'var(--giq-green)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Available Models
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '16px' }}>
          {approved.map((model, i) => (
            <div
              key={model.id}
              className="giq-card"
              style={{
                padding: '24px',
                animation: `giq-fadeIn 0.5s ease-out ${150 + i * 100}ms both`,
                cursor: 'default',
                transition: 'border-color 0.3s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--giq-green)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--giq-glass-border)';
              }}
            >
              {/* Top accent */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, var(--giq-green), transparent)` }} />

              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: 'var(--giq-radius)',
                      background: `color-mix(in srgb, ${providerColors[model.provider]} 15%, transparent)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: providerColors[model.provider],
                    }}
                  >
                    <BrainIcon size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--giq-text-bright)', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>
                      {model.name}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--giq-muted)', fontWeight: 500 }}>{model.provider}</div>
                  </div>
                </div>

                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '4px 10px',
                    borderRadius: '100px',
                    background: 'var(--giq-green-glow)',
                    color: 'var(--giq-green)',
                    fontSize: '11px',
                    fontWeight: 600,
                  }}
                >
                  <CheckIcon size={12} />
                  Approved
                </span>
              </div>

              <p style={{ fontSize: '13px', color: 'var(--giq-text-dim)', margin: '0 0 16px', lineHeight: 1.5 }}>
                {model.description}
              </p>

              <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: 'var(--giq-muted)' }}>
                <div>
                  <span style={{ color: 'var(--giq-text-dim)', fontWeight: 600 }}>Limit:</span>{' '}
                  {model.dailyLimit}
                </div>
                <div>
                  <span style={{ color: 'var(--giq-text-dim)', fontWeight: 600 }}>Cost:</span>{' '}
                  {model.monthlyCost}/mo
                </div>
                <div>
                  <span style={{ color: 'var(--giq-text-dim)', fontWeight: 600 }}>Tier:</span>{' '}
                  {model.tier}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Request Access */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <PlusIcon size={16} color="var(--giq-cyan)" />
          <h2 style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: 'var(--giq-cyan)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Request Access
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '16px' }}>
          {requestable.map((model, i) => {
            const isSubmitted = submitted.includes(model.id);
            return (
              <div
                key={model.id}
                className="giq-card"
                style={{
                  padding: '24px',
                  animation: `giq-fadeIn 0.5s ease-out ${350 + i * 100}ms both`,
                  transition: 'border-color 0.3s',
                }}
                onMouseEnter={(e) => {
                  if (!isSubmitted) (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--giq-cyan)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--giq-glass-border)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: 'var(--giq-radius)',
                        background: `color-mix(in srgb, ${providerColors[model.provider]} 15%, transparent)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: providerColors[model.provider],
                      }}
                    >
                      <ModelIcon size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--giq-text-bright)', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>
                        {model.name}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--giq-muted)', fontWeight: 500 }}>{model.provider}</div>
                    </div>
                  </div>

                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: '100px',
                      background: 'rgba(90, 106, 132, 0.2)',
                      color: 'var(--giq-muted)',
                      fontSize: '11px',
                      fontWeight: 600,
                    }}
                  >
                    {model.tier}
                  </span>
                </div>

                <p style={{ fontSize: '13px', color: 'var(--giq-text-dim)', margin: '0 0 16px', lineHeight: 1.5 }}>
                  {model.description}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '12px', color: 'var(--giq-muted)' }}>
                    <span style={{ color: 'var(--giq-text-dim)', fontWeight: 600 }}>Est. Cost:</span> {model.monthlyCost}/mo
                  </div>

                  {isSubmitted ? (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 16px',
                        borderRadius: 'var(--giq-radius)',
                        background: 'var(--giq-amber-glow)',
                        color: 'var(--giq-amber)',
                        fontSize: '12px',
                        fontWeight: 600,
                      }}
                    >
                      Pending Review
                    </span>
                  ) : (
                    <button
                      onClick={() => setRequestModal(model)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 16px',
                        borderRadius: 'var(--giq-radius)',
                        background: 'var(--giq-cyan)',
                        color: 'var(--giq-obsidian)',
                        border: 'none',
                        fontSize: '12px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        fontFamily: 'inherit',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--giq-cyan-dim)';
                        e.currentTarget.style.transform = 'translateY(-1px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'var(--giq-cyan)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      Request Access
                      <ArrowRightIcon size={14} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Request Modal */}
      <Modal
        open={requestModal !== null}
        onClose={() => setRequestModal(null)}
        title={`Request Access — ${requestModal?.name ?? ''}`}
      >
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={labelStyles}>Reason for Access</label>
            <textarea
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              placeholder="e.g. Need AI assistant for software documentation"
              rows={3}
              required
              style={{
                ...inputStyles,
                resize: 'vertical',
                minHeight: '80px',
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--giq-cyan)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--giq-glass-border)')}
            />
          </div>

          <div>
            <label style={labelStyles}>Department</label>
            <select
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              style={{
                ...inputStyles,
                cursor: 'pointer',
                appearance: 'none',
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%238494ad' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 14px center',
                paddingRight: '36px',
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--giq-cyan)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--giq-glass-border)')}
            >
              <option value="Engineering">Engineering</option>
              <option value="Marketing">Marketing</option>
              <option value="Finance">Finance</option>
              <option value="HR">Human Resources</option>
              <option value="Legal">Legal</option>
              <option value="Operations">Operations</option>
            </select>
          </div>

          <div>
            <label style={labelStyles}>Expected Daily Usage</label>
            <input
              type="text"
              value={formData.usage}
              onChange={(e) => setFormData({ ...formData, usage: e.target.value })}
              placeholder="e.g. 5,000 tokens/day"
              required
              style={inputStyles}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--giq-cyan)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--giq-glass-border)')}
            />
          </div>

          {/* Info */}
          <div
            style={{
              padding: '12px 16px',
              borderRadius: 'var(--giq-radius)',
              background: 'var(--giq-cyan-subtle)',
              border: '1px solid rgba(14, 240, 216, 0.1)',
              fontSize: '12px',
              color: 'var(--giq-text-dim)',
              lineHeight: 1.6,
            }}
          >
            Your request will be reviewed by an IT administrator. Approval typically takes 1-2 business days.
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: 'var(--giq-radius)',
              background: 'var(--giq-cyan)',
              color: 'var(--giq-obsidian)',
              border: 'none',
              fontSize: '14px',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontFamily: 'var(--font-syne), system-ui, sans-serif',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--giq-cyan-dim)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--giq-cyan)';
            }}
          >
            Submit Request
          </button>
        </form>
      </Modal>
    </div>
  );
}

function MarketplaceHeaderIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 7L1 12V20C1 20.55 1.45 21 2 21H22C22.55 21 23 20.55 23 20V12L20 7H4Z" stroke="var(--giq-cyan)" strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M1 12H23" stroke="var(--giq-cyan)" strokeWidth="1.8"/>
      <path d="M12 12V21" stroke="var(--giq-cyan)" strokeWidth="1.4" strokeDasharray="2 2"/>
      <path d="M4 7V3H20V7" stroke="var(--giq-cyan)" strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  );
}
