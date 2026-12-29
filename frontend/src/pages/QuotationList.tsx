import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { quotationService } from '../services/services'
import { Quotation } from '../types'
import { Link } from 'react-router-dom'
import { FileText, Search, Plus, Eye, Trash2 } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { Badge, statusBadgeVariant } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { TableRowSkeleton } from '../components/ui/Skeleton'

export default function QuotationList() {
  const [search, setSearch] = React.useState('')
  const queryClient = useQueryClient()
  const { addToast } = useToastStore()

  const { data: response, isLoading } = useQuery({
    queryKey: ['quotations', search],
    queryFn: () => quotationService.listQuotations({ search })
  })
  const deleteMutation = useMutation({
    mutationFn: (id: number) => quotationService.deleteQuotation(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['quotations'] }); addToast('Quotation deleted', 'success') },
    onError: (err: any) => addToast(err?.response?.data?.message || 'Delete failed', 'error')
  })
  const quotations: Quotation[] = response?.data?.content || []

  return (
    <div className="crm-page animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-200">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Quotations</h1>
            <p className="text-sm text-slate-500">Manage sales quotations and proposals</p>
          </div>
        </div>
        <Link to="/quotations/create">
          <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>New Quotation</Button>
        </Link>
      </div>

      <div className="crm-card p-0 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <div className="relative max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text" placeholder="Search quotations..." value={search}
              onChange={e => setSearch(e.target.value)}
              className="form-input pl-10"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="crm-table">
            <thead>
              <tr>
                {['Quotation #', 'Title', 'Customer', 'Status', 'Amount', 'Valid Until', 'Actions'].map(h => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading ? Array.from({length:5}).map((_,i) => <TableRowSkeleton key={i} cols={7} />) :
              quotations.length === 0 ? (
                <tr><td colSpan={7}><EmptyState icon={<FileText className="w-6 h-6"/>} title="No quotations" description="Create your first quotation." /></td></tr>
              ) : quotations.map(q => (
                 <tr key={q.id}>
                  <td><span className="font-mono font-bold text-blue-600 text-[15px]">{q.quotationNumber}</span></td>
                  <td><p className="crm-table-company truncate max-w-[160px]">{q.title}</p></td>
                  <td><p className="crm-table-contact-name">{q.customerName || '—'}</p></td>
                  <td><Badge variant={statusBadgeVariant(q.status)} dot>{q.status}</Badge></td>
                  <td><p className="text-[15px] font-bold text-slate-900">${(q.finalAmount||0).toLocaleString()}</p></td>
                  <td><p className="text-[15px] font-semibold text-slate-700">{q.validUntil ? new Date(q.validUntil).toLocaleDateString() : '—'}</p></td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <Link to={`/quotations/${q.id}`}>
                        <button className="crm-table-action-btn-secondary">
                          <Eye className="w-3.5 h-3.5"/>
                          View
                        </button>
                      </Link>
                      <button
                        className="crm-table-action-btn-danger"
                        onClick={() => deleteMutation.mutate(q.id)}
                      >
                        <Trash2 className="w-3.5 h-3.5"/>
                        Delete
                      </button>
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
