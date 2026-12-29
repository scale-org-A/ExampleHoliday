import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { customerService, reportService } from '../services/services'
import { Customer } from '../types'
import { Link } from 'react-router-dom'
import {
  UserCheck, Search, Plus, Eye, Trash2, Download,
  AlertTriangle, X, Mail, Phone, Filter, Users
} from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { useAuthStore } from '../stores/authStore'
import { Badge, statusBadgeVariant } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { TableRowSkeleton } from '../components/ui/Skeleton'
import { Avatar } from '../components/ui/Avatar'
import { Modal } from '../components/ui/Modal'

export default function CustomerList() {
  const [search, setSearch]               = useState('')
  const [statusFilter, setStatusFilter]   = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null)
  const queryClient = useQueryClient()
  const { addToast } = useToastStore()
  const { user } = useAuthStore()

  const canCreate = user?.roles.some(r => ['MANAGER', 'SALES', 'SUPPORT'].includes(r))

  const { data: response, isLoading } = useQuery({
    queryKey: ['customers', search, statusFilter],
    queryFn: () => customerService.listCustomers({ search, status: statusFilter })
  })
  const customers: Customer[] = response?.data?.content || []

  const deleteMutation = useMutation({
    mutationFn: (id: number) => customerService.deleteCustomer(id),
    onSuccess: () => {
      addToast('Customer deleted successfully', 'success')
      queryClient.invalidateQueries({ queryKey: ['customers'] })
      setConfirmDeleteId(null)
    },
    onError: (err: any) => addToast(err?.response?.data?.message || 'Delete failed', 'error')
  })

  const handleExport = async () => {
    try {
      addToast('Generating export...', 'info')
      const blob = new Blob([await reportService.exportExcel('customers')], { type: 'text/csv' })
      const url  = URL.createObjectURL(blob)
      const a    = document.createElement('a')
      a.href     = url
      a.download = `customers_${new Date().toISOString().split('T')[0]}.csv`
      a.click()
      URL.revokeObjectURL(url)
      addToast('Export completed', 'success')
    } catch { addToast('Export failed', 'error') }
  }

  return (
    <div className="crm-page animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center shadow-lg shadow-blue-200">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Customers</h1>
            <p className="text-sm text-slate-500">Manage all enterprise customer accounts</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="md" icon={<Download className="w-4 h-4" />} onClick={handleExport}>
            Export
          </Button>
          {canCreate && (
            <Link to="/customers/create">
              <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>
                Add Customer
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Table Card */}
      <div className="crm-card p-0 overflow-hidden">
        {/* Search & Filter Bar */}
        <div className="flex items-center gap-3 flex-wrap p-5 border-b border-slate-100">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search customers..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="form-input pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="form-input w-auto min-w-[140px]"
            >
              <option value="">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="NEW">New</option>
              <option value="INACTIVE">Inactive</option>
              <option value="BLOCKED">Blocked</option>
            </select>
          </div>
          <div className="ml-auto text-xs text-slate-400 font-medium">
            {!isLoading && `${customers.length} record${customers.length !== 1 ? 's' : ''}`}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Contact</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={6} />)
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <EmptyState
                      icon={<UserCheck className="w-6 h-6" />}
                      title="No customers found"
                      description={search ? `No results for "${search}"` : 'Start by adding your first customer.'}
                      action={canCreate ? <Link to="/customers/create"><Button variant="primary" size="sm" icon={<Plus className="w-3.5 h-3.5" />}>Add Customer</Button></Link> : undefined}
                    />
                  </td>
                </tr>
              ) : customers.map(c => (
                <tr key={c.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <Avatar name={c.company || c.name} size="sm" />
                      <div>
                        <p className="crm-table-company">{c.company || '—'}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <p className="crm-table-contact-name">{c.name}</p>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="crm-table-email truncate max-w-[180px]">{c.email}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="crm-table-phone">{c.phone}</span>
                    </div>
                  </td>
                  <td>
                    <Badge variant={statusBadgeVariant(c.status)} dot>{c.status}</Badge>
                  </td>
                  <td>
                    <div className="flex items-center justify-end gap-1.5">
                      <Link to={`/customers/${c.id}`}>
                        <button className="crm-table-action-btn-secondary">
                          <Eye className="w-3.5 h-3.5" />
                          View
                        </button>
                      </Link>
                      <button
                        className="crm-table-action-btn-danger"
                        onClick={() => setConfirmDeleteId(c.id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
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

      {/* Delete Modal */}
      <Modal
        open={confirmDeleteId !== null}
        onClose={() => setConfirmDeleteId(null)}
        maxWidth="sm"
        footer={
          <>
            <button className="btn btn-secondary flex-1" onClick={() => setConfirmDeleteId(null)}>Cancel</button>
            <button
              className="btn btn-danger flex-1"
              onClick={() => confirmDeleteId !== null && deleteMutation.mutate(confirmDeleteId)}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? 'Deleting...' : 'Confirm Delete'}
            </button>
          </>
        }
      >
        <div className="flex items-start gap-4 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Delete Customer?</h3>
            <p className="text-sm text-slate-500 mt-1">This action cannot be undone. The customer and all associated data will be permanently removed.</p>
          </div>
        </div>
      </Modal>
    </div>
  )
}
