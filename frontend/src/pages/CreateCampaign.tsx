import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { campaignService } from '../services/services'
import { ArrowLeft, Megaphone, Target, DollarSign, Calendar } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

const campaignSchema = z.object({
  name: z.string().min(2, 'Campaign name is required'),
  type: z.string().min(1, 'Campaign type is required'),
  status: z.string().default('PLANNING'),
  budget: z.coerce.number().min(0).default(0),
  expectedRevenue: z.coerce.number().min(0).default(0),
  actualCost: z.coerce.number().min(0).default(0),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  description: z.string().optional()
})

type CampaignForm = z.infer<typeof campaignSchema>

export default function CreateCampaign() {
  const navigate = useNavigate()
  const { addToast } = useToastStore()

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CampaignForm>({
    resolver: zodResolver(campaignSchema),
    defaultValues: {
      status: 'PLANNING',
      budget: 0,
      expectedRevenue: 0,
      actualCost: 0
    }
  })

  const onSubmit = async (data: CampaignForm) => {
    try {
      await campaignService.createCampaign(data)
      addToast('Campaign created successfully', 'success')
      navigate('/campaigns')
    } catch (err: any) {
      addToast(err?.message || 'Failed to create campaign', 'error')
    }
  }

  return (
    <div className="crm-page animate-fade-in max-w-3xl">
      <Link to="/campaigns" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Campaigns
      </Link>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-400 flex items-center justify-center shadow-lg shadow-purple-200">
          <Megaphone className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Create Campaign</h1>
          <p className="text-sm text-slate-500">Launch a new marketing program with budget controls</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Campaign Basics */}
        <Card className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Campaign Details</h3>
              <p className="text-xs text-slate-400">Marketing program parameters</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="form-label">Campaign Name *</label>
              <input
                {...register('name')}
                type="text"
                placeholder="e.g. Q3 Product Launch"
                className="form-input"
              />
              {errors.name && <p className="form-error">{errors.name.message}</p>}
            </div>

            <div>
              <label className="form-label">Campaign Type *</label>
              <select {...register('type')} className="form-input">
                <option value="">Select type</option>
                <option value="EMAIL">EMAIL</option>
                <option value="SOCIAL_MEDIA">SOCIAL MEDIA</option>
                <option value="WEBINAR">WEBINAR</option>
                <option value="EXPO">EXPO</option>
                <option value="OTHER">OTHER</option>
              </select>
              {errors.type && <p className="form-error">{errors.type.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
            <div>
              <label className="form-label">Status</label>
              <select {...register('status')} className="form-input">
                <option value="PLANNING">PLANNING</option>
                <option value="ACTIVE">ACTIVE</option>
                <option value="COMPLETED">COMPLETED</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Budget Scope */}
        <Card className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Financial Metrics</h3>
              <p className="text-xs text-slate-400">Campaign financials estimation</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="form-label">Budget ($)</label>
              <input
                {...register('budget', { valueAsNumber: true })}
                type="number"
                step="0.01"
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Expected Revenue ($)</label>
              <input
                {...register('expectedRevenue', { valueAsNumber: true })}
                type="number"
                step="0.01"
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Actual Cost ($)</label>
              <input
                {...register('actualCost', { valueAsNumber: true })}
                type="number"
                step="0.01"
                className="form-input"
              />
            </div>
          </div>
        </Card>

        {/* Duration Limits */}
        <Card className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Campaign Duration</h3>
              <p className="text-xs text-slate-400">Launch and wrap dates</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="form-label">Start Date *</label>
              <input
                {...register('startDate')}
                type="date"
                className="form-input"
              />
              {errors.startDate && <p className="form-error">{errors.startDate.message}</p>}
            </div>

            <div>
              <label className="form-label">End Date *</label>
              <input
                {...register('endDate')}
                type="date"
                className="form-input"
              />
              {errors.endDate && <p className="form-error">{errors.endDate.message}</p>}
            </div>
          </div>
        </Card>

        {/* Notes */}
        <Card className="p-8">
          <label className="form-label">Campaign Description</label>
          <textarea
            {...register('description')}
            rows={3}
            className="form-input h-auto py-2"
            placeholder="Define campaign target audience, KPIs or execution steps..."
          />
        </Card>

        <div className="flex justify-end gap-3">
          <Link to="/campaigns">
            <button type="button" className="btn btn-secondary">Cancel</button>
          </Link>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Creating...' : 'Create Campaign'}
          </button>
        </div>
      </form>
    </div>
  )
}
