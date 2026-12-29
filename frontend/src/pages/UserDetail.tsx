import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { userService } from '../services/services'
import { ArrowLeft, User, Mail, ShieldAlert, Award } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Avatar } from '../components/ui/Avatar'

export default function UserDetail() {
  const { id } = useParams()

  const { data: response, isLoading } = useQuery({
    queryKey: ['user', id],
    queryFn: () => userService.getUser(Number(id))
  })

  const user = response?.data

  if (isLoading) {
    return (
      <div className="crm-page animate-fade-in max-w-3xl">
        <div className="crm-card p-8 animate-pulse space-y-4">
          <div className="h-6 bg-slate-100 rounded w-1/3" />
          <div className="h-10 bg-slate-100 rounded" />
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="crm-page max-w-3xl text-center">
        <div className="crm-card p-12">
          <p className="text-sm font-semibold text-rose-500">User profile not found</p>
          <Link to="/users" className="mt-4 inline-block btn btn-secondary">
            Back to User List
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="crm-page animate-fade-in max-w-3xl">
      <Link to="/users" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors mb-2">
        <ArrowLeft className="w-4 h-4" /> Back to Users
      </Link>

      <Card className="space-y-6">
        <div className="border-b border-slate-100 pb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar name={user.fullName} size="lg" />
            <div>
              <h3 className="text-xl font-bold text-slate-900 leading-tight">{user.fullName}</h3>
              <span className="text-xs text-slate-400 font-semibold font-mono block mt-1">@{user.username}</span>
            </div>
          </div>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
            user.status === 'ACTIVE'
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-250'
              : 'bg-red-50 text-red-700 border border-red-250'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-red-500'}`} />
            {user.status}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-650">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</span>
              <span className="text-sm font-semibold text-slate-800">{user.email}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Department</span>
              <span className="text-sm font-semibold text-slate-800">{user.departmentName || 'Not Assigned'}</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-6 space-y-3">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Assigned Security Roles</h4>
          <div className="flex gap-2 flex-wrap">
            {user.roles.map((r: string) => (
              <span key={r} className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-100 uppercase">
                {r.replace('ROLE_', '')}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
