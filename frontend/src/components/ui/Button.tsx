import React from 'react'
import { Loader2 } from 'lucide-react'

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline'
type Size    = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
  icon?: React.ReactNode
  iconRight?: React.ReactNode
}

const variantClass: Record<Variant, string> = {
  primary:   'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 border-none transition-all active:scale-[0.99]',
  secondary: 'bg-white text-blue-600 border border-blue-200 hover:bg-blue-50/60 font-semibold shadow-xs transition-all active:scale-[0.99]',
  danger:    'bg-gradient-to-r from-red-600 to-red-500 text-white hover:from-red-700 hover:to-red-600 font-semibold shadow-md shadow-red-500/20 border-none transition-all active:scale-[0.99]',
  ghost:     'text-slate-600 hover:bg-blue-50/70 hover:text-blue-600 font-semibold transition-all',
  outline:   'border border-blue-300 text-blue-600 hover:bg-blue-50/60 font-semibold transition-all',
}

const sizeClass: Record<Size, string> = {
  sm: 'text-xs px-3.5 h-8 gap-1.5 rounded-xl',
  md: 'text-sm px-5 h-11 gap-2 rounded-[14px]',
  lg: 'text-base px-6 h-12 gap-2.5 rounded-[16px]',
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={[
        'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-150',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'select-none disabled:opacity-50 disabled:cursor-not-allowed',
        variantClass[variant],
        sizeClass[size],
        className,
      ].join(' ')}
    >
      {loading
        ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
        : icon && <span className="shrink-0">{icon}</span>
      }
      {children && <span>{children}</span>}
      {iconRight && !loading && <span className="shrink-0">{iconRight}</span>}
    </button>
  )
}
