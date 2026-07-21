'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  GatewayIcon,
  ScannerIcon,
  ShieldIcon,
  CheckIcon,
  BlockIcon,
  MaskIcon,
  SendIcon,
  ArrowRightIcon,
  WarningIcon,
  UserIcon,
  BrainIcon,
} from '../components/SVGIcons';
import RiskBadge from '../components/RiskBadge';

type ScanPhase = 'idle' | 'scanning' | 'detected' | 'decision' | 'masked' | 'blocked' | 'approved' | 'response';

interface DetectedItem {
  type: string;
  severity: 'high' | 'medium' | 'low';
  found: boolean;
}

interface InteractionLog {
  user: string;
  model: string;
  tokensIn: number;
  tokensOut: number;
  cost: string;
  risk: 'low' | 'medium' | 'high' | 'critical';
  status: string;
}

// Predefined prompts for the demo
const sensitivePrompt = `Summarize this customer report:

Name: John Tan
IC: 900101-14-1234
Salary: RM8000

Before leaving company:`;

const safePrompt = `Write a summary of best practices for React component architecture and performance optimization.`;

export default function GatewayPage() {
  const [prompt, setPrompt] = useState('');
  const [phase, setPhase] = useState<ScanPhase>('idle');
  const [riskScore, setRiskScore] = useState(0);
  const [detectedItems, setDetectedItems] = useState<DetectedItem[]>([]);
  const [maskedText, setMaskedText] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [interactionLog, setInteractionLog] = useState<InteractionLog | null>(null);
  const scanAnimRef = useRef<number>(0);
  const [isSensitive, setIsSensitive] = useState(false);

  function handleSubmit() {
    if (!prompt.trim()) return;

    // Detect if sensitive content
    const sensitive = /salary|IC|900101|john tan|customer|payroll|financial|credit card/i.test(prompt);
    setIsSensitive(sensitive);
    setPhase('scanning');
    setRiskScore(0);
    setDetectedItems([]);
    setMaskedText('');
    setAiResponse('');
    setInteractionLog(null);

    // Scanning animation
    let score = 0;
    const targetScore = sensitive ? 92 : 12;
    const interval = setInterval(() => {
      score += Math.random() * 8 + 2;
      if (score >= targetScore) {
        score = targetScore;
        clearInterval(interval);
      }
      setRiskScore(Math.min(Math.round(score), 100));
    }, 50);
    scanAnimRef.current = interval as unknown as number;

    // After scan completes
    setTimeout(() => {
      if (sensitive) {
        setDetectedItems([
          { type: 'Personal Information (Name, IC)', severity: 'high', found: true },
          { type: 'Financial Information (Salary)', severity: 'high', found: true },
          { type: 'Confidential Data', severity: 'medium', found: true },
          { type: 'API Keys / Secrets', severity: 'low', found: false },
        ]);
      } else {
        setDetectedItems([
          { type: 'Personal Information', severity: 'low', found: false },
          { type: 'Financial Information', severity: 'low', found: false },
          { type: 'Confidential Data', severity: 'low', found: false },
          { type: 'API Keys / Secrets', severity: 'low', found: false },
        ]);
      }
      setPhase('detected');
    }, 1800);
  }

  function handleDecision(action: 'block' | 'mask' | 'approve') {
    if (action === 'block') {
      setPhase('blocked');
    } else if (action === 'mask') {
      const masked = prompt
        .replace(/John Tan/gi, 'Customer A')
        .replace(/900101-14-1234/g, 'XXXXX-XX-XXXX')
        .replace(/RM8000/g, 'RM XXXX');
      setMaskedText(masked);
      setPhase('masked');

      // Simulate AI response after masking
      setTimeout(() => {
        setAiResponse(
          'Customer Report Summary:\n\nThe report covers Customer A\'s employment history and departure from the company. Key details have been redacted per data governance policies. The customer maintained a standard employment tenure with no reported compliance issues prior to departure.'
        );
        setInteractionLog({
          user: 'John',
          model: 'Claude',
          tokensIn: 850,
          tokensOut: 1200,
          cost: '$0.03',
          risk: 'medium',
          status: 'Approved (Masked)',
        });
        setPhase('response');
      }, 1500);
    } else {
      setPhase('approved');
      setTimeout(() => {
        setAiResponse(
          'Here is a comprehensive summary of React component architecture best practices:\n\n1. Component Composition: Prefer composition over inheritance. Build small, focused components that do one thing well.\n\n2. State Management: Lift state only as high as needed. Use local state for UI concerns, context for shared state.\n\n3. Performance: Use React.memo() for expensive renders, useMemo for computed values, and useCallback for stable references.\n\n4. Code Splitting: Lazy-load components below the fold using React.lazy() and Suspense boundaries.'
        );
        setInteractionLog({
          user: 'John',
          model: 'Claude',
          tokensIn: 320,
          tokensOut: 890,
          cost: '$0.01',
          risk: 'low',
          status: 'Approved',
        });
        setPhase('response');
      }, 1200);
    }
  }

  function resetDemo() {
    setPhase('idle');
    setPrompt('');
    setRiskScore(0);
    setDetectedItems([]);
    setMaskedText('');
    setAiResponse('');
    setInteractionLog(null);
    if (scanAnimRef.current) clearInterval(scanAnimRef.current);
  }

  return (
    <div style={{ padding: 'var(--giq-page-padding)', maxWidth: '1200px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px', animation: 'giq-fadeIn 0.5s ease-out' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <GatewayIcon size={24} color="var(--giq-cyan)" />
          <h1 className="giq-heading" style={{ fontSize: '26px', margin: 0 }}>AI Gateway</h1>
        </div>
        <p style={{ color: 'var(--giq-muted)', fontSize: '14px', margin: 0, marginLeft: '34px' }}>
          Every AI request passes through GovernIQ for security scanning and policy enforcement.
        </p>
      </div>

      {/* Flow Diagram */}
      <div
        className="giq-card"
        style={{
          padding: '20px 24px',
          marginBottom: '24px',
          animation: 'giq-fadeIn 0.5s ease-out 100ms both',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <FlowNode icon={<UserIcon size={16} />} label="Employee" active={phase !== 'idle'} />
          <FlowArrow active={phase !== 'idle'} />
          <FlowNode icon={<ShieldIcon size={16} />} label="GovernIQ Gateway" active={phase === 'scanning' || phase === 'detected'} highlight />
          <FlowArrow active={phase === 'response' || phase === 'approved' || phase === 'masked'} />
          <FlowNode icon={<BrainIcon size={16} />} label="Claude API" active={phase === 'response'} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Left: Prompt Input & Scanner */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Prompt Input */}
          <div
            className="giq-card"
            style={{
              padding: '24px',
              animation: 'giq-fadeIn 0.5s ease-out 200ms both',
            }}
          >
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--giq-text-bright)', marginBottom: '12px', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>
              Send Prompt
            </div>

            {/* Quick prompts */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
              <QuickPromptBtn label="Sensitive Data Demo" onClick={() => { setPrompt(sensitivePrompt); }} active={prompt === sensitivePrompt} />
              <QuickPromptBtn label="Safe Prompt Demo" onClick={() => { setPrompt(safePrompt); }} active={prompt === safePrompt} />
            </div>

            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Type your prompt or select a demo scenario above..."
              rows={6}
              disabled={phase !== 'idle'}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: 'var(--giq-radius)',
                border: '1px solid var(--giq-glass-border)',
                background: 'var(--giq-obsidian)',
                color: 'var(--giq-text-bright)',
                fontSize: '13px',
                fontFamily: 'var(--font-dm-sans), monospace',
                lineHeight: 1.6,
                outline: 'none',
                resize: 'none',
                transition: 'border-color 0.2s',
                opacity: phase !== 'idle' ? 0.5 : 1,
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--giq-cyan)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--giq-glass-border)')}
            />

            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
              {phase === 'idle' ? (
                <button
                  onClick={handleSubmit}
                  disabled={!prompt.trim()}
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '10px 16px',
                    borderRadius: 'var(--giq-radius)',
                    background: prompt.trim() ? 'var(--giq-cyan)' : 'var(--giq-graphite)',
                    color: prompt.trim() ? 'var(--giq-obsidian)' : 'var(--giq-steel)',
                    border: 'none',
                    fontSize: '13px',
                    fontWeight: 700,
                    cursor: prompt.trim() ? 'pointer' : 'not-allowed',
                    transition: 'all 0.2s',
                    fontFamily: 'inherit',
                  }}
                >
                  <SendIcon size={14} />
                  Send Through Gateway
                </button>
              ) : (
                <button
                  onClick={resetDemo}
                  style={{
                    flex: 1,
                    padding: '10px 16px',
                    borderRadius: 'var(--giq-radius)',
                    background: 'var(--giq-graphite)',
                    color: 'var(--giq-text-dim)',
                    border: '1px solid var(--giq-glass-border)',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    transition: 'all 0.2s',
                  }}
                >
                  Reset Demo
                </button>
              )}
            </div>
          </div>

          {/* Security Scanner */}
          {phase !== 'idle' && (
            <div
              className="giq-card"
              style={{
                padding: '24px',
                animation: 'giq-fadeIn 0.4s ease-out',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <ScannerIcon size={18} color={phase === 'scanning' ? 'var(--giq-cyan)' : isSensitive ? 'var(--giq-red)' : 'var(--giq-green)'} />
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--giq-text-bright)', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>
                  Data Classification Engine
                </span>
                {phase === 'scanning' && (
                  <span style={{ fontSize: '11px', color: 'var(--giq-cyan)', animation: 'giq-pulse 1s ease-in-out infinite' }}>
                    Scanning...
                  </span>
                )}
              </div>

              {/* Risk Score Gauge */}
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--giq-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Risk Score
                  </span>
                  <span
                    style={{
                      fontSize: '18px',
                      fontWeight: 700,
                      fontFamily: 'var(--font-syne), system-ui, sans-serif',
                      color: riskScore > 70 ? 'var(--giq-red)' : riskScore > 40 ? 'var(--giq-amber)' : 'var(--giq-green)',
                    }}
                  >
                    {riskScore}/100
                  </span>
                </div>
                <div style={{ height: '6px', borderRadius: '3px', background: 'var(--giq-graphite)', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${riskScore}%`,
                      borderRadius: '3px',
                      background: riskScore > 70
                        ? 'linear-gradient(90deg, var(--giq-amber), var(--giq-red))'
                        : riskScore > 40
                        ? 'linear-gradient(90deg, var(--giq-green), var(--giq-amber))'
                        : 'var(--giq-green)',
                      transition: 'width 0.1s ease-out',
                    }}
                  />
                </div>
              </div>

              {/* Detected Items */}
              {detectedItems.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {detectedItems.map((item, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '8px 12px',
                        borderRadius: 'var(--giq-radius-sm)',
                        background: item.found ? 'rgba(240, 72, 72, 0.08)' : 'rgba(48, 216, 136, 0.05)',
                        animation: `giq-fadeIn 0.3s ease-out ${i * 100}ms both`,
                      }}
                    >
                      {item.found ? (
                        <WarningIcon size={14} color="var(--giq-red)" />
                      ) : (
                        <CheckIcon size={14} color="var(--giq-green)" />
                      )}
                      <span style={{ flex: 1, fontSize: '12px', color: item.found ? 'var(--giq-red)' : 'var(--giq-text-dim)' }}>
                        {item.type}
                      </span>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          color: item.found ? 'var(--giq-red)' : 'var(--giq-green)',
                        }}
                      >
                        {item.found ? 'DETECTED' : 'CLEAR'}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Decision Buttons */}
              {phase === 'detected' && isSensitive && (
                <div style={{ marginTop: '20px', animation: 'giq-fadeIn 0.4s ease-out' }}>
                  <div style={{ fontSize: '11px', color: 'var(--giq-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>
                    Policy Decision
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <DecisionBtn icon={<BlockIcon size={14} />} label="Block" color="var(--giq-red)" onClick={() => handleDecision('block')} />
                    <DecisionBtn icon={<MaskIcon size={14} />} label="Mask & Send" color="var(--giq-amber)" onClick={() => handleDecision('mask')} />
                  </div>
                </div>
              )}

              {/* Auto-approve for safe prompts */}
              {phase === 'detected' && !isSensitive && (
                <div style={{ marginTop: '16px', animation: 'giq-fadeIn 0.4s ease-out' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 14px',
                      borderRadius: 'var(--giq-radius)',
                      background: 'var(--giq-green-glow)',
                      color: 'var(--giq-green)',
                      fontSize: '12px',
                      fontWeight: 600,
                      marginBottom: '10px',
                    }}
                  >
                    <CheckIcon size={14} />
                    No sensitive data detected. Auto-approved.
                  </div>
                  <button
                    onClick={() => handleDecision('approve')}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: 'var(--giq-radius)',
                      background: 'var(--giq-green)',
                      color: 'var(--giq-obsidian)',
                      border: 'none',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                    }}
                  >
                    Proceed to AI
                  </button>
                </div>
              )}

              {/* Blocked State */}
              {phase === 'blocked' && (
                <div
                  style={{
                    marginTop: '16px',
                    padding: '16px',
                    borderRadius: 'var(--giq-radius)',
                    background: 'rgba(240, 72, 72, 0.1)',
                    border: '1px solid rgba(240, 72, 72, 0.2)',
                    animation: 'giq-fadeIn 0.4s ease-out',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <BlockIcon size={16} color="var(--giq-red)" />
                    <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--giq-red)' }}>
                      Request Blocked
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--giq-text-dim)', margin: 0, lineHeight: 1.5 }}>
                    Financial and personal information detected. Company policy prohibits sending this data to external AI models.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Mask View & Response */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Masking Comparison */}
          {(phase === 'masked' || phase === 'response') && isSensitive && (
            <div
              className="giq-card"
              style={{
                padding: '24px',
                animation: 'giq-fadeIn 0.4s ease-out',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <MaskIcon size={18} color="var(--giq-amber)" />
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--giq-text-bright)', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>
                  Data Masking Applied
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '10px', color: 'var(--giq-red)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px', fontWeight: 600 }}>
                    Original (Blocked)
                  </div>
                  <div
                    style={{
                      padding: '12px',
                      borderRadius: 'var(--giq-radius-sm)',
                      background: 'rgba(240, 72, 72, 0.06)',
                      border: '1px solid rgba(240, 72, 72, 0.15)',
                      fontSize: '11px',
                      color: 'var(--giq-text-dim)',
                      lineHeight: 1.6,
                      whiteSpace: 'pre-wrap',
                      fontFamily: 'monospace',
                    }}
                  >
                    {prompt}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '10px', color: 'var(--giq-green)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px', fontWeight: 600 }}>
                    Masked (Sent)
                  </div>
                  <div
                    style={{
                      padding: '12px',
                      borderRadius: 'var(--giq-radius-sm)',
                      background: 'rgba(48, 216, 136, 0.06)',
                      border: '1px solid rgba(48, 216, 136, 0.15)',
                      fontSize: '11px',
                      color: 'var(--giq-text-dim)',
                      lineHeight: 1.6,
                      whiteSpace: 'pre-wrap',
                      fontFamily: 'monospace',
                    }}
                  >
                    {maskedText}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* AI Response */}
          {phase === 'response' && (
            <div
              className="giq-card"
              style={{
                padding: '24px',
                animation: 'giq-fadeIn 0.4s ease-out',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <BrainIcon size={18} color="var(--giq-cyan)" />
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--giq-text-bright)', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>
                  AI Response
                </span>
              </div>

              <div
                style={{
                  padding: '16px',
                  borderRadius: 'var(--giq-radius)',
                  background: 'var(--giq-obsidian)',
                  fontSize: '13px',
                  color: 'var(--giq-text)',
                  lineHeight: 1.7,
                  whiteSpace: 'pre-wrap',
                  marginBottom: '20px',
                }}
              >
                {aiResponse}
              </div>

              {/* Interaction Log */}
              {interactionLog && (
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--giq-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>
                    AI Interaction Log
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: '8px',
                    }}
                  >
                    <LogItem label="User" value={interactionLog.user} />
                    <LogItem label="Model" value={interactionLog.model} />
                    <LogItem label="Status" value={interactionLog.status} />
                    <LogItem label="Tokens In" value={interactionLog.tokensIn.toLocaleString()} />
                    <LogItem label="Tokens Out" value={interactionLog.tokensOut.toLocaleString()} />
                    <LogItem label="Cost" value={interactionLog.cost} />
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <RiskBadge level={interactionLog.risk} />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Instructions when idle */}
          {phase === 'idle' && (
            <div
              className="giq-card"
              style={{
                padding: '40px 24px',
                animation: 'giq-fadeIn 0.5s ease-out 300ms both',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                minHeight: '300px',
              }}
            >
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '16px',
                  background: 'var(--giq-cyan-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                }}
              >
                <GatewayIcon size={28} color="var(--giq-cyan)" />
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--giq-text-bright)', marginBottom: '8px', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>
                AI Gateway Ready
              </div>
              <p style={{ fontSize: '13px', color: 'var(--giq-muted)', margin: 0, maxWidth: '300px', lineHeight: 1.5 }}>
                Select a demo scenario or type your own prompt to see the security scanning pipeline in action.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FlowNode({ icon, label, active, highlight }: { icon: React.ReactNode; label: string; active: boolean; highlight?: boolean }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 16px',
        borderRadius: 'var(--giq-radius)',
        background: active
          ? highlight
            ? 'var(--giq-cyan-subtle)'
            : 'rgba(196, 208, 224, 0.06)'
          : 'var(--giq-graphite)',
        border: `1px solid ${active ? (highlight ? 'rgba(14, 240, 216, 0.3)' : 'var(--giq-glass-border)') : 'var(--giq-glass-border)'}`,
        color: active ? (highlight ? 'var(--giq-cyan)' : 'var(--giq-text-bright)') : 'var(--giq-steel)',
        transition: 'all 0.3s',
        animation: active && highlight ? 'giq-pulseGlow 2s ease-in-out infinite' : undefined,
      }}
    >
      {icon}
      <span style={{ fontSize: '12px', fontWeight: 600 }}>{label}</span>
    </div>
  );
}

function FlowArrow({ active }: { active: boolean }) {
  return (
    <div style={{ color: active ? 'var(--giq-cyan)' : 'var(--giq-steel)', transition: 'color 0.3s' }}>
      <ArrowRightIcon size={18} />
    </div>
  );
}

function QuickPromptBtn({ label, onClick, active }: { label: string; onClick: () => void; active: boolean }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '6px 12px',
        borderRadius: '100px',
        background: active ? 'var(--giq-cyan-subtle)' : 'var(--giq-graphite)',
        border: `1px solid ${active ? 'rgba(14, 240, 216, 0.3)' : 'var(--giq-glass-border)'}`,
        color: active ? 'var(--giq-cyan)' : 'var(--giq-text-dim)',
        fontSize: '11px',
        fontWeight: 600,
        cursor: 'pointer',
        fontFamily: 'inherit',
        transition: 'all 0.2s',
      }}
    >
      {label}
    </button>
  );
}

function DecisionBtn({ icon, label, color, onClick }: { icon: React.ReactNode; label: string; color: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        padding: '10px 16px',
        borderRadius: 'var(--giq-radius)',
        background: color,
        color: 'var(--giq-obsidian)',
        border: 'none',
        fontSize: '12px',
        fontWeight: 700,
        cursor: 'pointer',
        fontFamily: 'inherit',
        transition: 'all 0.2s',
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

function LogItem({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ padding: '8px 10px', borderRadius: 'var(--giq-radius-sm)', background: 'var(--giq-obsidian)' }}>
      <div style={{ fontSize: '10px', color: 'var(--giq-steel)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '2px' }}>{label}</div>
      <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--giq-text-bright)' }}>{value}</div>
    </div>
  );
}
