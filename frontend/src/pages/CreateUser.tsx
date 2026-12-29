import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { userService } from '../services/services'
import { ArrowLeft, UserPlus, ShieldAlert, Key, User, Mail, Shield, Building } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

const userSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  departmentId: z.coerce.number().optional(),
  roles: z.array(z.string()).min(1, 'At least one role is required')
})

type UserForm = z.infer<typeof userSchema>

export default function CreateUser() {
  const navigate = useNavigate()
  const [error, setError] = React.useState<string | null>(null)
  
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<UserForm>({
    resolver: zodResolver(userSchema),
    defaultValues: { roles: ['ROLE_USER'] }
  })

  const onSubmit = async (data: UserForm) => {
    try {
      await userService.createUser(data)
      navigate('/users')
    } catch (err: any) {
      setError(err?.message || 'Failed to create user.')
    }
  }

  return (
    <div className="crm-page animate-fade-in max-w-3xl">
      <Link to="/users" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Users
      </Link>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-400 flex items-center justify-center shadow-lg shadow-blue-200">
          <UserPlus className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Create System Account</h1>
          <p className="text-sm text-slate-500">Register new staff credential profile</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {error && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-100 flex items-center gap-3 text-red-700 text-sm">
            <ShieldAlert className="w-5 h-5 shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {/* Credentials Card */}
        <Card className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Account Credentials</h3>
              <p className="text-xs text-slate-400">Username and default password parameters</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="form-label">Username *</label>
              <input
                {...register('username')}
                type="text"
                className="form-input"
                placeholder="e.g. johndoe"
              />
              {errors.username && <p className="form-error">{errors.username.message}</p>}
            </div>
            <div>
              <label className="form-label">Password *</label>
              <input
                {...register('password')}
                type="password"
                className="form-input"
                placeholder="••••••••"
              />
              {errors.password && <p className="form-error">{errors.password.message}</p>}
            </div>
          </div>
        </Card>

        {/* Details Card */}
        <Card className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Identity & Role Settings</h3>
              <p className="text-xs text-slate-400">Staff name, email, department and privileges</p>
            </div>
          </div>

          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="form-label">Full Name *</label>
                <input
                  {...register('fullName')}
                  type="text"
                  className="form-input"
                  placeholder="e.g. John Doe"
                />
                {errors.fullName && <p className="form-error">{errors.fullName.message}</p>}
              </div>

              <div>
                <label className="form-label">Email (Company Domain) *</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="user@enterprise.com"
                    className="form-input pl-10"
                  />
                </div>
                {errors.email && <p className="form-error">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="form-label">Department ID</label>
                <div className="relative">
                  <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    {...register('departmentId')}
                    type="number"
                    className="form-input pl-10"
                    placeholder="e.g. 1"
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Access Roles *</label>
                <div className="relative">
                  <Shield className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <select
                    multiple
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
            </div>
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <Link to="/users">
            <button type="button" className="btn btn-secondary">Cancel</button>
          </Link>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Creating...' : 'Register User'}
          </button>
        </div>
      </form>
    </div>
  )
}
