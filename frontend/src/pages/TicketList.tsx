import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ticketService } from '../services/services'
import { Ticket } from '../types'
import { Link } from 'react-router-dom'
import { Search, Plus, Eye, Trash2, HelpCircle, Filter } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { Badge, statusBadgeVariant } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { TableRowSkeleton } from '../components/ui/Skeleton'

export default function TicketList() {
  const [search, setSearch] = React.useState('')
  const [status, setStatus] = React.useState('')
  const [priority, setPriority] = React.useState('')
  const queryClient = useQueryClient()
  const { addToast } = useToastStore()

  const { data: response, isLoading } = useQuery({
    queryKey: ['tickets', search, status, priority],
    queryFn: () => ticketService.listTickets({ search, status, priority })
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => ticketService.deleteTicket(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] })
      addToast('Ticket deleted successfully', 'success')
    },
    onError: (err: any) => {
      addToast(err || 'Failed to delete ticket', 'error')
    }
  })

  const tickets: Ticket[] = response?.data?.content || []

  return (
    <div className="crm-page animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-400 flex items-center justify-center shadow-lg shadow-cyan-200">
            <HelpCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Support Tickets</h1>
            <p className="text-sm text-slate-500">Manage and resolve client issue reports and support tickets</p>
          </div>
        </div>
        <Link to="/tickets/create">
          <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>
            Open Ticket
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
              placeholder="Search tickets..."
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
              <option value="NEW">NEW</option>
              <option value="ASSIGNED">ASSIGNED</option>
              <option value="IN_PROGRESS">IN PROGRESS</option>
              <option value="RESOLVED">RESOLVED</option>
              <option value="CLOSED">CLOSED</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="form-input w-auto min-w-[140px]"
            >
              <option value="">All Priorities</option>
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
              <option value="URGENT">URGENT</option>
            </select>
          </div>

          <div className="ml-auto text-xs text-slate-400 font-medium">
            {!isLoading && `${tickets.length} ticket${tickets.length !== 1 ? 's' : ''}`}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Ticket No.</th>
                <th>Title</th>
                <th>Customer</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Assignee</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={7} />)
              ) : tickets.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <EmptyState
                      icon={<HelpCircle className="w-6 h-6" />}
                      title="No support tickets found"
                      description="Create a ticket or log an issue to start tracking solutions."
                    />
                  </td>
                </tr>
              ) : (
                tickets.map(t => (
                  <tr key={t.id}>
                    <td>
                      <div className="flex items-center gap-2 font-mono">
                        <HelpCircle className="w-4.5 h-4.5 text-blue-500 shrink-0" />
                        <span className="font-mono font-bold text-blue-600 text-[15px]">{t.ticketNumber}</span>
                      </div>
                    </td>
                    <td><p className="crm-table-company truncate max-w-[200px]">{t.title}</p></td>
                    <td><span className="crm-table-contact-name">{t.customerName || 'N/A'}</span></td>
                    <td>
                      <Badge variant={t.priority === 'URGENT' ? 'danger' : t.priority === 'HIGH' ? 'warning' : t.priority === 'MEDIUM' ? 'primary' : 'neutral'} dot>
                        {t.priority}
                      </Badge>
                    </td>
                    <td>
                      <Badge variant={t.status === 'RESOLVED' || t.status === 'CLOSED' ? 'success' : t.status === 'IN_PROGRESS' ? 'info' : 'neutral'} dot>
                        {t.status}
                      </Badge>
                    </td>
                    <td><span className="text-[15px] font-semibold text-slate-700">{t.assignedToName || 'Unassigned'}</span></td>
                    <td>
                      <div className="flex items-center justify-end gap-1.5">
                        <Link to={`/tickets/${t.id}`}>
                          <button className="crm-table-action-btn-secondary">
                            <Eye className="w-3.5 h-3.5" />
                            View
                          </button>
                        </Link>
                        <button
                          className="crm-table-action-btn-danger"
                          onClick={() => { if(confirm('Delete this ticket?')) deleteMutation.mutate(t.id) }}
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
