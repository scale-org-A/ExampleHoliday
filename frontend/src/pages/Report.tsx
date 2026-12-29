import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { reportService } from '../services/services'
import { useAuthStore } from '../stores/authStore'
import { useToastStore } from '../stores/toastStore'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { BarChart3, TrendingUp, DollarSign, Users, Award, ShieldAlert, FileText, Download, Calendar } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

const performanceData = [
  { name: 'Q1', Leads: 240, Sales: 40 },
  { name: 'Q2', Leads: 300, Sales: 80 },
  { name: 'Q3', Leads: 450, Sales: 120 },
  { name: 'Q4', Leads: 520, Sales: 210 }
]

export default function Report() {
  const { user } = useAuthStore()
  const isAuthorized = user?.roles.some((r: string) => ['ROLE_ADMIN', 'ROLE_MANAGER'].includes(r))

  const [year, setYear] = React.useState<number>(new Date().getFullYear())
  const [month, setMonth] = React.useState<number | undefined>(undefined)
  const [exportingType, setExportingType] = React.useState<string | null>(null)

  // Fetch Revenue Report
  const { data: revRes } = useQuery({
    queryKey: ['report-revenue', year, month],
    queryFn: () => reportService.getRevenueReport(year || undefined, month || undefined),
    enabled: isAuthorized
  })

  // Fetch Customers Report
  const { data: custRes } = useQuery({
    queryKey: ['report-customers'],
    queryFn: () => reportService.getCustomerReport(),
    enabled: isAuthorized
  })

  // Fetch Contracts Report
  const { data: contrRes } = useQuery({
    queryKey: ['report-contracts'],
    queryFn: () => reportService.getContractReport(),
    enabled: isAuthorized
  })

  // Fetch Employees Report
  const { data: empRes } = useQuery({
    queryKey: ['report-employees'],
    queryFn: () => reportService.getEmployeeReport(),
    enabled: isAuthorized
  })

  const handleExport = async (type: string, format: 'csv' | 'pdf') => {
    setExportingType(`${type}_${format}`)
    try {
      const response = format === 'csv'
        ? await reportService.exportExcel(type)
        : await reportService.exportPdf(type)

      const blobType = format === 'csv' ? 'text/csv' : 'application/pdf'
      const blob = new Blob([response], { type: blobType })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `report_${type}_${new Date().toISOString().substring(0, 10)}.${format}`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
      useToastStore.getState().addToast('Report file downloaded successfully!', 'success')
    } catch (err: any) {
      useToastStore.getState().addToast(err?.message || 'Failed to download report', 'error')
    } finally {
      setExportingType(null)
    }
  }

  if (!isAuthorized) {
    return (
      <div className="crm-page animate-fade-in max-w-2xl text-center">
        <Card className="p-8 space-y-4">
          <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">Access Restricted</h3>
          <p className="text-sm text-slate-500">
            Performance Analytics and financial reports are restricted to **Admin** or **Manager** roles only.
          </p>
        </Card>
      </div>
    )
  }

  const revenue = revRes?.data?.totalRevenue || 0
  const activeContracts = contrRes?.data?.activeContracts || 0
  const totalContracts = contrRes?.data?.totalContracts || 0
  const activeCustomers = custRes?.data?.activeCustomers || 0
  const totalCustomers = custRes?.data?.totalCustomers || 0
  const totalEmployees = empRes?.data?.totalEmployees || 0

  return (
    <div className="crm-page animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-blue-400 flex items-center justify-center shadow-lg shadow-indigo-200">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Performance Analytics</h1>
            <p className="text-sm text-slate-500">Marketing reports and sales statistics</p>
          </div>
        </div>

        {/* Date Filter */}
        <div className="flex items-center gap-3 bg-white border border-slate-200 p-3 rounded-2xl shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>Scope:</span>
          </div>
          <div>
            <select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="form-input h-9 py-1 px-3 text-xs w-24"
            >
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </select>
          </div>
          <div>
            <select
              value={month || ''}
              onChange={(e) => setMonth(e.target.value ? Number(e.target.value) : undefined)}
              className="form-input h-9 py-1 px-3 text-xs w-28"
            >
              <option value="">All Months</option>
              {Array.from({ length: 12 }, (_, idx) => (
                <option key={idx + 1} value={idx + 1}>
                  Month {idx + 1}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Revenue Card */}
        <Card className="flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Estimated Revenue</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h4 className="text-2xl font-bold text-slate-900">${revenue.toLocaleString()}</h4>
            <span className="text-xs text-slate-500 font-semibold">{revRes?.data?.contractCount || 0} signed contracts</span>
          </div>
          <div className="flex items-center gap-1.5 border-t border-slate-100 pt-3">
            <button
              onClick={() => handleExport('revenue', 'csv')}
              disabled={exportingType !== null}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 border border-slate-200 text-xs font-semibold text-slate-600 rounded-xl hover:bg-slate-50"
            >
              <Download className="w-3.5 h-3.5" /> CSV
            </button>
            <button
              onClick={() => handleExport('revenue', 'pdf')}
              disabled={exportingType !== null}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 border border-slate-200 text-xs font-semibold text-slate-600 rounded-xl hover:bg-slate-50"
            >
              <FileText className="w-3.5 h-3.5" /> PDF
            </button>
          </div>
        </Card>

        {/* Customer Metric Card */}
        <Card className="flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Registered Customers</span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h4 className="text-2xl font-bold text-slate-900">{totalCustomers}</h4>
            <span className="text-xs text-slate-500 font-semibold">{activeCustomers} active accounts</span>
          </div>
          <div className="flex items-center gap-1.5 border-t border-slate-100 pt-3">
            <button
              onClick={() => handleExport('customers', 'csv')}
              disabled={exportingType !== null}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 border border-slate-200 text-xs font-semibold text-slate-600 rounded-xl hover:bg-slate-50"
            >
              <Download className="w-3.5 h-3.5" /> CSV
            </button>
            <button
              onClick={() => handleExport('customers', 'pdf')}
              disabled={exportingType !== null}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 border border-slate-200 text-xs font-semibold text-slate-600 rounded-xl hover:bg-slate-50"
            >
              <FileText className="w-3.5 h-3.5" /> PDF
            </button>
          </div>
        </Card>

        {/* Contracts Metric Card */}
        <Card className="flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Signed Contracts</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-605">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h4 className="text-2xl font-bold text-slate-900">{totalContracts}</h4>
            <span className="text-xs text-slate-500 font-semibold">{activeContracts} active files</span>
          </div>
          <div className="flex items-center gap-1.5 border-t border-slate-100 pt-3">
            <button
              onClick={() => handleExport('contracts', 'csv')}
              disabled={exportingType !== null}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 border border-slate-200 text-xs font-semibold text-slate-600 rounded-xl hover:bg-slate-50"
            >
              <Download className="w-3.5 h-3.5" /> CSV
            </button>
            <button
              onClick={() => handleExport('contracts', 'pdf')}
              disabled={exportingType !== null}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 border border-slate-200 text-xs font-semibold text-slate-600 rounded-xl hover:bg-slate-50"
            >
              <FileText className="w-3.5 h-3.5" /> PDF
            </button>
          </div>
        </Card>

        {/* Employees Metric Card */}
        <Card className="flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Employee Strength</span>
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h4 className="text-2xl font-bold text-slate-900">{totalEmployees}</h4>
            <span className="text-xs text-slate-500 font-semibold">Active staff credentials</span>
          </div>
          <div className="flex items-center gap-1.5 border-t border-slate-100 pt-3">
            <button
              onClick={() => handleExport('employees', 'csv')}
              disabled={exportingType !== null}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 border border-slate-200 text-xs font-semibold text-slate-600 rounded-xl hover:bg-slate-50"
            >
              <Download className="w-3.5 h-3.5" /> CSV
            </button>
            <button
              onClick={() => handleExport('employees', 'pdf')}
              disabled={exportingType !== null}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 border border-slate-200 text-xs font-semibold text-slate-600 rounded-xl hover:bg-slate-50"
            >
              <FileText className="w-3.5 h-3.5" /> PDF
            </button>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leads acquisition */}
        <Card className="space-y-4">
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Leads Acquisition Trend</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#E2E8F0', borderRadius: '12px' }} />
                <Line type="monotone" dataKey="Leads" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 4, fill: '#3B82F6', strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Won Sales */}
        <Card className="space-y-4">
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Closed Deals Trend</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#E2E8F0', borderRadius: '12px' }} />
                <Bar dataKey="Sales" fill="#10B981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  )
}
