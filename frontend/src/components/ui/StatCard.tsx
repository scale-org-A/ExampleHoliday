import React from 'react'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  change?: string
  changeType?: 'up' | 'down' | 'neutral'
  icon: React.ReactNode
  iconBg?: string
  iconColor?: string
  subtitle?: string
}

export function StatCard({
  title,
  value,
  change,
  changeType = 'up',
  icon,
  iconBg = 'bg-blue-50',
  iconColor = 'text-blue-600',
  subtitle,
}: StatCardProps) {
  return (
    <div className="crm-card-hover p-6 flex items-start justify-between cursor-default group">
      <div className="space-y-2">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</p>
        <p className="text-3xl font-extrabold text-slate-900 tracking-tight">{value}</p>
        {change && (
          <div className="flex items-center gap-1.5 text-xs font-bold mt-1">
            <span className={`inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${
              changeType === 'up'      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              : changeType === 'down' ? 'bg-rose-50 text-rose-700 border border-rose-200'
              : 'bg-slate-100 text-slate-600'
            }`}>
              {changeType === 'up'   && <ArrowUpRight className="w-3.5 h-3.5" />}
              {changeType === 'down' && <ArrowDownRight className="w-3.5 h-3.5" />}
              <span>{change}</span>
            </span>
            <span className="text-slate-400 font-medium">vs last month</span>
          </div>
        )}
        {subtitle && <p className="text-xs text-slate-400 font-medium">{subtitle}</p>}
      </div>
      <div className={`w-12 h-12 rounded-2xl ${iconBg} ${iconColor} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform duration-200`}>
        {icon}
      </div>
    </div>
  )
}
