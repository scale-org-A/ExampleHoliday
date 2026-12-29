import React from 'react'

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'primary' | 'purple'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  dot?: boolean
  className?: string
}

const variantClass: Record<BadgeVariant, string> = {
  success: 'bg-green-50  text-green-700  border border-green-200',
  warning: 'bg-amber-50  text-amber-700  border border-amber-200',
  danger:  'bg-red-50    text-red-700    border border-red-200',
  info:    'bg-blue-50   text-blue-700   border border-blue-200',
  neutral: 'bg-slate-100 text-slate-600  border border-slate-200',
  primary: 'bg-primary-50 text-primary-700 border border-primary-200',
  purple:  'bg-purple-50 text-purple-700 border border-purple-200',
}

const dotClass: Record<BadgeVariant, string> = {
  success: 'bg-green-500',
  warning: 'bg-amber-500',
  danger:  'bg-red-500',
  info:    'bg-blue-500',
  neutral: 'bg-slate-400',
  primary: 'bg-primary-600',
  purple:  'bg-purple-600',
}

export function Badge({ variant = 'neutral', children, dot = false, className = '' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[13px] font-bold ${variantClass[variant]} ${className}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotClass[variant]}`} />}
      {children}
    </span>
  )
}

// Helper: convert status string → badge variant
export function statusBadgeVariant(status: string): BadgeVariant {
  switch (status?.toUpperCase()) {
    case 'ACTIVE':
    case 'QUALIFIED':
    case 'CLOSED_WON':
    case 'COMPLETED':
    case 'SIGNED':
    case 'APPROVED':
    case 'PAID':
      return 'success'
    case 'NEW':
    case 'PENDING':
    case 'DRAFT':
    case 'IN_PROGRESS':
    case 'SENT':
      return 'info'
    case 'CONTACTED':
    case 'PROPOSAL':
    case 'NEGOTIATION':
    case 'OPEN':
      return 'warning'
    case 'INACTIVE':
    case 'BLOCKED':
    case 'UNQUALIFIED':
    case 'CLOSED_LOST':
    case 'OVERDUE':
    case 'REJECTED':
    case 'DEFERRED':
      return 'danger'
    default:
      return 'neutral'
  }
}
