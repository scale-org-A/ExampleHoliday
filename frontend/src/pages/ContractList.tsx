import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { contractService } from '../services/services'
import { Contract } from '../types'
import { Link } from 'react-router-dom'
import { FileCheck, Search, Plus, Eye, Trash2 } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { Badge, statusBadgeVariant } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { TableRowSkeleton } from '../components/ui/Skeleton'

export default function ContractList() {
  const [search, setSearch] = React.useState('')
  const queryClient = useQueryClient()
  const { addToast } = useToastStore()

  const { data: response, isLoading } = useQuery({
    queryKey: ['contracts', search],
    queryFn: () => contractService.listContracts({ search })
  })
  const deleteMutation = useMutation({
    mutationFn: (id: number) => contractService.deleteContract(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['contracts'] }); addToast('Contract deleted', 'success') },
    onError: (err: any) => addToast(err?.response?.data?.message || 'Delete failed', 'error')
  })
  const contracts: Contract[] = response?.data?.content || []

  return (
    <div className="crm-page animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-200">
            <FileCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Contracts</h1>
            <p className="text-sm text-slate-500">Manage all signed and active contracts</p>
          </div>
        </div>
        <Link to="/contracts/create">
          <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>New Contract</Button>
        </Link>
      </div>

      <div className="crm-card p-0 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <div className="relative max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text" placeholder="Search contracts..." value={search}
              onChange={e => setSearch(e.target.value)}
              className="form-input pl-10"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="crm-table">
            <thead>
              <tr>
                {['Contract #', 'Title', 'Customer', 'Status', 'Value', 'End Date', 'Actions'].map(h => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading ? Array.from({length:5}).map((_,i) => <TableRowSkeleton key={i} cols={7} />) :
              contracts.length === 0 ? (
                <tr><td colSpan={7}><EmptyState icon={<FileCheck className="w-6 h-6"/>} title="No contracts" description="Create your first contract." /></td></tr>
              ) : contracts.map(c => (
                 <tr key={c.id}>
                  <td><span className="font-mono font-bold text-blue-600 text-[15px]">{c.contractNumber}</span></td>
                  <td><p className="crm-table-company truncate max-w-[160px]">{c.title}</p></td>
                  <td><p className="crm-table-contact-name">{c.customerName || '—'}</p></td>
                  <td><Badge variant={statusBadgeVariant(c.status)} dot>{c.status}</Badge></td>
                  <td><p className="text-[15px] font-bold text-slate-900">${(c.value||0).toLocaleString()}</p></td>
                  <td><p className="text-[15px] font-semibold text-slate-700">{c.endDate ? new Date(c.endDate).toLocaleDateString() : '—'}</p></td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <Link to={`/contracts/${c.id}`}>
                        <button className="crm-table-action-btn-secondary">
                          <Eye className="w-3.5 h-3.5"/>
                          View
                        </button>
                      </Link>
                      <button
                        className="crm-table-action-btn-danger"
                        onClick={() => deleteMutation.mutate(c.id)}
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
