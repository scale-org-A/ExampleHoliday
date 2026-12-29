import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { customerService } from '../services/services'
import { ArrowLeft, UserPlus, User, Mail, Phone, MapPin, Tag, Globe } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'

const customerSchema = z.object({
  name: z.string().min(2, 'Contact name is required'),
  company: z.string().optional(),
  address: z.string().optional(),
  email: z.string().email('Invalid email format'),
  phone: z.string().min(8, 'Phone number is too short'),
  status: z.string().min(1, 'Status is required'),
  source: z.string().optional()
})

type CustomerForm = z.infer<typeof customerSchema>

export default function CreateCustomer() {
  const navigate = useNavigate()
  const { addToast } = useToastStore()

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CustomerForm>({
    resolver: zodResolver(customerSchema),
    defaultValues: { status: 'ACTIVE', source: 'WEBSITE' }
  })

  const onSubmit = async (data: CustomerForm) => {
    try {
      await customerService.createCustomer(data)
      addToast('Customer record created successfully!', 'success')
      navigate('/customers')
    } catch (err: any) {
      const errMsg = err?.response?.data?.message || err.message || 'Failed to create customer record'
      addToast(errMsg, 'error')
    }
  }

  return (
    <div className="crm-page animate-fade-in max-w-3xl">
      {/* Back Link */}
      <Link to="/customers" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Customers
      </Link>

      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center shadow-lg shadow-blue-200">
          <UserPlus className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Add New Customer</h1>
          <p className="text-sm text-slate-500">Fill in the details to create a new customer record</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Info Card */}
        <div className="crm-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Basic Information</h3>
              <p className="text-xs text-slate-400">Contact and company details</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="form-label">Contact Person Name *</label>
              <input {...register('name')} type="text" className="form-input" placeholder="e.g. Nguyen Van A" />
              {errors.name && <p className="form-error">{errors.name.message}</p>}
            </div>
            <div>
              <label className="form-label">Company Name</label>
              <input {...register('company')} type="text" className="form-input" placeholder="e.g. ABC Technology Ltd" />
              {errors.company && <p className="form-error">{errors.company.message}</p>}
            </div>
            <div>
              <label className="form-label">Email Address *</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('email')} type="email" className="form-input pl-10" placeholder="email@example.com" />
              </div>
              {errors.email && <p className="form-error">{errors.email.message}</p>}
            </div>
            <div>
              <label className="form-label">Phone Number *</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('phone')} type="text" className="form-input pl-10" placeholder="e.g. 0912345678" />
              </div>
              {errors.phone && <p className="form-error">{errors.phone.message}</p>}
            </div>
          </div>
        </div>

        {/* Classification Card */}
        <div className="crm-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center">
              <Tag className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Classification</h3>
              <p className="text-xs text-slate-400">Status and source information</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="form-label">Status *</label>
              <select {...register('status')} className="form-input">
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
                <option value="NEW">New</option>
                <option value="BLOCKED">Blocked</option>
              </select>
              {errors.status && <p className="form-error">{errors.status.message}</p>}
            </div>
            <div>
              <label className="form-label">Lead Source</label>
              <div className="relative">
                <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select {...register('source')} className="form-input pl-10">
                  <option value="WEBSITE">Website</option>
                  <option value="REFERRAL">Referral</option>
                  <option value="COLD_CALL">Cold Call</option>
                  <option value="GOOGLE_SEARCH">Google Search</option>
                  <option value="FACEBOOK_ADS">Facebook Ads</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Address Card */}
        <div className="crm-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Location</h3>
              <p className="text-xs text-slate-400">Headquarters address</p>
            </div>
          </div>
          <div>
            <label className="form-label">Address</label>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-4 w-4 h-4 text-slate-400" />
              <input {...register('address')} type="text" className="form-input pl-10" placeholder="e.g. 123 Nguyen Hue, District 1, HCMC" />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <Link to="/customers">
            <button type="button" className="btn btn-secondary">Cancel</button>
          </Link>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Creating...' : 'Create Customer'}
          </button>
        </div>
      </form>
    </div>
  )
}
