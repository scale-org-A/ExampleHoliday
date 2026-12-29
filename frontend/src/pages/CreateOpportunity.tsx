import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useQuery } from '@tanstack/react-query'
import { opportunityService, customerService } from '../services/services'
import { useToastStore } from '../stores/toastStore'
import { ArrowLeft, Briefcase, Target, DollarSign, TrendingUp, Users } from 'lucide-react'

const oppSchema = z.object({
  name: z.string().min(2, 'Opportunity name is required'),
  customerId: z.coerce.number().min(1, 'Customer is required'),
  amount: z.coerce.number().min(0, 'Amount must be positive'),
  probability: z.coerce.number().min(0, 'Probability must be at least 0%').max(100, 'Probability cannot exceed 100%'),
  stage: z.string().min(1, 'Stage is required')
})

type OppForm = z.infer<typeof oppSchema>

export default function CreateOpportunity() {
  const navigate = useNavigate()

  const { data: customerResponse, isLoading: isLoadingCustomers } = useQuery({
    queryKey: ['customers-list'],
    queryFn: () => customerService.listCustomers({ size: 100 })
  })
  const customers = customerResponse?.data?.content || []

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OppForm>({
    resolver: zodResolver(oppSchema),
    defaultValues: { stage: 'PROSPECTING', probability: 20, amount: 0 }
  })

  const onSubmit = async (data: OppForm) => {
    try {
      await opportunityService.createOpportunity(data)
      useToastStore.getState().addToast('Opportunity registered successfully!', 'success')
      navigate('/opportunities')
    } catch (err: any) {
      useToastStore.getState().addToast(err?.message || 'Failed to register opportunity', 'error')
    }
  }

  return (
    <div className="crm-page animate-fade-in max-w-3xl">
      <Link to="/opportunities" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Opportunities
      </Link>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-200">
          <Briefcase className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Add Opportunity</h1>
          <p className="text-sm text-slate-500">Create a new sales opportunity</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Opportunity Details */}
        <div className="crm-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center">
              <Target className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Opportunity Details</h3>
              <p className="text-xs text-slate-400">Name, customer, and pipeline stage</p>
            </div>
          </div>
          <div className="space-y-5">
            <div>
              <label className="form-label">Opportunity Name *</label>
              <input
                {...register('name')}
                type="text"
                className="form-input"
                placeholder="e.g. Enterprise Cloud Software Deal"
              />
              {errors.name && <p className="form-error">{errors.name.message}</p>}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="form-label">Associated Customer *</label>
                <div className="relative">
                  <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <select {...register('customerId')} className="form-input pl-10" disabled={isLoadingCustomers}>
                    <option value="">-- Select Customer --</option>
                    {customers.map((c: any) => (
                      <option key={c.id} value={c.id}>{c.company || c.name}</option>
                    ))}
                  </select>
                </div>
                {errors.customerId && <p className="form-error">{errors.customerId.message}</p>}
              </div>
              <div>
                <label className="form-label">Pipeline Stage *</label>
                <select {...register('stage')} className="form-input">
                  <option value="PROSPECTING">Prospecting</option>
                  <option value="QUALIFICATION">Qualification</option>
                  <option value="PROPOSAL">Proposal</option>
                  <option value="NEGOTIATION">Negotiation</option>
                  <option value="CLOSED_WON">Closed Won</option>
                  <option value="CLOSED_LOST">Closed Lost</option>
                </select>
                {errors.stage && <p className="form-error">{errors.stage.message}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Financial Details */}
        <div className="crm-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Financial Details</h3>
              <p className="text-xs text-slate-400">Deal value and win probability</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="form-label">Estimated Value ($) *</label>
              <div className="relative">
                <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('amount')} type="number" step="any" className="form-input pl-10" placeholder="e.g. 50000" />
              </div>
              {errors.amount && <p className="form-error">{errors.amount.message}</p>}
            </div>
            <div>
              <label className="form-label">Win Probability (%)</label>
              <div className="relative">
                <TrendingUp className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('probability')} type="number" className="form-input pl-10" placeholder="e.g. 40" />
              </div>
              {errors.probability && <p className="form-error">{errors.probability.message}</p>}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <Link to="/opportunities">
            <button type="button" className="btn btn-secondary">Cancel</button>
          </Link>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Creating...' : 'Create Opportunity'}
          </button>
        </div>
      </form>
    </div>
  )
}
