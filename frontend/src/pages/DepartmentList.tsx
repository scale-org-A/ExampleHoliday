import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { departmentService } from '../services/services'
import { Department } from '../types'
import { Search, Plus, Trash2, ShieldAlert, Layers } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { EmptyState } from '../components/ui/EmptyState'
import { TableRowSkeleton } from '../components/ui/Skeleton'

export default function DepartmentList() {
  const [showCreateModal, setShowCreateModal] = React.useState(false)
  const [deptName, setDeptName] = React.useState('')
  const [deptDesc, setDeptDesc] = React.useState('')
  const [parentDeptId, setParentDeptId] = React.useState<number | ''>('')
  const queryClient = useQueryClient()
  const { addToast } = useToastStore()

  const { data: response, isLoading } = useQuery({
    queryKey: ['departments'],
    queryFn: () => departmentService.listDepartments()
  })

  const createMutation = useMutation({
    mutationFn: (data: any) => departmentService.createDepartment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['departments'] })
      addToast('Department created successfully', 'success')
      setShowCreateModal(false)
      setDeptName('')
      setDeptDesc('')
      setParentDeptId('')
    },
    onError: (err: any) => {
      addToast(err?.message || 'Failed to create department', 'error')
    }
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => departmentService.deleteDepartment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['departments'] })
      addToast('Department deleted successfully', 'success')
    },
    onError: (err: any) => {
      addToast(err || 'Failed to delete department', 'error')
    }
  })

  const departments: Department[] = response?.data || []

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!deptName) {
      addToast('Department name is required', 'error')
      return
    }
    createMutation.mutate({
      name: deptName,
      description: deptDesc,
      parentId: parentDeptId || null
    })
  }

  return (
    <div className="crm-page animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-650 flex items-center justify-center shadow-lg shadow-blue-200">
            <Layers className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Departments</h1>
            <p className="text-sm text-slate-500">Manage company structures and departments</p>
          </div>
        </div>
        <Button 
          onClick={() => setShowCreateModal(true)}
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
        >
          New Department
        </Button>
      </div>

      {/* Table Card */}
      <div className="crm-card p-0 overflow-hidden">
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Department Name</th>
                <th>Parent Department</th>
                <th>Description</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={4} />)
              ) : departments.length === 0 ? (
                <tr>
                  <td colSpan={4}>
                    <EmptyState
                      icon={<Layers className="w-6 h-6" />}
                      title="No departments found"
                      description="Create a department to build your company organization chart."
                    />
                  </td>
                </tr>
              ) : (
                departments.map(d => (
                  <tr key={d.id}>
                    <td>
                      <div className="flex items-center gap-2">
                        <Layers className="w-4.5 h-4.5 text-blue-500 shrink-0" />
                        <span className="crm-table-company">{d.name}</span>
                      </div>
                    </td>
                    <td><span className="crm-table-contact-name">{d.parent?.name || 'Root / None'}</span></td>
                    <td><span className="text-[15px] font-semibold text-slate-500">{d.description || 'No description'}</span></td>
                    <td>
                      <div className="flex items-center justify-end">
                        <button 
                          onClick={() => { if(confirm(`Delete ${d.name} department?`)) deleteMutation.mutate(d.id) }}
                          className="crm-table-action-btn-danger"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Department Modal Dialog */}
      <Modal
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create Organizational Department"
        subtitle="Add a new business unit or team category to company hierarchy"
        maxWidth="sm"
      >
        <form onSubmit={handleCreateSubmit} className="space-y-4">
          <div>
            <label className="form-label">Department Name *</label>
            <input
              type="text"
              placeholder="e.g. Sales Operations"
              value={deptName}
              onChange={e => setDeptName(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div>
            <label className="form-label">Parent Department</label>
            <select
              value={parentDeptId}
              onChange={e => setParentDeptId(e.target.value ? Number(e.target.value) : '')}
              className="form-input"
            >
              <option value="">None (Root Department)</option>
              {departments.map((d: any) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="form-label">Description</label>
            <textarea
              value={deptDesc}
              onChange={e => setDeptDesc(e.target.value)}
              rows={3}
              className="form-input h-auto py-2"
              placeholder="Describe department duties..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowCreateModal(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={createMutation.isPending}
            >
              {createMutation.isPending ? 'Saving...' : 'Save Department'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
