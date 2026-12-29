import React from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { customerService } from '../services/services'
import { ArrowLeft, Edit3, User, Mail, Phone, MapPin, Tag, Globe } from 'lucide-react'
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

export default function EditCustomer() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToast } = useToastStore()

  const { data: response, isLoading } = useQuery({
    queryKey: ['customer', id],
    queryFn: () => customerService.getCustomer(Number(id)),
    enabled: !!id
  })

  const customer = response?.data

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<CustomerForm>({
    resolver: zodResolver(customerSchema)
  })

  React.useEffect(() => {
    if (customer) {
      reset({
        name: customer.name,
        company: customer.company,
        address: customer.address || '',
        email: customer.email,
        phone: customer.phone,
        status: customer.status,
        source: customer.source || ''
      })
    }
  }, [customer, reset])

  const onSubmit = async (data: CustomerForm) => {
    try {
      await customerService.updateCustomer(Number(id), data)
      addToast('Customer profile updated successfully!', 'success')
      navigate(`/customers/${id}`)
    } catch (err: any) {
      const errMsg = err?.response?.data?.message || err.message || 'Failed to update customer details'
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
      <Link to={`/customers/${id}`} className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Customer Profile
      </Link>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center shadow-lg shadow-blue-200">
          <Edit3 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Edit Customer</h1>
          <p className="text-sm text-slate-500">Update customer profile information</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
              <input {...register('name')} type="text" className="form-input" />
              {errors.name && <p className="form-error">{errors.name.message}</p>}
            </div>
            <div>
              <label className="form-label">Company Name</label>
              <input {...register('company')} type="text" className="form-input" />
            </div>
            <div>
              <label className="form-label">Email Address *</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('email')} type="email" className="form-input pl-10" />
              </div>
              {errors.email && <p className="form-error">{errors.email.message}</p>}
            </div>
            <div>
              <label className="form-label">Phone Number *</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('phone')} type="text" className="form-input pl-10" />
              </div>
              {errors.phone && <p className="form-error">{errors.phone.message}</p>}
            </div>
          </div>
        </div>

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
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input {...register('address')} type="text" className="form-input pl-10" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <Link to={`/customers/${id}`}>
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
