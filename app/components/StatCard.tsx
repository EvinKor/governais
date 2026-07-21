'use client';

import React from 'react';
import AnimatedCounter from './AnimatedCounter';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  trend?: { value: string; positive: boolean };
  accentColor?: string;
  delay?: number;
}

export default function StatCard({
  icon,
  label,
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  trend,
  accentColor = 'var(--giq-cyan)',
  delay = 0,
}: StatCardProps) {
  return (
    <div
      className="giq-card"
      style={{
        padding: '24px',
        animation: `giq-fadeIn 0.6s ease-out ${delay}ms both`,
        position: 'relative',
      }}
    >
      {/* Accent line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '2px',
          background: `linear-gradient(90deg, ${accentColor}, transparent)`,
        }}
      />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: 'var(--giq-radius)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: `color-mix(in srgb, ${accentColor} 12%, transparent)`,
            color: accentColor,
          }}
        >
          {icon}
        </div>
        {trend && (
          <span
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: trend.positive ? 'var(--giq-green)' : 'var(--giq-red)',
              display: 'flex',
              alignItems: 'center',
              gap: '2px',
            }}
          >
            {trend.positive ? '\u2191' : '\u2193'} {trend.value}
          </span>
        )}
      </div>

      <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--giq-text-bright)', lineHeight: 1.1, marginBottom: '4px', fontFamily: 'var(--font-syne), system-ui, sans-serif' }}>
        <AnimatedCounter end={value} prefix={prefix} suffix={suffix} decimals={decimals} />
      </div>

      <div style={{ fontSize: '13px', color: 'var(--giq-muted)', fontWeight: 500, letterSpacing: '0.02em' }}>
        {label}
      </div>
    </div>
  );
}
