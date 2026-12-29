import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useQuery } from '@tanstack/react-query'
import { ticketService, customerService, contactService, userService } from '../services/services'
import { ArrowLeft, HelpCircle, Landmark, User, ShieldAlert } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

const ticketSchema = z.object({
  ticketNumber: z.string().min(3, 'Ticket number is required'),
  title: z.string().min(2, 'Title is required'),
  description: z.string().min(5, 'Description is required'),
  priority: z.string().default('MEDIUM'),
  status: z.string().default('NEW'),
  customerId: z.coerce.number().min(1, 'Customer is required'),
  contactId: z.coerce.number().optional(),
  assignedToId: z.coerce.number().optional()
})

type TicketForm = z.infer<typeof ticketSchema>

export default function CreateTicket() {
  const navigate = useNavigate()
  const { addToast } = useToastStore()

  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<TicketForm>({
    resolver: zodResolver(ticketSchema),
    defaultValues: {
      status: 'NEW',
      priority: 'MEDIUM'
    }
  })

  const watchedCustomerId = watch('customerId')

  const { data: customerData } = useQuery({
    queryKey: ['customers-list'],
    queryFn: () => customerService.listCustomers()
  })

  const { data: contactsData, refetch: refetchContacts } = useQuery({
    queryKey: ['contacts-by-customer', watchedCustomerId],
    queryFn: () => contactService.listContactsByCustomer(watchedCustomerId),
    enabled: !!watchedCustomerId
  })

  const { data: userData } = useQuery({
    queryKey: ['users-list'],
    queryFn: () => userService.listUsers()
  })

  React.useEffect(() => {
    if (watchedCustomerId) {
      refetchContacts()
      setValue('contactId', undefined)
    }
  }, [watchedCustomerId, refetchContacts, setValue])

  const customers = customerData?.data?.content || []
  const contacts = contactsData?.data || []
  const users = userData?.data?.content || []

  const onSubmit = async (data: TicketForm) => {
    try {
      await ticketService.createTicket(data)
      addToast('Ticket opened successfully', 'success')
      navigate('/tickets')
    } catch (err: any) {
      addToast(err?.message || 'Failed to open ticket', 'error')
    }
  }

  return (
    <div className="crm-page animate-fade-in max-w-3xl">
      <Link to="/tickets" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Tickets
      </Link>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-400 flex items-center justify-center shadow-lg shadow-cyan-200">
          <HelpCircle className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Open Support Ticket</h1>
          <p className="text-sm text-slate-500">File a support or issue ticket for a customer</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Ticket Basics */}
        <Card className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-cyan-50 flex items-center justify-center text-cyan-600">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Ticket Identification</h3>
              <p className="text-xs text-slate-400">Issue title and reference tracking number</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="form-label">Ticket Number *</label>
              <input
                {...register('ticketNumber')}
                type="text"
                placeholder="TCK-2026-0001"
                className="form-input"
              />
              {errors.ticketNumber && <p className="form-error">{errors.ticketNumber.message}</p>}
            </div>

            <div>
              <label className="form-label">Ticket Title *</label>
              <input
                {...register('title')}
                type="text"
                placeholder="Server Connection Error"
                className="form-input"
              />
              {errors.title && <p className="form-error">{errors.title.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
            <div>
              <label className="form-label">Customer *</label>
              <div className="relative">
                <Landmark className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select {...register('customerId')} className="form-input pl-10">
                  <option value="">Select customer</option>
                  {customers.map((c: any) => (
                    <option key={c.id} value={c.id}>{c.company || c.name}</option>
                  ))}
                </select>
              </div>
              {errors.customerId && <p className="form-error">{errors.customerId.message}</p>}
            </div>

            <div>
              <label className="form-label">Customer Contact</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select
                  {...register('contactId')}
                  disabled={!watchedCustomerId}
                  className="form-input pl-10 disabled:opacity-40"
                >
                  <option value="">Select contact</option>
                  {contacts.map((co: any) => (
                    <option key={co.id} value={co.id}>{co.fullName} ({co.jobTitle || 'No Title'})</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="form-label">Assign Representative</label>
              <div className="relative">
                <ShieldAlert className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select {...register('assignedToId')} className="form-input pl-10">
                  <option value="">Select agent</option>
                  {users.map((u: any) => (
                    <option key={u.id} value={u.id}>{u.fullName}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </Card>

        {/* Priority & Description */}
        <Card className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="form-label">Priority</label>
              <select {...register('priority')} className="form-input">
                <option value="LOW">LOW</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HIGH">HIGH</option>
                <option value="URGENT">URGENT</option>
              </select>
            </div>

            <div>
              <label className="form-label">Status</label>
              <select {...register('status')} className="form-input">
                <option value="NEW">NEW</option>
                <option value="ASSIGNED">ASSIGNED</option>
                <option value="IN_PROGRESS">IN PROGRESS</option>
                <option value="RESOLVED">RESOLVED</option>
                <option value="CLOSED">CLOSED</option>
              </select>
            </div>
          </div>

          <div>
            <label className="form-label">Description *</label>
            <textarea
              {...register('description')}
              rows={4}
              placeholder="Describe the issue reported by the customer in detail..."
              className="form-input h-auto py-2"
            />
            {errors.description && <p className="form-error">{errors.description.message}</p>}
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <Link to="/tickets">
            <button type="button" className="btn btn-secondary">Cancel</button>
          </Link>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Opening...' : 'Open Ticket'}
          </button>
        </div>
      </form>
    </div>
  )
}
