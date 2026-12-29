import type { ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
  title: string
  subtitle?: string
  onBack?: () => void
  backLabel?: string
  right?: ReactNode
  centered?: boolean
  variant?: 'solid' | 'gradient'
  className?: string
  children?: ReactNode
}

// Note: Shared header chrome backed by semantic brand tokens so Serious Mode applies consistently.
export function PageHeader({
  title,
  subtitle,
  onBack,
  backLabel,
  right,
  centered = false,
  variant = 'solid',
  className,
  children,
}: PageHeaderProps) {
  const isGradient = variant === 'gradient'

  return (
    <div
      className={cn(
        isGradient
          ? 'bg-gradient-to-b from-brand to-brand-deep pt-12 pb-6 px-5 rounded-b-[28px] border-b border-accent/25'
          : 'bg-brand pt-12 pb-4 px-5 border-b border-accent/20',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        {centered ? (
          <>
            <div className="min-w-[44px] flex items-center">
              {onBack && (
                <button
                  onClick={onBack}
                  aria-label={backLabel ?? '返回'}
                  className="flex items-center text-white/85 text-sm"
                >
                  <ChevronRight className="w-5 h-5 rotate-180" strokeWidth={1.75} />
                  {backLabel && <span className="ml-1">{backLabel}</span>}
                </button>
              )}
            </div>
            <h1 className="font-editorial text-white text-lg font-bold tracking-wide truncate">{title}</h1>
            <div className="min-w-[44px] flex items-center justify-end">{right}</div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-3 min-w-0">
              {onBack && (
                <button
                  onClick={onBack}
                  aria-label={backLabel ?? '返回'}
                  className="text-white flex items-center shrink-0"
                >
                  <ChevronRight className="w-5 h-5 rotate-180" strokeWidth={1.75} />
                  {backLabel && <span className="text-sm ml-1">{backLabel}</span>}
                </button>
              )}
              <h1
                className={cn(
                  'font-editorial text-white truncate tracking-wide',
                  isGradient ? 'font-bold text-[22px]' : 'font-semibold text-lg',
                )}
              >
                {title}
              </h1>
            </div>
            {right && <div className="shrink-0">{right}</div>}
          </>
        )}
      </div>

      {subtitle && <p className="text-white/75 text-xs mt-1.5 tracking-wide">{subtitle}</p>}
      {children}
    </div>
  )
}
