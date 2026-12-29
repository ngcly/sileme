import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const LOGO_SIZES = {
  sm: 'w-8 h-8',
  md: 'w-11 h-11',
  lg: 'w-16 h-16',
} as const

/**
 * 「死了么」Brand Logo — Indigo Gold-Rim Witty Skull (黛青鎏金 · 机灵小骷髅).
 * Uses semantic CSS variables (--brand-rgb, --brand-deep-rgb, --accent-rgb)
 * so it automatically harmonizes between Default Mode and Serious Mode.
 */
export function BrandLogo({ size = 'md', className }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="死了么 Logo"
      className={cn(LOGO_SIZES[size], 'flex-shrink-0 drop-shadow-sm', className)}
    >
      <defs>
        <linearGradient id="sileme-logo-bg" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgb(var(--brand-rgb))" />
          <stop offset="100%" stopColor="rgb(var(--brand-deep-rgb))" />
        </linearGradient>
      </defs>

      {/* Deep slate-indigo rounded squircle with subtle outer edge for dark-header contrast */}
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="15"
        fill="url(#sileme-logo-bg)"
        stroke="rgb(var(--accent-rgb))"
        strokeWidth="0.75"
        strokeOpacity="0.32"
      />

      {/* Crisp antique-gold inner rim */}
      <rect
        x="4.5"
        y="4.5"
        width="55"
        height="55"
        rx="12"
        stroke="rgb(var(--accent-rgb))"
        strokeWidth="1.45"
        strokeOpacity="0.92"
      />

      {/* Friendly warm-ivory geometric skull silhouette (scaled fuller inside frame) */}
      <g transform="translate(32 32.4) scale(1.16) translate(-32 -32.8)">
        <path
          d="M32 16.5C22.4 16.5 16.4 22.7 16.4 30.8C16.4 33.9 17.2 36.1 17.8 37.6C17.1 38.4 16.8 39.4 17.2 40.5C17.7 42.1 19.3 43.1 21.3 43.1H22.2C22.8 43.1 23.3 43.6 23.4 44.3L23.7 46.1C24 47.9 25.5 49.1 27.4 49.1H36.6C38.5 49.1 40 47.9 40.3 46.1L40.6 44.3C40.7 43.6 41.2 43.1 41.8 43.1H42.7C44.7 43.1 46.3 42.1 46.8 40.5C47.2 39.4 46.9 38.4 46.2 37.6C46.8 36.1 47.6 33.9 47.6 30.8C47.6 22.7 41.6 16.5 32 16.5Z"
          fill="#F6F5F0"
        />

        {/* Expressive rounded eye sockets */}
        <ellipse
          cx="24.8"
          cy="34"
          rx="4.6"
          ry="4.05"
          transform="rotate(-8 24.8 34)"
          fill="rgb(var(--brand-deep-rgb))"
        />
        <ellipse
          cx="39.2"
          cy="34"
          rx="4.6"
          ry="4.05"
          transform="rotate(8 39.2 34)"
          fill="rgb(var(--brand-deep-rgb))"
        />

        {/* Witty antique-gold eye glint sparks */}
        <circle cx="23.1" cy="32.6" r="1.45" fill="rgb(var(--accent-rgb))" />
        <circle cx="37.5" cy="32.6" r="1.45" fill="rgb(var(--accent-rgb))" />

        {/* Inverted-heart nose */}
        <path
          d="M32 37.4C30.6 39.1 29.6 40.3 29.6 41.3C29.6 42.2 30.3 42.8 31.1 42.8C31.5 42.8 31.8 42.5 32 42.1C32.2 42.5 32.5 42.8 32.9 42.8C33.7 42.8 34.4 42.2 34.4 41.3C34.4 40.3 33.4 39.1 32 37.4Z"
          fill="rgb(var(--brand-deep-rgb))"
        />

        {/* Three clean vertical jaw notches */}
        <path
          d="M28.2 49.4V45.4M32 49.4V45.4M35.8 49.4V45.4"
          stroke="rgb(var(--brand-deep-rgb))"
          strokeWidth="2.05"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}

interface SectionHeadingProps {
  title: string
  meta?: ReactNode
  className?: string
}

/** Consistent editorial section heading shared across all primary tabs. */
export function SectionHeading({ title, meta, className }: SectionHeadingProps) {
  return (
    <div className={cn('flex items-baseline justify-between gap-2 mb-3', className)}>
      <h2 className="font-editorial text-[15px] font-bold tracking-tight text-gray-900">{title}</h2>
      {meta && <div className="text-xs text-gray-400 flex-shrink-0">{meta}</div>}
    </div>
  )
}

type StampVariant = 'ink' | 'seal' | 'gold' | 'neutral'

interface StampBadgeProps {
  children: ReactNode
  variant?: StampVariant
  className?: string
}

const STAMP_STYLES: Record<StampVariant, string> = {
  ink: 'border-brand/25 bg-brand/10 text-brand',
  seal: 'border-alert/30 bg-alert/10 text-alert',
  gold: 'border-accent/40 bg-accent/15 text-accent-deep',
  neutral: 'border-surface-border bg-surface text-gray-500',
}

/** Restrained seal-inspired label badge used uniformly across tabs. */
export function StampBadge({ children, variant = 'ink', className }: StampBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] font-medium leading-tight tabular-nums',
        STAMP_STYLES[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
