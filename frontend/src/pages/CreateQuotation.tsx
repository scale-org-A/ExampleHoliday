import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useQuery } from '@tanstack/react-query'
import { quotationService, customerService, opportunityService } from '../services/services'
import { ArrowLeft, Plus, Trash2, FilePlus, Landmark, Briefcase, Calendar, Percent } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

const quotationSchema = z.object({
  quotationNumber: z.string().min(3, 'Quotation number must be at least 3 characters'),
  title: z.string().min(2, 'Title is required'),
  status: z.string().default('DRAFT'),
  discountAmount: z.number().min(0).default(0),
  taxAmount: z.number().min(0).default(0),
  validUntil: z.string().optional(),
  notes: z.string().optional(),
  customerId: z.coerce.number().min(1, 'Customer is required'),
  opportunityId: z.coerce.number().optional(),
  items: z.array(z.object({
    productName: z.string().min(1, 'Product name is required'),
    quantity: z.coerce.number().min(1, 'Quantity must be at least 1'),
    unitPrice: z.coerce.number().min(0, 'Price must be >= 0'),
    discount: z.coerce.number().min(0).default(0)
  })).min(1, 'At least one item is required')
})

type QuotationForm = z.infer<typeof quotationSchema>

export default function CreateQuotation() {
  const navigate = useNavigate()
  const { addToast } = useToastStore()

  const { register, control, handleSubmit, watch, setValue, formState: { errors } } = useForm<QuotationForm>({
    resolver: zodResolver(quotationSchema),
    defaultValues: {
      status: 'DRAFT',
      discountAmount: 0,
      taxAmount: 0,
      items: [{ productName: '', quantity: 1, unitPrice: 0, discount: 0 }]
    }
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items'
  })

  const { data: customerData } = useQuery({
    queryKey: ['customers-list'],
    queryFn: () => customerService.listCustomers()
  })

  const { data: oppData } = useQuery({
    queryKey: ['opportunities-list'],
    queryFn: () => opportunityService.listOpportunities()
  })

  const customers = customerData?.data?.content || []
  const opportunities = oppData?.data?.content || []

  // Dynamic sum calculations
  const watchedItems = watch('items')
  const watchedDiscount = watch('discountAmount') || 0
  const watchedTax = watch('taxAmount') || 0

  const subTotal = React.useMemo(() => {
    return watchedItems.reduce((acc, curr) => {
      const q = curr.quantity || 0
      const p = curr.unitPrice || 0
      const d = curr.discount || 0
      return acc + (q * p - d)
    }, 0)
  }, [watchedItems])

  const finalTotal = React.useMemo(() => {
    return Math.max(0, subTotal - watchedDiscount + watchedTax)
  }, [subTotal, watchedDiscount, watchedTax])

  const onSubmit = async (data: QuotationForm) => {
    try {
      const submissionData = {
        ...data,
        totalAmount: subTotal,
        finalAmount: finalTotal
      }
      await quotationService.createQuotation(submissionData)
      addToast('Quotation created successfully', 'success')
      navigate('/quotations')
    } catch (err: any) {
      addToast(err?.message || 'Failed to create quotation', 'error')
    }
  }

  return (
    <div className="crm-page animate-fade-in max-w-4xl">
      <Link to="/quotations" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Quotations
      </Link>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-200">
          <FilePlus className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Create Quotation</h1>
          <p className="text-sm text-slate-500">Generate a professional price quotation with line items</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <FilePlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Quotation Basics</h3>
              <p className="text-xs text-slate-400">Title, number and mapping details</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="form-label">Quotation Number *</label>
              <input
                {...register('quotationNumber')}
                type="text"
                placeholder="e.g. QT-2026-0001"
                className="form-input"
              />
              {errors.quotationNumber && <p className="form-error">{errors.quotationNumber.message}</p>}
            </div>

            <div>
              <label className="form-label">Quotation Title *</label>
              <input
                {...register('title')}
                type="text"
                placeholder="Product Package Proposal"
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
              <label className="form-label">Related Opportunity</label>
              <div className="relative">
                <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select {...register('opportunityId')} className="form-input pl-10">
                  <option value="">Select opportunity</option>
                  {opportunities.map((o: any) => (
                    <option key={o.id} value={o.id}>{o.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="form-label">Status</label>
              <select {...register('status')} className="form-input">
                <option value="DRAFT">DRAFT</option>
                <option value="SENT">SENT</option>
                <option value="ACCEPTED">ACCEPTED</option>
                <option value="DECLINED">DECLINED</option>
                <option value="EXPIRED">EXPIRED</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Line Items Card */}
        <Card className="p-8">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Line Items</h3>
              <p className="text-xs text-slate-400 mt-0.5">Define products and quantities</p>
            </div>
            <Button
              type="button"
              onClick={() => append({ productName: '', quantity: 1, unitPrice: 0, discount: 0 })}
              variant="secondary"
              size="sm"
              icon={<Plus className="w-3.5 h-3.5" />}
            >
              Add Item
            </Button>
          </div>

          <div className="space-y-4">
            {fields.map((field, index) => (
              <div key={field.id} className="grid grid-cols-12 gap-3 items-end bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                <div className="col-span-12 md:col-span-5">
                  <label className="form-label text-[11px]">Product/Service Name</label>
                  <input
                    {...register(`items.${index}.productName` as const)}
                    type="text"
                    className="form-input h-10 px-3"
                    placeholder="e.g. Enterprise Cloud SaaS"
                  />
                </div>
                <div className="col-span-4 md:col-span-2">
                  <label className="form-label text-[11px]">Quantity</label>
                  <input
                    {...register(`items.${index}.quantity` as const)}
                    type="number"
                    min="1"
                    className="form-input h-10 px-3 text-right"
                  />
                </div>
                <div className="col-span-4 md:col-span-2">
                  <label className="form-label text-[11px]">Unit Price ($)</label>
                  <input
                    {...register(`items.${index}.unitPrice` as const)}
                    type="number"
                    step="0.01"
                    className="form-input h-10 px-3 text-right"
                  />
                </div>
                <div className="col-span-3 md:col-span-2">
                  <label className="form-label text-[11px]">Discount ($)</label>
                  <input
                    {...register(`items.${index}.discount` as const)}
                    type="number"
                    step="0.01"
                    className="form-input h-10 px-3 text-right text-red-500"
                  />
                </div>
                <div className="col-span-1 text-center pb-1">
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    disabled={fields.length === 1}
                    className="text-red-500 hover:text-red-600 disabled:opacity-30 p-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {errors.items && <p className="form-error">{errors.items.message}</p>}
          </div>
        </Card>

        {/* Pricing Summary & Additional Config */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-8 space-y-4">
            <div>
              <label className="form-label">Valid Until</label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('validUntil')} type="date" className="form-input pl-10" />
              </div>
            </div>
            <div>
              <label className="form-label">Notes & Terms</label>
              <textarea
                {...register('notes')}
                rows={3}
                className="form-input h-auto py-2"
                placeholder="Include custom terms or details..."
              />
            </div>
          </Card>

          <Card className="p-8 bg-slate-50 border border-slate-100 flex flex-col justify-between space-y-4">
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Subtotal:</span>
                <span className="font-semibold text-slate-800">${subTotal.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-4 justify-between">
                <span>Discount Amount ($):</span>
                <input
                  {...register('discountAmount', { valueAsNumber: true })}
                  type="number"
                  step="0.01"
                  className="form-input h-10 w-28 text-right px-3 text-red-500 font-bold"
                />
              </div>
              <div className="flex items-center gap-4 justify-between">
                <span>Tax Amount ($):</span>
                <input
                  {...register('taxAmount', { valueAsNumber: true })}
                  type="number"
                  step="0.01"
                  className="form-input h-10 w-28 text-right px-3 text-slate-800 font-semibold"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-base font-bold border-t border-slate-200 pt-4">
              <span className="text-slate-700">Final Total:</span>
              <span className="text-blue-600 text-xl">${finalTotal.toLocaleString()}</span>
            </div>
          </Card>
        </div>

        <div className="flex justify-end gap-3">
          <Link to="/quotations">
            <button type="button" className="btn btn-secondary">Cancel</button>
          </Link>
          <button type="submit" className="btn btn-primary">
            Save Quotation
          </button>
        </div>
      </form>
    </div>
  )
}
