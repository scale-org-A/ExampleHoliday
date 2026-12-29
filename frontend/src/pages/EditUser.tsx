import React from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { userService } from '../services/services'
import { ArrowLeft, Edit3, ShieldAlert, Mail, User, Shield, Building, Tag } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

const editSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  departmentId: z.coerce.number().optional(),
  status: z.string(),
  roles: z.array(z.string()).min(1, 'At least one role is required')
})

type EditUserForm = z.infer<typeof editSchema>

export default function EditUser() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [error, setError] = React.useState<string | null>(null)

  const { data: response, isLoading } = useQuery({
    queryKey: ['user', id],
    queryFn: () => userService.getUser(Number(id)),
    enabled: !!id
  })

  const user = response?.data

  const { register, handleSubmit, setValue, reset, formState: { errors, isSubmitting } } = useForm<EditUserForm>({
    resolver: zodResolver(editSchema)
  })

  React.useEffect(() => {
    if (user) {
      reset({
        fullName: user.fullName,
        email: user.email,
        departmentId: user.departmentId,
        status: user.status,
        roles: user.roles
      })
    }
  }, [user, reset])

  const onSubmit = async (data: EditUserForm) => {
    try {
      await userService.updateUser(Number(id), data)
      navigate('/users')
    } catch (err: any) {
      setError(err?.message || 'Failed to update user profile.')
    }
  }

  if (isLoading) {
    return (
      <div className="crm-page max-w-3xl">
        <div className="crm-card p-8 animate-pulse space-y-3">
          <div className="h-6 bg-slate-100 rounded w-1/3" />
          <div className="h-10 bg-slate-100 rounded" />
        </div>
      </div>
    )
  }

  return (
    <div className="crm-page animate-fade-in max-w-3xl">
      <Link to="/users" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Users
      </Link>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-400 flex items-center justify-center shadow-lg shadow-blue-200">
          <Edit3 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Edit User ({user?.username})</h1>
          <p className="text-sm text-slate-500">Modify corporate credentials and access parameters</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {error && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-100 flex items-center gap-3 text-red-700 text-sm">
            <ShieldAlert className="w-5 h-5 shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {/* Identity details */}
        <Card className="p-8 space-y-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Personal Information</h3>
              <p className="text-xs text-slate-400">Account name and email credentials</p>
            </div>
          </div>

          <div>
            <label className="form-label">Full Name *</label>
            <input {...register('fullName')} type="text" className="form-input" />
            {errors.fullName && <p className="form-error">{errors.fullName.message}</p>}
          </div>

          <div>
            <label className="form-label">Email Address *</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input {...register('email')} type="email" className="form-input pl-10" />
            </div>
            {errors.email && <p className="form-error">{errors.email.message}</p>}
          </div>
        </Card>

        {/* Access and roles */}
        <Card className="p-8 space-y-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Privileges & Organization</h3>
              <p className="text-xs text-slate-400">Specify access groups and status</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="form-label">Department ID</label>
              <div className="relative">
                <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('departmentId')} type="number" className="form-input pl-10" />
              </div>
            </div>
            <div>
              <label className="form-label">Status *</label>
              <div className="relative">
                <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select {...register('status')} className="form-input pl-10">
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="LOCKED">LOCKED</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="form-label">System Roles *</label>
            <div className="relative">
              <Shield className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <select
                multiple
                defaultValue={user?.roles || []}
                className="form-input pl-10 h-auto py-2 min-h-[100px]"
                onChange={(e) => {
                  const values = Array.from(e.target.selectedOptions, option => option.value)
                  setValue('roles', values)
                }}
              >
                <option value="ROLE_ADMIN">ADMIN</option>
                <option value="ROLE_USER">USER</option>
                <option value="ROLE_SALES_REP">SALES REP</option>
                <option value="ROLE_SUPPORT">SUPPORT</option>
              </select>
            </div>
            {errors.roles && <p className="form-error">{errors.roles.message}</p>}
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <Link to="/users">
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
