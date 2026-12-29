import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { userService } from '../services/services'
import { User } from '../types'
import { Search, Lock, Unlock, UserX, Plus, Edit2, ShieldAlert, Filter } from 'lucide-react'
import { Avatar } from '../components/ui/Avatar'
import { Badge } from '../components/ui/Badge'
import { TableRowSkeleton } from '../components/ui/Skeleton'
import { EmptyState } from '../components/ui/EmptyState'
import { Modal } from '../components/ui/Modal'
import { AlertTriangle } from 'lucide-react'

export default function UserList() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [search, setSearch] = React.useState('')
  const [status, setStatus] = React.useState('')
  const [confirmDeleteId, setConfirmDeleteId] = React.useState<number | null>(null)

  const { data: response, isLoading } = useQuery({
    queryKey: ['users', search, status],
    queryFn: () => userService.listUsers({ search, status })
  })

  const users: User[] = Array.isArray(response?.data?.content)
    ? response.data.content
    : Array.isArray(response?.data)
    ? response.data
    : Array.isArray(response?.content)
    ? response.content
    : Array.isArray(response)
    ? response
    : []

  const deleteMutation = useMutation({
    mutationFn: (id: number) => userService.deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
      setConfirmDeleteId(null)
    }
  })

  const lockMutation = useMutation({
    mutationFn: ({ id, lock }: { id: number, lock: boolean }) => userService.lockUser(id, lock),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users'] })
  })

  const handleLockToggle = (id: number, currentStatus: string) => {
    const isLocked = currentStatus === 'LOCKED'
    lockMutation.mutate({ id, lock: !isLocked })
  }

  return (
    <div className="crm-page animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center shadow-lg shadow-indigo-200">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">System Accounts</h1>
            <p className="text-sm text-slate-500">Manage user accounts, roles, and access</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/users/create')}
          className="btn btn-primary gap-2"
        >
          <Plus className="w-4 h-4" />
          Add User
        </button>
      </div>

      {/* Table Card */}
      <div className="crm-card p-0 overflow-hidden">
        {/* Search & Filter */}
        <div className="flex items-center gap-3 flex-wrap p-5 border-b border-slate-100">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="form-input pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={status}
              onChange={e => setStatus(e.target.value)}
              className="form-input w-auto min-w-[140px]"
            >
              <option value="">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="LOCKED">Locked</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
          <div className="ml-auto text-xs text-slate-400 font-medium">
            {!isLoading && `${users.length} user${users.length !== 1 ? 's' : ''}`}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Full Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Roles</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={6} />)
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <EmptyState
                      icon={<ShieldAlert className="w-6 h-6" />}
                      title="No users found"
                      description="Add the first system user to get started."
                      action={
                        <button onClick={() => navigate('/users/create')} className="btn btn-primary btn-sm gap-1.5">
                          <Plus className="w-3.5 h-3.5" />
                          Add User
                        </button>
                      }
                    />
                  </td>
                </tr>
              ) : users.map(u => {
                const userStatus = u.status || (u.isActive ? 'ACTIVE' : 'INACTIVE')
                const isLocked = userStatus === 'LOCKED'
                return (
                  <tr key={u.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <Avatar name={u.fullName || `${u.firstName || ''} ${u.lastName || ''}`} size="sm" />
                        <span
                          onClick={() => navigate(`/users/${u.id}`)}
                          className="crm-table-contact-name cursor-pointer hover:text-blue-600 transition-colors"
                        >
                          {u.fullName || `${u.firstName || ''} ${u.lastName || ''}`}
                        </span>
                      </div>
                    </td>
                    <td><span className="text-[15px] font-semibold text-slate-700 font-mono">{u.username}</span></td>
                    <td><span className="crm-table-email">{u.email}</span></td>
                    <td>
                      <div className="flex gap-1.5 flex-wrap">
                        {Array.isArray(u.roles) && u.roles.map((r: any, idx: number) => {
                          const roleName = typeof r === 'string' ? r : (r?.name || r?.code || 'ROLE_USER')
                          const cleanName = roleName.replace('ROLE_', '')
                          return (
                            <span key={r?.id || idx} className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-100 uppercase">
                              {cleanName}
                            </span>
                          )
                        })}
                      </div>
                    </td>
                    <td>
                      <Badge variant={userStatus === 'ACTIVE' ? 'success' : isLocked ? 'warning' : 'neutral'} dot>{userStatus}</Badge>
                    </td>
                    <td>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleLockToggle(u.id, userStatus)}
                          title={isLocked ? 'Unlock user' : 'Lock user'}
                          className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                            isLocked
                              ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                              : 'bg-amber-50 text-amber-600 hover:bg-amber-100'
                          }`}
                        >
                          {isLocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                        </button>
                      <button
                        onClick={() => navigate(`/users/${u.id}/edit`)}
                        title="Edit user"
                        className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 flex items-center justify-center transition-colors"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setConfirmDeleteId(u.id)}
                        title="Delete user"
                        className="w-8 h-8 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center transition-colors"
                      >
                        <UserX className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirm Modal */}
      <Modal
        open={confirmDeleteId !== null}
        onClose={() => setConfirmDeleteId(null)}
        maxWidth="sm"
        footer={
          <>
            <button className="btn btn-secondary flex-1" onClick={() => setConfirmDeleteId(null)}>Cancel</button>
            <button
              className="btn btn-danger flex-1"
              onClick={() => confirmDeleteId !== null && deleteMutation.mutate(confirmDeleteId)}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? 'Deleting...' : 'Delete User'}
            </button>
          </>
        }
      >
        <div className="flex items-start gap-4 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Delete User?</h3>
            <p className="text-sm text-slate-500 mt-1">This is a soft delete. The user account will be deactivated and hidden from active lists.</p>
          </div>
        </div>
      </Modal>
    </div>
  )
}
