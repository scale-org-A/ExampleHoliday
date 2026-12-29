import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useQuery } from '@tanstack/react-query'
import { contractService, customerService, quotationService } from '../services/services'
import { ArrowLeft, FilePlus2, Landmark, FileText, Calendar, DollarSign } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

const contractSchema = z.object({
  contractNumber: z.string().min(3, 'Contract number is required'),
  title: z.string().min(2, 'Title is required'),
  status: z.string().default('DRAFT'),
  value: z.coerce.number().min(0, 'Value must be >= 0'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  signedDate: z.string().optional(),
  notes: z.string().optional(),
  customerId: z.coerce.number().min(1, 'Customer is required'),
  quotationId: z.coerce.number().optional()
})

type ContractForm = z.infer<typeof contractSchema>

export default function CreateContract() {
  const navigate = useNavigate()
  const { addToast } = useToastStore()

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContractForm>({
    resolver: zodResolver(contractSchema),
    defaultValues: {
      status: 'DRAFT',
      value: 0
    }
  })

  const { data: customerData } = useQuery({
    queryKey: ['customers-list'],
    queryFn: () => customerService.listCustomers()
  })

  const { data: quotData } = useQuery({
    queryKey: ['quotations-list'],
    queryFn: () => quotationService.listQuotations()
  })

  const customers = customerData?.data?.content || []
  const quotations = quotData?.data?.content || []

  const onSubmit = async (data: ContractForm) => {
    try {
      await contractService.createContract(data)
      addToast('Contract created successfully', 'success')
      navigate('/contracts')
    } catch (err: any) {
      addToast(err?.message || 'Failed to create contract', 'error')
    }
  }

  return (
    <div className="crm-page animate-fade-in max-w-3xl">
      <Link to="/contracts" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Contracts
      </Link>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-200">
          <FilePlus2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Create Contract</h1>
          <p className="text-sm text-slate-500">Establish a corporate service contract agreement</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Contract Basics */}
        <Card className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <FilePlus2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Contract Parameters</h3>
              <p className="text-xs text-slate-400">Basic identification details</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="form-label">Contract Number *</label>
              <input
                {...register('contractNumber')}
                type="text"
                placeholder="CON-2026-0001"
                className="form-input"
              />
              {errors.contractNumber && <p className="form-error">{errors.contractNumber.message}</p>}
            </div>

            <div>
              <label className="form-label">Contract Title *</label>
              <input
                {...register('title')}
                type="text"
                placeholder="Enterprise Subscription Service"
                className="form-input"
              />
              {errors.title && <p className="form-error">{errors.title.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
            <div>
              <label className="form-label">Customer *</label>
              <div className="relative">
                <Landmark className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select {...register('customerId')} className="form-input pl-10">
                  <option value="">Select customer</option>
                  {customers.map((c: any) => (
                    <option key={c.id} value={c.id}>{c.company || c.name}</option>
                  ))}
                </select>
              </div>
              {errors.customerId && <p className="form-error">{errors.customerId.message}</p>}
            </div>

            <div>
              <label className="form-label">Source Quotation</label>
              <div className="relative">
                <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select {...register('quotationId')} className="form-input pl-10">
                  <option value="">Select quotation</option>
                  {quotations.map((q: any) => (
                    <option key={q.id} value={q.id}>{q.quotationNumber} ({q.title})</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="form-label">Status</label>
              <select {...register('status')} className="form-input">
                <option value="DRAFT">DRAFT</option>
                <option value="SIGNED">SIGNED</option>
                <option value="ACTIVE">ACTIVE</option>
                <option value="TERMINATED">TERMINATED</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Pricing & Duration */}
        <Card className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Value & Duration</h3>
              <p className="text-xs text-slate-400">Financial scope and timeline bounds</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="form-label">Contract Value ($) *</label>
              <div className="relative">
                <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  {...register('value', { valueAsNumber: true })}
                  type="number"
                  step="0.01"
                  className="form-input pl-10"
                />
              </div>
              {errors.value && <p className="form-error">{errors.value.message}</p>}
            </div>

            <div>
              <label className="form-label">Signed Date</label>
              <input
                {...register('signedDate')}
                type="date"
                className="form-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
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

        {/* Extra Notes */}
        <Card className="p-8">
          <label className="form-label">Contract Conditions & Terms</label>
          <textarea
            {...register('notes')}
            rows={3}
            className="form-input h-auto py-2"
            placeholder="Specify legal limits, SLA metrics or custom renewal clauses..."
          />
        </Card>

        <div className="flex justify-end gap-3">
          <Link to="/contracts">
            <button type="button" className="btn btn-secondary">Cancel</button>
          </Link>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Creating...' : 'Create Contract'}
          </button>
        </div>
      </form>
    </div>
  )
}
