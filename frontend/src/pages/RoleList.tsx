import React from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { roleService, permissionService } from '../services/services'
import { useToastStore } from '../stores/toastStore'
import { Role } from '../types'
import { Layers, ShieldCheck, Plus, Edit2, Trash2, X, Shield } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Modal } from '../components/ui/Modal'

const roleSchema = z.object({
  name: z.string()
    .min(3, 'Role name is required')
    .regex(/^[A-Z_]+$/, 'Role name must be uppercase letters and underscores only (e.g. ROLE_SALES)'),
  description: z.string().max(255).optional()
})

type RoleForm = z.infer<typeof roleSchema>

export default function RoleList() {
  const queryClient = useQueryClient()
  const [modalOpen, setModalOpen] = React.useState(false)
  const [editingRole, setEditingRole] = React.useState<Role | null>(null)
  const [selectedPermissionIds, setSelectedPermissionIds] = React.useState<number[]>([])

  // Fetch Roles
  const { data: response, isLoading: isLoadingRoles } = useQuery({
    queryKey: ['roles'],
    queryFn: () => roleService.listRoles()
  })
  const roles: Role[] = Array.isArray(response?.data?.content)
    ? response.data.content
    : Array.isArray(response?.data)
    ? response.data
    : Array.isArray(response?.content)
    ? response.content
    : Array.isArray(response)
    ? response
    : []

  // Fetch Permissions
  const { data: permResponse, isLoading: isLoadingPerms } = useQuery({
    queryKey: ['permissions'],
    queryFn: () => permissionService.listPermissions()
  })
  const allPermissions = Array.isArray(permResponse?.data?.content)
    ? permResponse.data.content
    : Array.isArray(permResponse?.data)
    ? permResponse.data
    : Array.isArray(permResponse?.content)
    ? permResponse.content
    : Array.isArray(permResponse)
    ? permResponse
    : []

  const { register, handleSubmit, reset, formState: { errors } } = useForm<RoleForm>({
    resolver: zodResolver(roleSchema)
  })

  const openCreateModal = () => {
    setEditingRole(null)
    setSelectedPermissionIds([])
    reset({ name: 'ROLE_', description: '' })
    setModalOpen(true)
  }

  const openEditModal = (role: Role) => {
    setEditingRole(role)
    const activeIds = allPermissions
      .filter((p: any) => role.permissions.includes(p.name))
      .map((p: any) => p.id)
    setSelectedPermissionIds(activeIds)

    reset({
      name: role.name,
      description: role.description || ''
    })
    setModalOpen(true)
  }

  const handlePermissionToggle = (permId: number) => {
    setSelectedPermissionIds((prev) =>
      prev.includes(permId) ? prev.filter((id) => id !== permId) : [...prev, permId]
    )
  }

  const onSubmit = async (data: RoleForm) => {
    try {
      const payload = {
        name: data.name,
        description: data.description,
        permissionIds: selectedPermissionIds,
        isActive: true
      }

      if (editingRole) {
        await roleService.updateRole(editingRole.id, payload)
        useToastStore.getState().addToast('Role updated successfully!', 'success')
      } else {
        await roleService.createRole(payload)
        useToastStore.getState().addToast('Role created successfully!', 'success')
      }

      setModalOpen(false)
      queryClient.invalidateQueries({ queryKey: ['roles'] })
    } catch (err: any) {
      useToastStore.getState().addToast(err?.message || 'Failed to save role', 'error')
    }
  }

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this role?')) {
      try {
        await roleService.deleteRole(id)
        queryClient.invalidateQueries({ queryKey: ['roles'] })
        useToastStore.getState().addToast('Role deleted successfully!', 'success')
      } catch (err: any) {
        useToastStore.getState().addToast(err?.message || 'Failed to delete role', 'error')
      }
    }
  }

  return (
    <div className="crm-page animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-200">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Access Roles</h1>
            <p className="text-sm text-slate-500">Configure role authorization mappings and privilege controls</p>
          </div>
        </div>
        <Button
          onClick={openCreateModal}
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
        >
          Add Role
        </Button>
      </div>

      {isLoadingRoles ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1,2].map(i => <div key={i} className="crm-card h-48 animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roles.map((r) => (
            <Card key={r.id} className="flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">{r.name.replace('ROLE_', '')}</h4>
                      <p className="text-xs text-slate-455 mt-0.5">{r.description || 'No description provided'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => openEditModal(r)}
                      className="w-8 h-8 rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100 flex items-center justify-center transition-colors"
                      title="Edit role"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="w-8 h-8 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center transition-colors"
                      title="Delete role"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 space-y-2.5">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Assigned Privileges</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {(!r.permissions || r.permissions.length === 0) ? (
                      <span className="text-[10px] text-slate-400 font-semibold italic">No assigned permissions</span>
                    ) : (
                      r.permissions.map((p: any) => (
                        <span key={typeof p === 'string' ? p : p.name} className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
                          <ShieldCheck className="w-3 h-3 text-emerald-500" /> {typeof p === 'string' ? p : p.name}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Role Add/Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingRole ? 'Edit Access Role' : 'Create Access Role'}
        subtitle="Manage privileges and system access settings"
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="form-label">Role Code Name</label>
            <input
              {...register('name')}
              type="text"
              className="form-input uppercase"
              placeholder="e.g. ROLE_SALES"
            />
            {errors.name && <p className="form-error">{errors.name.message}</p>}
          </div>

          <div>
            <label className="form-label">Description</label>
            <input
              {...register('description')}
              type="text"
              className="form-input"
              placeholder="Role description details..."
            />
            {errors.description && <p className="form-error">{errors.description.message}</p>}
          </div>

          <div className="border-t border-slate-100 pt-4 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Assign Permissions</h4>
            {isLoadingPerms ? (
              <div className="text-xs text-slate-400">Loading system privileges...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-48 overflow-y-auto bg-slate-50/50 p-4 rounded-2xl border border-slate-150">
                {allPermissions.map((p: any) => {
                  const checked = selectedPermissionIds.includes(p.id)
                  return (
                    <label
                      key={p.id}
                      className={`flex items-center gap-3 px-3 py-2.5 border rounded-xl cursor-pointer transition-all ${
                        checked
                          ? 'bg-blue-50 border-blue-200 text-blue-700'
                          : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => handlePermissionToggle(p.id)}
                        className="hidden"
                      />
                      <ShieldCheck className={`w-4.5 h-4.5 ${checked ? 'text-blue-600' : 'text-slate-400'}`} />
                      <div className="text-left">
                        <span className="block text-xs font-bold">{p.name}</span>
                        <span className="block text-[9px] text-slate-400 font-medium leading-tight mt-0.5">{p.description}</span>
                      </div>
                    </label>
                  )
                })}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Role Config
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
