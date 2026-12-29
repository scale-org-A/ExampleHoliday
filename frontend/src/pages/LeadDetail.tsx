import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { leadService } from '../services/services'
import { Lead } from '../types'
import { ArrowLeft, Mail, Phone, Calendar, Star, X, CheckCircle, Tag, User, Building2 } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { Modal } from '../components/ui/Modal'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Badge, statusBadgeVariant } from '../components/ui/Badge'

export default function LeadDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { addToast } = useToastStore()
  const [modalOpen, setModalOpen] = useState(false)
  const [customerStatus, setCustomerStatus] = useState('ACTIVE')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { data: response, isLoading } = useQuery({
    queryKey: ['lead', id],
    queryFn: () => leadService.getLead(Number(id))
  })

  const lead: Lead = response?.data

  const handleConvertClick = () => {
    if (lead.status !== 'QUALIFIED') {
      addToast('Chỉ có thể chuyển đổi Lead có trạng thái Đạt yêu cầu (QUALIFIED).', 'warning')
      return
    }
    setModalOpen(true)
  }

  const handleConvertSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const res = await leadService.convertLead(Number(id), { customerStatus })
      addToast('Converted Lead to Customer successfully!', 'success')
      queryClient.invalidateQueries({ queryKey: ['lead', id] })
      queryClient.invalidateQueries({ queryKey: ['leads'] })
      queryClient.invalidateQueries({ queryKey: ['customers'] })
      setModalOpen(false)
      if (res?.data?.id) {
        navigate(`/customers/${res.data.id}`)
      } else {
        navigate('/customers')
      }
    } catch (err: any) {
      const errMsg = err?.response?.data?.message || err.message || 'Failed to convert lead'
      addToast(errMsg, 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="crm-page animate-fade-in max-w-3xl">
        <div className="crm-card p-8 animate-pulse space-y-4">
          <div className="h-6 bg-slate-100 rounded w-1/3" />
          <div className="h-4 bg-slate-100 rounded w-1/4" />
          <div className="grid grid-cols-2 gap-4 pt-6">
            <div className="h-12 bg-slate-100 rounded" />
            <div className="h-12 bg-slate-100 rounded" />
          </div>
        </div>
      </div>
    )
  }

  if (!lead) {
    return (
      <div className="crm-page max-w-3xl text-center">
        <div className="crm-card p-12">
          <p className="text-sm font-semibold text-rose-500">Lead record not found</p>
          <Link to="/leads" className="mt-4 inline-block btn btn-secondary">
            Back to Lead List
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="crm-page animate-fade-in max-w-3xl">
      <Link to="/leads" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Lead List
      </Link>

      <div className="flex justify-between items-center flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Avatar name={`${lead.firstName} ${lead.lastName}`} size="lg" />
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{lead.firstName} {lead.lastName}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant={statusBadgeVariant(lead.status)} dot>{lead.status}</Badge>
              {lead.title && <span className="text-xs text-slate-400 font-medium">• {lead.title}</span>}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link to={`/leads/${lead.id}/edit`}>
            <Button variant="secondary">Edit Lead</Button>
          </Link>
          <Button
            onClick={handleConvertClick}
            variant="primary"
            className="shadow-lg shadow-blue-200"
            disabled={lead.status !== 'QUALIFIED'}
          >
            Convert to Customer
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <User className="w-4.5 h-4.5 text-blue-600" />
              Lead Details
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Primary lead contact parameters</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</span>
                <span className="text-sm font-semibold text-slate-800">{lead.email || 'N/A'}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone</span>
                <span className="text-sm font-semibold text-slate-800">{lead.phone || 'N/A'}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Building2 className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Company</span>
                <span className="text-sm font-semibold text-slate-800">{lead.company || 'Individual'}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lead Source</span>
                <span className="text-sm font-semibold text-slate-800">{lead.source || 'N/A'}</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="md:col-span-1 bg-gradient-to-br from-blue-50/50 to-indigo-50/30 border border-blue-100 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-2">Lead Conversion Help</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              When a lead is Qualified, you can convert them into a full Customer record. This allows you to generate opportunities, quotes, and sign contracts.
            </p>
          </div>
          {lead.status !== 'QUALIFIED' && (
            <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-100 text-xs text-amber-800">
              Update status to <span className="font-bold">QUALIFIED</span> to unlock conversion.
            </div>
          )}
        </Card>
      </div>

      {/* Convert Lead Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Convert Lead to Customer"
        subtitle="This action initiates customer entity records based on lead details."
        maxWidth="sm"
        footer={
          <>
            <button className="btn btn-secondary flex-1" onClick={() => setModalOpen(false)}>Cancel</button>
            <button
              className="btn btn-primary flex-1"
              onClick={handleConvertSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Converting...' : 'Confirm Convert'}
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3.5 mb-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
              <CheckCircle className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Are you sure?</p>
              <p className="text-xs text-slate-500 mt-0.5">This will create a new Customer entry in your sales pipeline.</p>
            </div>
          </div>
          <div>
            <label className="form-label">Initial Customer Status</label>
            <select
              value={customerStatus}
              onChange={(e) => setCustomerStatus(e.target.value)}
              className="form-input"
            >
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  )
}
