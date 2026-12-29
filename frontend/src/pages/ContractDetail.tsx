import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { contractService, paymentService } from '../services/services'
import { Contract, Payment } from '../types'
import { ArrowLeft, Calendar, User, FileSignature, DollarSign, Plus, Trash2 } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { Card } from '../components/ui/Card'
import { Badge, statusBadgeVariant } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'

export default function ContractDetail() {
  const { id } = useParams<{ id: string }>()
  const queryClient = useQueryClient()
  const { addToast } = useToastStore()
  const [showAddPaymentModal, setShowAddPaymentModal] = React.useState(false)

  // Form states for new payment
  const [payNumber, setPayNumber] = React.useState('')
  const [payAmount, setPayAmount] = React.useState(0)
  const [payDate, setPayDate] = React.useState('')
  const [payMethod, setPayMethod] = React.useState('BANK_TRANSFER')
  const [payStatus, setPayStatus] = React.useState('PENDING')
  const [payNotes, setPayNotes] = React.useState('')

  const { data: contractResp, isLoading: isContractLoading } = useQuery({
    queryKey: ['contract', id],
    queryFn: () => contractService.getContract(Number(id)),
    enabled: !!id
  })

  const { data: paymentsResp, isLoading: isPaymentsLoading } = useQuery({
    queryKey: ['payments', id],
    queryFn: () => paymentService.listPaymentsByContract(Number(id)),
    enabled: !!id
  })

  const { data: completedSumResp } = useQuery({
    queryKey: ['payments-sum', id],
    queryFn: () => paymentService.getCompletedSum(Number(id)),
    enabled: !!id
  })

  const addPaymentMutation = useMutation({
    mutationFn: (data: any) => paymentService.createPayment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payments', id] })
      queryClient.invalidateQueries({ queryKey: ['payments-sum', id] })
      addToast('Payment logged successfully', 'success')
      setShowAddPaymentModal(false)
      // Reset form
      setPayNumber('')
      setPayAmount(0)
      setPayDate('')
      setPayNotes('')
    },
    onError: (err: any) => {
      addToast(err?.response?.data?.message || err?.message || 'Failed to log payment', 'error')
    }
  })

  const deletePaymentMutation = useMutation({
    mutationFn: (payId: number) => paymentService.deletePayment(payId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payments', id] })
      queryClient.invalidateQueries({ queryKey: ['payments-sum', id] })
      addToast('Payment deleted successfully', 'success')
    },
    onError: (err: any) => {
      addToast(err || 'Failed to delete payment', 'error')
    }
  })

  const c: Contract = contractResp?.data
  const payments: Payment[] = paymentsResp?.data || []
  const completedSum: number = completedSumResp?.data || 0

  if (isContractLoading) {
    return (
      <div className="crm-page animate-fade-in max-w-4xl">
        <div className="crm-card p-8 animate-pulse space-y-4">
          <div className="h-6 bg-slate-100 rounded w-1/3" />
          <div className="h-10 bg-slate-100 rounded" />
        </div>
      </div>
    )
  }

  if (!c) {
    return (
      <div className="crm-page max-w-4xl text-center">
        <div className="crm-card p-12">
          <p className="text-sm font-semibold text-rose-500">Contract not found</p>
          <Link to="/contracts" className="mt-4 inline-block btn btn-secondary">
            Back to List
          </Link>
        </div>
      </div>
    )
  }

  const handleAddPaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!payNumber || payAmount <= 0 || !payDate) {
      addToast('Please fill out all required payment parameters', 'error')
      return
    }
    addPaymentMutation.mutate({
      contractId: c.id,
      paymentNumber: payNumber,
      amount: payAmount,
      paymentDate: payDate,
      paymentMethod: payMethod,
      status: payStatus,
      notes: payNotes
    })
  }

  const paymentPercentage = c.value ? Math.min(100, (completedSum / c.value) * 100) : 0

  return (
    <div className="crm-page animate-fade-in max-w-4xl">
      <Link to="/contracts" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors mb-2">
        <ArrowLeft className="w-4 h-4" /> Back to Contracts
      </Link>

      <Card className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <FileSignature className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">{c.title}</h3>
              <p className="text-xs text-slate-400">Contract Number: {c.contractNumber}</p>
            </div>
          </div>
          <Badge variant={statusBadgeVariant(c.status)} dot>{c.status}</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-sm border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-semibold block">Customer</span>
            <span className="text-slate-800 font-semibold">{c.customerName || 'N/A'}</span>
          </div>
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-semibold block">Contract Value</span>
            <span className="text-blue-600 font-bold text-base">${c.value?.toLocaleString()}</span>
          </div>
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-semibold block">Duration</span>
            <div className="flex items-center gap-2 text-slate-700">
              <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
              {c.startDate} to {c.endDate}
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-semibold block">Representative Owner</span>
            <div className="flex items-center gap-2 text-slate-700">
              <User className="w-4 h-4 text-slate-400 shrink-0" />
              {c.ownerName || 'N/A'}
            </div>
          </div>
        </div>

        {/* Payment audit visual indicator */}
        <div className="space-y-3 bg-blue-50/50 p-5 rounded-2xl border border-blue-100/50">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-blue-700">Payment Fulfillment Audit</span>
            <span className="text-blue-900 font-bold">
              ${completedSum.toLocaleString()} / ${c.value?.toLocaleString()} ({paymentPercentage.toFixed(1)}%)
            </span>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-blue-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${paymentPercentage}%` }}
            />
          </div>
        </div>

        {/* Payments list section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h4 className="text-sm font-bold text-slate-900">Payment Installments</h4>
            <Button
              onClick={() => setShowAddPaymentModal(true)}
              variant="secondary"
              size="sm"
              icon={<Plus className="w-3.5 h-3.5" />}
            >
              Log Payment
            </Button>
          </div>

          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            {isPaymentsLoading ? (
              <div className="p-6 text-center text-xs text-slate-500">Loading payments...</div>
            ) : payments.length === 0 ? (
              <div className="p-12 text-center text-sm text-slate-400">No payment installments logged yet</div>
            ) : (
              <table className="crm-table">
                <thead>
                  <tr>
                    <th>Payment No.</th>
                    <th>Amount</th>
                    <th>Payment Date</th>
                    <th>Method</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map(p => (
                    <tr key={p.id}>
                      <td><p className="font-semibold text-slate-800 text-sm">{p.paymentNumber}</p></td>
                      <td><p className="font-bold text-slate-900">${p.amount.toLocaleString()}</p></td>
                      <td><span className="text-xs text-slate-500">{p.paymentDate}</span></td>
                      <td><span className="text-xs text-slate-600">{p.paymentMethod}</span></td>
                      <td>
                        <Badge variant={p.status === 'COMPLETED' ? 'success' : p.status === 'PENDING' ? 'warning' : 'danger'} dot>
                          {p.status}
                        </Badge>
                      </td>
                      <td className="text-right">
                        <button
                          onClick={() => { if (confirm('Are you sure you want to delete this payment record?')) deletePaymentMutation.mutate(p.id) }}
                          className="btn btn-sm text-red-500 hover:bg-red-50 border border-transparent"
                          title="Remove Payment"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {c.notes && (
          <div className="bg-slate-50 p-4 border border-slate-200 rounded-2xl">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Contract Conditions & Notes</span>
            <p className="text-xs text-slate-650 whitespace-pre-wrap">{c.notes}</p>
          </div>
        )}
      </Card>

      {/* Log Payment Modal Dialog */}
      <Modal
        open={showAddPaymentModal}
        onClose={() => setShowAddPaymentModal(false)}
        title="Log Payment Installment"
        subtitle="Record a payment received under this contract agreement"
        maxWidth="md"
      >
        <form onSubmit={handleAddPaymentSubmit} className="space-y-4">
          <div>
            <label className="form-label">Payment Number *</label>
            <input
              type="text"
              placeholder="e.g. PAY-001"
              value={payNumber}
              onChange={e => setPayNumber(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Amount ($) *</label>
              <input
                type="number"
                step="0.01"
                value={payAmount}
                onChange={e => setPayAmount(Number(e.target.value))}
                className="form-input text-right"
                required
              />
            </div>
            <div>
              <label className="form-label">Payment Date *</label>
              <input
                type="date"
                value={payDate}
                onChange={e => setPayDate(e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Method</label>
              <select
                value={payMethod}
                onChange={e => setPayMethod(e.target.value)}
                className="form-input"
              >
                <option value="BANK_TRANSFER">BANK TRANSFER</option>
                <option value="CASH">CASH</option>
                <option value="CREDIT_CARD">CREDIT CARD</option>
                <option value="OTHER">OTHER</option>
              </select>
            </div>
            <div>
              <label className="form-label">Status</label>
              <select
                value={payStatus}
                onChange={e => setPayStatus(e.target.value)}
                className="form-input"
              >
                <option value="PENDING">PENDING</option>
                <option value="COMPLETED">COMPLETED</option>
                <option value="FAILED">FAILED</option>
              </select>
            </div>
          </div>

          <div>
            <label className="form-label">Notes</label>
            <textarea
              value={payNotes}
              onChange={e => setPayNotes(e.target.value)}
              rows={2}
              className="form-input h-auto py-2"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowAddPaymentModal(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={addPaymentMutation.isPending}
            >
              {addPaymentMutation.isPending ? 'Logging...' : 'Submit Payment'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
