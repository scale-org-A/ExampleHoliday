import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { leadService } from '../services/services'
import { Lead } from '../types'
import { Link } from 'react-router-dom'
import { Users, Search, Plus, Eye, Mail, Phone, Filter, Target } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import { Badge, statusBadgeVariant } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { TableRowSkeleton } from '../components/ui/Skeleton'
import { Avatar } from '../components/ui/Avatar'

const SOURCE_LABELS: Record<string, string> = {
  WEBSITE: 'Website', REFERRAL: 'Referral', EMAIL: 'Email',
  PHONE: 'Phone', SOCIAL: 'Social Media', EVENT: 'Event', OTHER: 'Other'
}

export default function LeadList() {
  const [search, setSearch]   = useState('')
  const [status, setStatus]   = useState('')
  const { user } = useAuthStore()

  const canCreate = user?.roles.some(r => ['MANAGER', 'SALES', 'MARKETING'].includes(r))

  const { data: response, isLoading } = useQuery({
    queryKey: ['leads', search, status],
    queryFn: () => leadService.listLeads({ search, status })
  })
  const leads: Lead[] = response?.data?.content || []

  return (
    <div className="crm-page animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-purple-400 flex items-center justify-center shadow-lg shadow-purple-200">
            <Target className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Leads</h1>
            <p className="text-sm text-slate-500">Track and nurture prospective customers</p>
          </div>
        </div>
        {canCreate && (
          <Link to="/leads/create">
            <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>
              Add Lead
            </Button>
          </Link>
        )}
      </div>

      {/* Table Card */}
      <div className="crm-card p-0 overflow-hidden">
        {/* Filter Bar */}
        <div className="flex items-center gap-3 flex-wrap p-5 border-b border-slate-100">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search leads by name, email..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="form-input pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={status}
              onChange={e => setStatus(e.target.value)}
              className="form-input w-auto min-w-[140px]"
            >
              <option value="">All Status</option>
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="QUALIFIED">Qualified</option>
              <option value="UNQUALIFIED">Unqualified</option>
            </select>
          </div>
          <div className="ml-auto text-xs text-slate-400 font-medium">
            {!isLoading && `${leads.length} record${leads.length !== 1 ? 's' : ''}`}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Lead</th>
                <th>Company</th>
                <th>Contact</th>
                <th>Source</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={6} />)
              ) : leads.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <EmptyState
                      icon={<Target className="w-6 h-6" />}
                      title="No leads found"
                      description={search ? `No results for "${search}"` : 'Add your first lead to start tracking.'}
                      action={canCreate ? (
                        <Link to="/leads/create">
                          <Button variant="primary" size="sm" icon={<Plus className="w-3.5 h-3.5" />}>Add Lead</Button>
                        </Link>
                      ) : undefined}
                    />
                  </td>
                </tr>
              ) : leads.map(l => (
                <tr key={l.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <Avatar name={`${l.firstName} ${l.lastName}`} size="sm" />
                      <div>
                        <p className="crm-table-contact-name">{l.firstName} {l.lastName}</p>
                        {l.title && <p className="crm-table-contact-title">{l.title}</p>}
                      </div>
                    </div>
                  </td>
                  <td>
                    <p className="crm-table-company">{l.company || <span className="text-slate-400 italic">Individual</span>}</p>
                  </td>
                  <td>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-slate-600">
                        <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="crm-table-email">{l.email}</span>
                      </div>
                      {l.phone && (
                        <div className="flex items-center gap-1.5 text-slate-600">
                          <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="crm-table-phone">{l.phone}</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td>
                    <p className="text-[15px] font-semibold text-slate-700">{SOURCE_LABELS[l.source || ''] || l.source || '—'}</p>
                  </td>
                  <td>
                    <Badge variant={statusBadgeVariant(l.status)} dot>{l.status}</Badge>
                  </td>
                  <td>
                    <div className="flex items-center justify-end">
                      <Link to={`/leads/${l.id}`}>
                        <button className="crm-table-action-btn-secondary">
                          <Eye className="w-3.5 h-3.5" />
                          View
                        </button>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
