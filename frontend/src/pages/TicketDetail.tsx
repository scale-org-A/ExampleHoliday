import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ticketService } from '../services/services'
import { Ticket } from '../types'
import { ArrowLeft, Calendar, User, Landmark, HelpCircle, ShieldAlert, AlertTriangle } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'

export default function TicketDetail() {
  const { id } = useParams<{ id: string }>()
  const queryClient = useQueryClient()
  const { addToast } = useToastStore()

  const { data: response, isLoading } = useQuery({
    queryKey: ['ticket', id],
    queryFn: () => ticketService.getTicket(Number(id)),
    enabled: !!id
  })

  const t: Ticket = response?.data

  const updateMutation = useMutation({
    mutationFn: (data: Partial<Ticket>) => ticketService.updateTicket(Number(id), data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ticket', id] })
      queryClient.invalidateQueries({ queryKey: ['tickets'] })
      addToast('Ticket updated successfully', 'success')
    },
    onError: (err: any) => {
      addToast(err?.message || 'Failed to update ticket', 'error')
    }
  })

  if (isLoading) {
    return (
      <div className="crm-page animate-fade-in max-w-3xl">
        <div className="crm-card p-8 animate-pulse space-y-4">
          <div className="h-6 bg-slate-100 rounded w-1/3" />
          <div className="h-10 bg-slate-100 rounded" />
        </div>
      </div>
    )
  }

  if (!t) {
    return (
      <div className="crm-page max-w-3xl text-center">
        <div className="crm-card p-12">
          <p className="text-sm font-semibold text-rose-500">Ticket not found</p>
          <Link to="/tickets" className="mt-4 inline-block btn btn-secondary">
            Back to List
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="crm-page animate-fade-in max-w-3xl">
      <Link to="/tickets" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors mb-2">
        <ArrowLeft className="w-4 h-4" /> Back to Tickets
      </Link>

      <Card className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-50 flex items-center justify-center text-cyan-600">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">{t.title}</h3>
              <p className="text-xs text-slate-400">Ticket Number: {t.ticketNumber}</p>
            </div>
          </div>

          <div className="flex gap-2 items-center">
            {/* Direct status change select */}
            <select
              value={t.status}
              onChange={e => updateMutation.mutate({ status: e.target.value })}
              className="form-input h-10 py-1 px-3 text-xs w-auto min-w-[120px]"
            >
              <option value="NEW">NEW</option>
              <option value="ASSIGNED">ASSIGNED</option>
              <option value="IN_PROGRESS">IN PROGRESS</option>
              <option value="RESOLVED">RESOLVED</option>
              <option value="CLOSED">CLOSED</option>
            </select>

            {/* Direct priority change select */}
            <select
              value={t.priority}
              onChange={e => updateMutation.mutate({ priority: e.target.value })}
              className="form-input h-10 py-1 px-3 text-xs w-auto min-w-[120px]"
            >
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
              <option value="URGENT">URGENT</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-semibold block">Customer Organization</span>
            <div className="flex items-center gap-2 text-slate-800 font-semibold">
              <Landmark className="w-4 h-4 text-slate-400 shrink-0" />
              {t.customerName || 'N/A'}
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-semibold block">Client Contact Person</span>
            <div className="flex items-center gap-2 text-slate-700">
              <User className="w-4 h-4 text-slate-400 shrink-0" />
              {t.contactName || 'N/A'}
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-semibold block">Assigned Representative</span>
            <div className="flex items-center gap-2 text-slate-700">
              <ShieldAlert className="w-4 h-4 text-slate-400 shrink-0" />
              {t.assignedToName || 'Unassigned'}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-400 block">Issue Description</span>
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
            {t.description}
          </div>
        </div>
      </Card>
    </div>
  )
}
