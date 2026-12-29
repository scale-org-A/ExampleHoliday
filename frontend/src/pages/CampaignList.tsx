import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { campaignService } from '../services/services'
import { Campaign } from '../types'
import { Link } from 'react-router-dom'
import { Search, Plus, Eye, Trash2, Megaphone, Filter } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { Badge, statusBadgeVariant } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { TableRowSkeleton } from '../components/ui/Skeleton'

export default function CampaignList() {
  const [search, setSearch] = React.useState('')
  const [status, setStatus] = React.useState('')
  const queryClient = useQueryClient()
  const { addToast } = useToastStore()

  const { data: response, isLoading } = useQuery({
    queryKey: ['campaigns', search, status],
    queryFn: () => campaignService.listCampaigns({ search, status })
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => campaignService.deleteCampaign(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaigns'] })
      addToast('Campaign deleted successfully', 'success')
    },
    onError: (err: any) => {
      addToast(err?.response?.data?.message || err.message || 'Failed to delete campaign', 'error')
    }
  })

  const campaigns: Campaign[] = response?.data?.content || []

  return (
    <div className="crm-page animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-400 flex items-center justify-center shadow-lg shadow-purple-200">
            <Megaphone className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Campaigns</h1>
            <p className="text-sm text-slate-500">Manage promotional campaigns, budgets, and actual costs</p>
          </div>
        </div>
        <Link to="/campaigns/create">
          <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>
            New Campaign
          </Button>
        </Link>
      </div>

      {/* Table Card */}
      <div className="crm-card p-0 overflow-hidden">
        {/* Filter Bar */}
        <div className="flex items-center gap-3 flex-wrap p-5 border-b border-slate-100">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search campaigns..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-input pl-10"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="form-input w-auto min-w-[140px]"
            >
              <option value="">All Statuses</option>
              <option value="PLANNING">Planning</option>
              <option value="ACTIVE">Active</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
          <div className="ml-auto text-xs text-slate-400 font-medium">
            {!isLoading && `${campaigns.length} campaign${campaigns.length !== 1 ? 's' : ''}`}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Campaign Name</th>
                <th>Type</th>
                <th>Budget</th>
                <th>Expected Rev.</th>
                <th>Status</th>
                <th>Dates</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={7} />)
              ) : campaigns.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <EmptyState
                      icon={<Megaphone className="w-6 h-6" />}
                      title="No campaigns found"
                      description="Create a promotional campaign to attract prospects and leads."
                    />
                  </td>
                </tr>
              ) : (
                campaigns.map(c => (
                  <tr key={c.id}>
                    <td>
                      <div className="flex items-center gap-2">
                        <Megaphone className="w-4.5 h-4.5 text-blue-500 shrink-0" />
                        <span className="crm-table-company">{c.name}</span>
                      </div>
                    </td>
                    <td><span className="text-[15px] font-semibold text-slate-700">{c.type}</span></td>
                    <td><span className="text-[15px] font-bold text-slate-900">${c.budget?.toLocaleString() || '0'}</span></td>
                    <td><span className="text-[15px] font-bold text-slate-900">${c.expectedRevenue?.toLocaleString() || '0'}</span></td>
                    <td>
                      <Badge variant={statusBadgeVariant(c.status)} dot>{c.status}</Badge>
                    </td>
                    <td>
                      <span className="text-[15px] font-semibold text-slate-700">
                        {c.startDate ? new Date(c.startDate).toLocaleDateString() : '—'} - {c.endDate ? new Date(c.endDate).toLocaleDateString() : '—'}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center justify-end gap-1.5">
                        <Link to={`/campaigns/${c.id}`}>
                          <button className="crm-table-action-btn-secondary">
                            <Eye className="w-3.5 h-3.5" />
                            View
                          </button>
                        </Link>
                        <button
                          className="crm-table-action-btn-danger"
                          onClick={() => { if(confirm('Delete this campaign?')) deleteMutation.mutate(c.id) }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
