import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  padding?: 'sm' | 'md' | 'lg' | 'xl' | 'none'
  onClick?: () => void
}

const paddingMap = { none: '', sm: 'p-4', md: 'p-6', lg: 'p-8', xl: 'p-10' }

export function Card({ children, className = '', hover = false, padding = 'md', onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={[
        hover ? 'crm-card-hover' : 'crm-card',
        paddingMap[padding],
        onClick ? 'cursor-pointer' : '',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`flex items-center justify-between mb-5 ${className}`}>{children}</div>
}

export function CardTitle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <h3 className={`text-base font-bold text-slate-900 ${className}`}>{children}</h3>
}

export function CardSection({ title, subtitle, icon, children, className = '' }: {
  title?: string
  subtitle?: string
  icon?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`crm-card p-6 ${className}`}>
      {(title || subtitle || icon) && (
        <div className="flex items-center gap-3 mb-5">
          {icon && (
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
              {icon}
            </div>
          )}
          <div>
            {title && <h3 className="text-sm font-bold text-slate-900">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
          </div>
        </div>
      )}
      {children}
    </div>
  )
}
