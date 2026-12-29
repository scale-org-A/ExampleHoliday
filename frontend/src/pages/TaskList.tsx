import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { taskService, userService, customerService, leadService } from '../services/services'
import { useToastStore } from '../stores/toastStore'
import { Task } from '../types'
import { Plus, CheckSquare, Square, Clock, Edit2, Trash2, X, Calendar, User, UserCheck, ShieldAlert, CheckCircle2 } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'

const taskSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  description: z.string().optional(),
  status: z.string().min(1, 'Status is required'),
  priority: z.string().min(1, 'Priority is required'),
  dueDate: z.string().min(1, 'Due date is required'),
  assignedToId: z.coerce.number().min(1, 'Assignee is required'),
  customerId: z.coerce.number().optional(),
  leadId: z.coerce.number().optional()
})

type TaskForm = z.infer<typeof taskSchema>

export default function TaskList() {
  const queryClient = useQueryClient()
  const [modalOpen, setModalOpen] = React.useState(false)
  const [editingTask, setEditingTask] = React.useState<Task | null>(null)
  const [page, setPage] = React.useState(0)

  // Fetch Tasks with pagination
  const { data: response, isLoading } = useQuery({
    queryKey: ['tasks', page],
    queryFn: () => taskService.listTasks({ page, size: 10 })
  })
  const tasks: Task[] = response?.data?.content || []
  const totalPages = response?.data?.totalPages || 0

  // Fetch Users for dropdown
  const { data: userResponse } = useQuery({
    queryKey: ['users-list'],
    queryFn: () => userService.listUsers({ size: 100 })
  })
  const users = userResponse?.data?.content || []

  // Fetch Customers for dropdown
  const { data: customerResponse } = useQuery({
    queryKey: ['customers-list-tasks'],
    queryFn: () => customerService.listCustomers({ size: 100 })
  })
  const customers = customerResponse?.data?.content || []

  // Fetch Leads for dropdown
  const { data: leadResponse } = useQuery({
    queryKey: ['leads-list-tasks'],
    queryFn: () => leadService.listLeads({ size: 100 })
  })
  const leads = leadResponse?.data?.content || []

  const { register, handleSubmit, reset, formState: { errors } } = useForm<TaskForm>({
    resolver: zodResolver(taskSchema),
    defaultValues: { status: 'PENDING', priority: 'MEDIUM' }
  })

  // Open modal in edit mode
  const openEditModal = (task: Task) => {
    setEditingTask(task)
    reset({
      title: task.title,
      description: task.description || '',
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate ? task.dueDate.substring(0, 16) : '',
      assignedToId: task.assignedTo?.id || 0,
      customerId: task.customerId || undefined,
      leadId: task.leadId || undefined
    })
    setModalOpen(true)
  }

  // Open modal in create mode
  const openCreateModal = () => {
    setEditingTask(null)
    reset({
      title: '',
      description: '',
      status: 'PENDING',
      priority: 'MEDIUM',
      dueDate: '',
      assignedToId: undefined,
      customerId: undefined,
      leadId: undefined
    })
    setModalOpen(true)
  }

  // Handle Save (Create or Update)
  const onSubmit = async (data: TaskForm) => {
    try {
      const payload = {
        ...data,
        dueDate: new Date(data.dueDate).toISOString()
      }

      if (editingTask) {
        await taskService.updateTask(editingTask.id, payload)
        useToastStore.getState().addToast('Task updated successfully!', 'success')
      } else {
        await taskService.createTask(payload)
        useToastStore.getState().addToast('Task created successfully!', 'success')
      }
      setModalOpen(false)
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    } catch (err: any) {
      useToastStore.getState().addToast(err?.message || 'Failed to save task', 'error')
    }
  }

  // Toggle status checkbox (PENDING <-> COMPLETED)
  const toggleStatus = async (task: Task) => {
    const newStatus = task.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED'
    try {
      await taskService.updateTaskStatus(task.id, newStatus)
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
      useToastStore.getState().addToast(`Task marked as ${newStatus.toLowerCase()}`, 'success')
    } catch (err: any) {
      useToastStore.getState().addToast(err?.message || 'Failed to update task status', 'error')
    }
  }

  // Delete Task
  const deleteTask = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskService.deleteTask(id)
        queryClient.invalidateQueries({ queryKey: ['tasks'] })
        useToastStore.getState().addToast('Task deleted successfully!', 'success')
      } catch (err: any) {
        useToastStore.getState().addToast(err?.message || 'Failed to delete task', 'error')
      }
    }
  }

  return (
    <div className="crm-page animate-fade-in max-w-4xl">
      {/* Page Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-200">
            <CheckCircle2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Task Management</h1>
            <p className="text-sm text-slate-500">Assigned sales and customer support schedules</p>
          </div>
        </div>
        <Button
          onClick={openCreateModal}
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
        >
          Add Task
        </Button>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <div className="space-y-3">
            {[1,2,3].map(i => <div key={i} className="crm-card h-20 animate-pulse" />)}
          </div>
        ) : tasks.length === 0 ? (
          <div className="crm-card p-12 text-center text-slate-400">
            No tasks currently assigned. Click "Add Task" to create one.
          </div>
        ) : (
          tasks.map((t) => (
            <Card
              key={t.id}
              className={`flex items-center justify-between gap-4 p-5 hover:shadow-md transition-all ${
                t.status === 'COMPLETED' ? 'opacity-60' : ''
              }`}
            >
              <div className="flex items-center gap-4 min-w-0">
                <button
                  onClick={() => toggleStatus(t)}
                  className="text-slate-400 hover:text-blue-600 transition-all shrink-0"
                >
                  {t.status === 'COMPLETED' ? (
                    <CheckSquare className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Square className="w-5 h-5" />
                  )}
                </button>
                <div className="space-y-1 truncate">
                  <h4
                    className={`text-sm font-bold text-slate-800 truncate ${
                      t.status === 'COMPLETED' ? 'line-through text-slate-400 font-normal' : ''
                    }`}
                  >
                    {t.title}
                  </h4>
                  {t.description && (
                    <p className="text-xs text-slate-500 truncate max-w-md">
                      {t.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    t.priority === 'HIGH' || t.priority === 'URGENT'
                      ? 'bg-red-50 text-red-700 border border-red-100'
                      : t.priority === 'MEDIUM'
                      ? 'bg-amber-50 text-amber-700 border border-amber-100'
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
                >
                  {t.priority}
                </span>
                <span className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-400" />
                  {t.dueDate ? t.dueDate.replace('T', ' ').substring(0, 16) : 'No due date'}
                </span>
                <div className="flex items-center gap-1.5 border-l border-slate-150 pl-4">
                  <button
                    onClick={() => openEditModal(t)}
                    className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 flex items-center justify-center transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteTask(t.id)}
                    className="w-8 h-8 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-6 border-t border-slate-200">
          <Button
            onClick={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0}
            variant="secondary"
            size="sm"
          >
            Previous
          </Button>
          <span className="text-xs text-slate-500 font-bold">
            Page {page + 1} of {totalPages}
          </span>
          <Button
            onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            variant="secondary"
            size="sm"
          >
            Next
          </Button>
        </div>
      )}

      {/* Task Modal Container */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingTask ? 'Edit Task' : 'Create New Task'}
        subtitle="Configure task deadlines, status and target client mappings"
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="form-label">Task Title *</label>
            <input
              {...register('title')}
              type="text"
              className="form-input"
              placeholder="e.g. Call Client for Proposal review"
            />
            {errors.title && <p className="form-error">{errors.title.message}</p>}
          </div>

          <div>
            <label className="form-label">Description</label>
            <textarea
              {...register('description')}
              className="form-input h-20 py-2 resize-none"
              placeholder="Task details and instructions..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Priority</label>
              <select {...register('priority')} className="form-input">
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="URGENT">Urgent</option>
              </select>
            </div>

            <div>
              <label className="form-label">Status</label>
              <select {...register('status')} className="form-input">
                <option value="PENDING">Pending</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
                <option value="DEFERRED">Deferred</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Due Date & Time *</label>
              <input
                {...register('dueDate')}
                type="datetime-local"
                className="form-input"
              />
              {errors.dueDate && <p className="form-error">{errors.dueDate.message}</p>}
            </div>

            <div>
              <label className="form-label">Assigned Agent *</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select {...register('assignedToId')} className="form-input pl-10">
                  <option value="">-- Select Agent --</option>
                  {users.map((u: any) => (
                    <option key={u.id} value={u.id}>{u.fullName}</option>
                  ))}
                </select>
              </div>
              {errors.assignedToId && <p className="form-error">{errors.assignedToId.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Associated Customer (Optional)</label>
              <div className="relative">
                <UserCheck className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select {...register('customerId')} className="form-input pl-10">
                  <option value="">-- Select Customer --</option>
                  {customers.map((c: any) => (
                    <option key={c.id} value={c.id}>{c.company || c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="form-label">Associated Lead (Optional)</label>
              <div className="relative">
                <ShieldAlert className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select {...register('leadId')} className="form-input pl-10">
                  <option value="">-- Select Lead --</option>
                  {leads.map((l: any) => (
                    <option key={l.id} value={l.id}>{l.firstName} {l.lastName}</option>
                  ))}
                </select>
              </div>
            </div>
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
              Save Task
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
