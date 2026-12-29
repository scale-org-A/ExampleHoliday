import React from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { leadService } from '../services/services'
import { ArrowLeft, Edit3, User, Mail, Phone, Building2, Tag, Globe } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'

const leadSchema = z.object({
  title: z.string().min(2, 'Lead Title/Topic is required'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  company: z.string().optional(),
  email: z.string().email('Invalid email format').or(z.literal('')),
  phone: z.string().min(8, 'Phone number is too short').or(z.literal('')),
  status: z.string().min(1, 'Status is required'),
  source: z.string().optional()
})

type LeadForm = z.infer<typeof leadSchema>

export default function EditLead() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToast } = useToastStore()

  const { data: response, isLoading } = useQuery({
    queryKey: ['lead', id],
    queryFn: () => leadService.getLead(Number(id)),
    enabled: !!id
  })

  const lead = response?.data

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<LeadForm>({
    resolver: zodResolver(leadSchema)
  })

  React.useEffect(() => {
    if (lead) {
      reset({
        title: lead.title,
        firstName: lead.firstName,
        lastName: lead.lastName,
        company: lead.company || '',
        email: lead.email || '',
        phone: lead.phone || '',
        status: lead.status,
        source: lead.source || ''
      })
    }
  }, [lead, reset])

  const onSubmit = async (data: LeadForm) => {
    try {
      const payload = {
        ...data,
        email: data.email || undefined,
        phone: data.phone || undefined
      }
      await leadService.updateLead(Number(id), payload)
      addToast('Lead profile updated successfully!', 'success')
      navigate(`/leads/${id}`)
    } catch (err: any) {
      const errMsg = err?.response?.data?.message || err.message || 'Failed to update lead details'
      addToast(errMsg, 'error')
    }
  }

  if (isLoading) {
    return (
      <div className="crm-page max-w-3xl">
        <div className="crm-card p-8 animate-pulse">
          <div className="h-6 bg-slate-100 rounded w-1/3 mb-4" />
          <div className="space-y-3">
            {[1,2,3,4].map(i => <div key={i} className="h-10 bg-slate-100 rounded" />)}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="crm-page animate-fade-in max-w-3xl">
      <Link to={`/leads/${id}`} className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Lead Detail
      </Link>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-purple-400 flex items-center justify-center shadow-lg shadow-purple-200">
          <Edit3 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Edit Lead</h1>
          <p className="text-sm text-slate-500">Update lead profile information</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="crm-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center">
              <Tag className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Lead Information</h3>
              <p className="text-xs text-slate-400">Topic and classification</p>
            </div>
          </div>
          <div className="space-y-5">
            <div>
              <label className="form-label">Lead Title / Topic *</label>
              <input {...register('title')} type="text" className="form-input" />
              {errors.title && <p className="form-error">{errors.title.message}</p>}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="form-label">Status *</label>
                <select {...register('status')} className="form-input">
                  <option value="NEW">New</option>
                  <option value="CONTACTED">Contacted</option>
                  <option value="QUALIFIED">Qualified</option>
                  <option value="UNQUALIFIED">Unqualified</option>
                </select>
              </div>
              <div>
                <label className="form-label">Lead Source</label>
                <div className="relative">
                  <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <select {...register('source')} className="form-input pl-10">
                    <option value="GOOGLE_SEARCH">Google Search</option>
                    <option value="FACEBOOK_ADS">Facebook Ads</option>
                    <option value="COLD_CALL">Cold Call</option>
                    <option value="REFERRAL">Referral</option>
                    <option value="WEBSITE">Website</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="crm-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Contact Details</h3>
              <p className="text-xs text-slate-400">Person and company information</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="form-label">First Name *</label>
              <input {...register('firstName')} type="text" className="form-input" />
              {errors.firstName && <p className="form-error">{errors.firstName.message}</p>}
            </div>
            <div>
              <label className="form-label">Last Name *</label>
              <input {...register('lastName')} type="text" className="form-input" />
              {errors.lastName && <p className="form-error">{errors.lastName.message}</p>}
            </div>
            <div>
              <label className="form-label">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('email')} type="text" className="form-input pl-10" />
              </div>
              {errors.email && <p className="form-error">{errors.email.message}</p>}
            </div>
            <div>
              <label className="form-label">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('phone')} type="text" className="form-input pl-10" />
              </div>
              {errors.phone && <p className="form-error">{errors.phone.message}</p>}
            </div>
            <div className="md:col-span-2">
              <label className="form-label">Company Name</label>
              <div className="relative">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('company')} type="text" className="form-input pl-10" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <Link to={`/leads/${id}`}>
            <button type="button" className="btn btn-secondary">Cancel</button>
          </Link>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  )
}
