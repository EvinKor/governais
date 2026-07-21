// All custom SVG icons as React components for GovernIQ
// No emoji — every icon is a carefully crafted SVG

import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  color?: string;
}

const defaultProps: IconProps = {
  size: 20,
  className: '',
  color: 'currentColor',
};

export function ShieldIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L3 7V12C3 17.55 6.84 22.74 12 24C17.16 22.74 21 17.55 21 12V7L12 2Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" fill="none"/>
      <path d="M9 12L11 14L15 10" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function GatewayIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="4" width="18" height="16" rx="2" stroke={color} strokeWidth="1.8"/>
      <path d="M3 9H21" stroke={color} strokeWidth="1.8"/>
      <circle cx="6" cy="6.5" r="0.75" fill={color}/>
      <circle cx="8.5" cy="6.5" r="0.75" fill={color}/>
      <circle cx="11" cy="6.5" r="0.75" fill={color}/>
      <path d="M8 14L11 12V16L8 14Z" fill={color}/>
      <path d="M13 14H17" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

export function ScannerIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M3 7V5C3 3.89 3.89 3 5 3H7" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M17 3H19C20.11 3 21 3.89 21 5V7" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M21 17V19C21 20.11 20.11 21 19 21H17" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M7 21H5C3.89 21 3 20.11 3 19V17" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M5 12H19" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 2"/>
      <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.4"/>
    </svg>
  );
}

export function ChartIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M3 20H21" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <rect x="5" y="10" width="3" height="10" rx="1" fill={color} opacity="0.4"/>
      <rect x="10.5" y="6" width="3" height="14" rx="1" fill={color} opacity="0.6"/>
      <rect x="16" y="3" width="3" height="17" rx="1" fill={color} opacity="0.8"/>
    </svg>
  );
}

export function DashboardIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="8" height="8" rx="2" stroke={color} strokeWidth="1.8"/>
      <rect x="13" y="3" width="8" height="4" rx="2" stroke={color} strokeWidth="1.8"/>
      <rect x="13" y="9" width="8" height="12" rx="2" stroke={color} strokeWidth="1.8"/>
      <rect x="3" y="13" width="8" height="8" rx="2" stroke={color} strokeWidth="1.8"/>
    </svg>
  );
}

export function AuditIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M14 2H6C4.89 2 4 2.9 4 4V20C4 21.1 4.89 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M14 2V8H20" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M8 13H16" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M8 17H13" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

export function AlertIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M10.29 3.86L1.82 18C1.64 18.3 1.55 18.65 1.55 19C1.55 20.1 2.45 21 3.55 21H20.49C21.59 21 22.49 20.1 22.49 19C22.49 18.65 22.39 18.3 22.22 18L13.75 3.86C13.01 2.57 11.03 2.57 10.29 3.86Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M12 9V13" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <circle cx="12" cy="17" r="1" fill={color}/>
    </svg>
  );
}

export function UserIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.8"/>
      <path d="M4 21C4 17.13 7.58 14 12 14C16.42 14 20 17.13 20 21" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

export function ModelIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M2 17L12 22L22 17" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M2 12L12 17L22 12" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  );
}

export function TokenIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8"/>
      <path d="M12 7V12L15 15" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function LockIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="11" width="14" height="10" rx="2" stroke={color} strokeWidth="1.8"/>
      <path d="M8 11V7C8 4.79 9.79 3 12 3C14.21 3 16 4.79 16 7V11" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="12" cy="16" r="1.5" fill={color}/>
    </svg>
  );
}

export function WarningIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8"/>
      <path d="M12 8V13" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <circle cx="12" cy="16.5" r="1" fill={color}/>
    </svg>
  );
}

export function CheckIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8"/>
      <path d="M8 12L11 15L16 9" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function CrossIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8"/>
      <path d="M15 9L9 15" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <path d="M9 9L15 15" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

export function ClockIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8"/>
      <path d="M12 7V12H16" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function MarketplaceIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M4 7L1 12V20C1 20.55 1.45 21 2 21H22C22.55 21 23 20.55 23 20V12L20 7H4Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M1 12H23" stroke={color} strokeWidth="1.8"/>
      <path d="M12 12V21" stroke={color} strokeWidth="1.4" strokeDasharray="2 2"/>
      <path d="M4 7V3H20V7" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  );
}

export function TransparencyIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.8"/>
      <path d="M12 5C7 5 2.73 8.11 1 12C2.73 15.89 7 19 12 19C17 19 21.27 15.89 23 12C21.27 8.11 17 5 12 5Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  );
}

