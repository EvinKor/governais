'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LogoIcon,
  MarketplaceIcon,
  ShieldIcon,
  GatewayIcon,
  DashboardIcon,
  AlertIcon,
  TransparencyIcon,
  AuditIcon,
} from './SVGIcons';

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  badge?: string;
}

const navItems: NavItem[] = [
  { href: '/', label: 'AI Marketplace', icon: <MarketplaceIcon size={18} /> },
  { href: '/admin', label: 'Admin Approval', icon: <ShieldIcon size={18} />, badge: '3' },
  { href: '/gateway', label: 'AI Gateway', icon: <GatewayIcon size={18} /> },
  { href: '/dashboard', label: 'Dashboard', icon: <DashboardIcon size={18} /> },
  { href: '/incidents', label: 'Incidents', icon: <AlertIcon size={18} />, badge: '5' },
  { href: '/transparency', label: 'Responsible AI', icon: <TransparencyIcon size={18} /> },
  { href: '/audit', label: 'Audit Trail', icon: <AuditIcon size={18} /> },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: 'var(--giq-sidebar-width)',
        minWidth: 'var(--giq-sidebar-width)',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--giq-obsidian)',
        borderRight: '1px solid var(--giq-glass-border)',
        overflow: 'hidden',
      }}
    >
      {/* Logo area */}
      <div
        style={{
          padding: '24px 20px',
          borderBottom: '1px solid var(--giq-glass-border)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <LogoIcon size={32} color="var(--giq-cyan)" />
        <div>
          <div
            style={{
              fontSize: '17px',
              fontWeight: 800,
              fontFamily: 'var(--font-syne), system-ui, sans-serif',
              color: 'var(--giq-text-bright)',
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}
          >
            GovernIQ
          </div>
          <div
            style={{
              fontSize: '10px',
              color: 'var(--giq-muted)',
              fontWeight: 500,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginTop: '3px',
            }}
          >
            AI Governance
          </div>
        </div>
      </div>

      {/* Nav Section Label */}
      <div
        style={{
          padding: '20px 20px 8px',
          fontSize: '10px',
          fontWeight: 600,
          color: 'var(--giq-steel)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}
      >
        Modules
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '0 12px' }}>
        {navItems.map((item, i) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: 'var(--giq-radius)',
                marginBottom: '2px',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: isActive ? 600 : 500,
                color: isActive ? 'var(--giq-text-bright)' : 'var(--giq-text-dim)',
                background: isActive ? 'rgba(14, 240, 216, 0.08)' : 'transparent',
                transition: 'all 0.2s ease',
                position: 'relative',
                animation: `giq-slideInLeft 0.4s ease-out ${100 + i * 50}ms both`,
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(196, 208, 224, 0.05)';
                  e.currentTarget.style.color = 'var(--giq-text)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--giq-text-dim)';
                }
              }}
            >
              {/* Active indicator */}
              {isActive && (
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '3px',
                    height: '20px',
                    borderRadius: '0 3px 3px 0',
                    background: 'var(--giq-cyan)',
                  }}
                />
              )}

              <span style={{ color: isActive ? 'var(--giq-cyan)' : 'inherit', flexShrink: 0, display: 'flex' }}>
                {item.icon}
              </span>
              <span style={{ flex: 1 }}>{item.label}</span>

              {item.badge && (
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    padding: '2px 7px',
                    borderRadius: '100px',
                    background: isActive ? 'var(--giq-cyan)' : 'var(--giq-steel)',
                    color: isActive ? 'var(--giq-obsidian)' : 'var(--giq-text-dim)',
                    lineHeight: '14px',
                  }}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div
        style={{
          padding: '16px 20px',
          borderTop: '1px solid var(--giq-glass-border)',
        }}
      >
        {/* Status indicator */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '11px',
            color: 'var(--giq-muted)',
          }}
        >
          <span
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: 'var(--giq-green)',
              boxShadow: '0 0 8px var(--giq-green-glow)',
              animation: 'giq-pulse 2s ease-in-out infinite',
            }}
          />
          <span>System Online</span>
        </div>

        {/* User info */}
        <div
          style={{
            marginTop: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px',
            borderRadius: 'var(--giq-radius)',
            background: 'var(--giq-charcoal)',
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, var(--giq-cyan-dim), var(--giq-blue))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              fontWeight: 700,
              color: 'var(--giq-obsidian)',
            }}
          >
            JD
          </div>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--giq-text-bright)' }}>John Doe</div>
            <div style={{ fontSize: '10px', color: 'var(--giq-muted)' }}>IT Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
