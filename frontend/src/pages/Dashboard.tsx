import React from 'react'
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts'
import {
  Users, Briefcase, Landmark, ArrowUpRight, ArrowDownRight,
  FileText, Award, TrendingUp, Target, Zap, BarChart3,
  CheckCircle, Clock, Star, Activity
} from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/services'
import { StatCard } from '../components/ui/StatCard'

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'white',
        border: '1px solid #E5E7EB',
        borderRadius: 12,
        padding: '10px 14px',
        boxShadow: '0 15px 40px rgba(37,99,235,.08)',
        fontSize: 13,
      }}>
        <p style={{ fontWeight: 700, color: '#0F172A', marginBottom: 4 }}>{label}</p>
        {payload.map((p: any) => (
          <p key={p.dataKey} style={{ color: p.color, fontWeight: 600 }}>
            {p.name}: ${p.value?.toLocaleString()}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function Dashboard() {
  const { data: response, isLoading } = useQuery({
    queryKey: ['dashboardSummary'],
    queryFn: () => dashboardService.getSummary()
  })

  const summary = response?.data || {
    totalCustomers: 0,
    totalLeads: 0,
    totalOpportunities: 0,
    totalQuotations: 0,
    totalContracts: 0,
    totalRevenue: 0,
    monthlyStats: [],
    yearlyStats: [],
    topSales: []
  }

  const chartData = summary.monthlyStats && summary.monthlyStats.length > 0
    ? summary.monthlyStats.map((item: any) => ({
        name: item.month,
        Revenue: item.revenue,
        Target: item.revenue * 1.2,
      }))
    : [
        { name: 'Jan', Revenue: 12000, Target: 15000 },
        { name: 'Feb', Revenue: 19000, Target: 20000 },
        { name: 'Mar', Revenue: 15000, Target: 18000 },
        { name: 'Apr', Revenue: 25000, Target: 22000 },
        { name: 'May', Revenue: 22000, Target: 24000 },
        { name: 'Jun', Revenue: 30000, Target: 28000 },
      ]

  const statCards = [
    {
      title: 'Total Customers',
      value: summary.totalCustomers.toLocaleString(),
      change: '+12.5%',
      changeType: 'up' as const,
      icon: <Users className="w-5 h-5" />,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      subtitle: 'Active accounts',
    },
    {
      title: 'Total Leads',
      value: summary.totalLeads.toLocaleString(),
      change: '+8.4%',
      changeType: 'up' as const,
      icon: <Target className="w-5 h-5" />,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
      subtitle: 'In pipeline',
    },
    {
      title: 'Opportunities',
      value: summary.totalOpportunities.toLocaleString(),
      change: '+15.2%',
      changeType: 'up' as const,
      icon: <Briefcase className="w-5 h-5" />,
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      subtitle: 'Active deals',
    },
    {
      title: 'Won Revenue',
      value: `$${summary.totalRevenue.toLocaleString()}`,
      change: '+20.1%',
      changeType: 'up' as const,
      icon: <Landmark className="w-5 h-5" />,
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
      subtitle: 'Total closed',
    },
  ]

  if (isLoading) {
    return (
      <div className="crm-page">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="crm-card p-6 animate-pulse">
              <div className="h-4 bg-slate-100 rounded w-2/3 mb-4" />
              <div className="h-8 bg-slate-100 rounded w-1/2 mb-2" />
              <div className="h-3 bg-slate-100 rounded w-3/4" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="crm-page animate-fade-in">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Welcome back! Here's what's happening with your business today.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-2xl px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
            <Activity className="w-4 h-4 text-emerald-500" />
            <span>Live</span>
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map(card => (
          <StatCard key={card.title} {...card} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Area Chart */}
        <div className="crm-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900">Revenue Overview</h3>
              <p className="text-xs text-slate-400 mt-1">Monthly revenue vs target</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-slate-500">Revenue</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-slate-200" />
                <span className="text-slate-500">Target</span>
              </div>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="targetGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E2E8F0" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#E2E8F0" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="Target" stroke="#CBD5E1" strokeWidth={2} fill="url(#targetGrad)" strokeDasharray="5 5" name="Target" />
                <Area type="monotone" dataKey="Revenue" stroke="#3B82F6" strokeWidth={2.5} fill="url(#revenueGrad)" dot={{ r: 4, fill: '#3B82F6', strokeWidth: 0 }} activeDot={{ r: 6 }} name="Revenue" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Performers */}
        <div className="crm-card p-6 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                Top Performers
              </h3>
              <p className="text-xs text-slate-400 mt-1">Based on won revenue</p>
            </div>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto">
            {summary.topSales && summary.topSales.length > 0 ? (
              summary.topSales.map((sales: any, idx: number) => (
                <div key={sales.userId} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    idx === 0 ? 'bg-amber-100 text-amber-700' :
                    idx === 1 ? 'bg-slate-100 text-slate-600' :
                    idx === 2 ? 'bg-orange-100 text-orange-700' :
                    'bg-blue-50 text-blue-600'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{sales.fullName}</p>
                    <p className="text-xs text-slate-400">{sales.contractCount} contracts</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-emerald-600">${sales.totalSales?.toLocaleString()}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-8">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center mb-3">
                  <Award className="w-6 h-6 text-amber-400" />
                </div>
                <p className="text-sm font-medium text-slate-600">No data yet</p>
                <p className="text-xs text-slate-400">Sales performance will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Stats */}
        <div className="crm-card p-6">
          <h3 className="text-base font-bold text-slate-900 mb-5 flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-500" />
            Quick Stats
          </h3>
          <div className="space-y-4">
            {[
              { label: 'Contracts Signed', value: summary.totalContracts, color: 'bg-blue-500', max: 50 },
              { label: 'Quotations Sent', value: summary.totalQuotations, color: 'bg-purple-500', max: 80 },
              { label: 'Win Rate', value: `${summary.totalContracts > 0 && summary.totalOpportunities > 0 ? Math.round((summary.totalContracts / summary.totalOpportunities) * 100) : 0}%`, color: 'bg-emerald-500', max: 100 },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-slate-600">{item.label}</span>
                  <span className="text-sm font-bold text-slate-900">{item.value}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all duration-700`}
                    style={{ width: `${Math.min(100, typeof item.value === 'string' ? parseInt(item.value) : (Number(item.value) / item.max) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contracts Bar Chart */}
        <div className="crm-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-bold text-slate-900">Pipeline Activity</h3>
              <p className="text-xs text-slate-400 mt-1">Monthly breakdown</p>
            </div>
            <BarChart3 className="w-5 h-5 text-slate-300" />
          </div>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barSize={20}>
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#60A5FA" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="Revenue" fill="url(#barGrad)" radius={[8, 8, 0, 0]} name="Revenue" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