export function SendIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M22 2L11 13" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  );
}

export function MaskIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M2 2L22 22" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M6.71 6.71C4.59 8.14 2.92 10.05 2 12C3.73 15.89 7.52 18.5 12 18.5C13.54 18.5 15 18.14 16.32 17.5" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M12 5.5C16.48 5.5 20.27 8.11 22 12C21.48 13.18 20.74 14.23 19.83 15.1" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M9.88 9.88C9.33 10.44 9 11.18 9 12C9 13.66 10.34 15 12 15C12.82 15 13.56 14.67 14.12 14.12" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

export function CostIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8"/>
      <path d="M12 6V18" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M15 9.5C15 8.12 13.66 7 12 7C10.34 7 9 8.12 9 9.5C9 10.88 10.34 12 12 12C13.66 12 15 13.12 15 14.5C15 15.88 13.66 17 12 17C10.34 17 9 15.88 9 14.5" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

export function FilterIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M3 6H21" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M6 12H18" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M9 18H15" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

export function ArrowRightIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M5 12H19" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M14 7L19 12L14 17" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function LogoIcon({ size = 28, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="28" height="28" rx="6" stroke={color} strokeWidth="2"/>
      <path d="M8 16L14 10V22L8 16Z" fill={color} opacity="0.6"/>
      <path d="M16 10L22 16L16 22V10Z" fill={color}/>
      <circle cx="23" cy="9" r="2.5" fill={color} opacity="0.8"/>
    </svg>
  );
}

export function BrainIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C9.24 2 7 4.24 7 7C5.34 7 4 8.34 4 10C2.9 10 2 10.9 2 12C2 13.1 2.9 14 4 14C4 15.66 5.34 17 7 17C7 19.76 9.24 22 12 22C14.76 22 17 19.76 17 17C18.66 17 20 15.66 20 14C21.1 14 22 13.1 22 12C22 10.9 21.1 10 20 10C20 8.34 18.66 7 17 7C17 4.24 14.76 2 12 2Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M12 7V17" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M8 10L12 12L16 10" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8 14L12 12L16 14" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function BlockIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8"/>
      <path d="M5.64 5.64L18.36 18.36" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

export function SearchIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="11" cy="11" r="7" stroke={color} strokeWidth="1.8"/>
      <path d="M16 16L21 21" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

export function SettingsIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.8"/>
      <path d="M19.4 15C19.12 15.57 19.18 16.26 19.56 16.76L19.6 16.82C19.9 17.18 20.06 17.64 20.06 18.12C20.06 19.16 19.22 20 18.18 20C17.7 20 17.24 19.84 16.88 19.54L16.82 19.5C16.32 19.12 15.63 19.06 15.06 19.34C14.5 19.61 14.14 20.17 14.12 20.8V21C14.12 22.1 13.22 23 12.12 23C11.02 23 10.12 22.1 10.12 21V20.88C10.08 20.22 9.67 19.65 9.06 19.4C8.49 19.12 7.8 19.18 7.3 19.56L7.24 19.6C6.88 19.9 6.42 20.06 5.94 20.06C4.9 20.06 4.06 19.22 4.06 18.18C4.06 17.7 4.22 17.24 4.52 16.88L4.56 16.82C4.94 16.32 5 15.63 4.72 15.06C4.45 14.5 3.89 14.14 3.26 14.12H3C1.9 14.12 1 13.22 1 12.12C1 11.02 1.9 10.12 3 10.12H3.12C3.78 10.08 4.35 9.67 4.6 9.06" stroke={color} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  );
}

export function ChevronDownIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M6 9L12 15L18 9" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function PlusIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 5V19" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <path d="M5 12H19" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

export function ExceptionIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22Z" stroke={color} strokeWidth="1.8"/>
      <path d="M8 12H16" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M12 8V16" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M4.93 4.93L19.07 19.07" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.4"/>
    </svg>
  );
}

export function PolicyIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M4 4H20V20C20 21.1 19.1 22 18 22H6C4.9 22 4 21.1 4 20V4Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M4 4L8 2H16L20 4" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M8 10H16" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M8 14H14" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M8 18H11" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

export function ReviewIcon({ size = 20, className = '', color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="11" cy="11" r="7" stroke={color} strokeWidth="1.8"/>
      <path d="M16 16L21 21" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M11 8V14" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M8 11H14" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}
