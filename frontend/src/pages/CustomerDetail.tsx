import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { customerService, contactService } from '../services/services'
import { Customer, Contact } from '../types'
import { ArrowLeft, User, Phone, Mail, Globe, MapPin, Plus, Trash2, Contact2, Building2, Tag } from 'lucide-react'
import { useToastStore } from '../stores/toastStore'
import { Modal } from '../components/ui/Modal'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Badge, statusBadgeVariant } from '../components/ui/Badge'

export default function CustomerDetail() {
  const { id } = useParams()
  const queryClient = useQueryClient()
  const { addToast } = useToastStore()
  const [showAddContactModal, setShowAddContactModal] = React.useState(false)

  // Form states for new contact
  const [cFirstName, setCFirstName] = React.useState('')
  const [cLastName, setCLastName] = React.useState('')
  const [cEmail, setCEmail] = React.useState('')
  const [cPhone, setCPhone] = React.useState('')
  const [cJobTitle, setCJobTitle] = React.useState('')
  const [cDept, setCDept] = React.useState('')
  const [cNotes, setCNotes] = React.useState('')

  const { data: response, isLoading } = useQuery({
    queryKey: ['customer', id],
    queryFn: () => customerService.getCustomer(Number(id)),
    enabled: !!id
  })

  const { data: contactsResp, isLoading: isContactsLoading } = useQuery({
    queryKey: ['contacts', id],
    queryFn: () => contactService.listContactsByCustomer(Number(id)),
    enabled: !!id
  })

  const addContactMutation = useMutation({
    mutationFn: (data: any) => contactService.createContact(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts', id] })
      addToast('Contact added successfully', 'success')
      setShowAddContactModal(false)
      // Reset form
      setCFirstName('')
      setCLastName('')
      setCEmail('')
      setCPhone('')
      setCJobTitle('')
      setCDept('')
      setCNotes('')
    },
    onError: (err: any) => {
      addToast(err?.message || 'Failed to add contact', 'error')
    }
  })

  const deleteContactMutation = useMutation({
    mutationFn: (contactId: number) => contactService.deleteContact(contactId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts', id] })
      addToast('Contact deleted successfully', 'success')
    },
    onError: (err: any) => {
      addToast(err || 'Failed to delete contact', 'error')
    }
  })

  const customer: Customer = response?.data
  const contacts: Contact[] = contactsResp?.data || []

  if (isLoading) {
    return (
      <div className="crm-page animate-fade-in max-w-4xl">
        <div className="crm-card p-8 animate-pulse space-y-4">
          <div className="h-6 bg-slate-100 rounded w-1/3" />
          <div className="h-4 bg-slate-100 rounded w-1/4" />
          <div className="grid grid-cols-2 gap-4 pt-6">
            <div className="h-12 bg-slate-100 rounded" />
            <div className="h-12 bg-slate-100 rounded" />
          </div>
        </div>
      </div>
    )
  }

  if (!customer) {
    return (
      <div className="crm-page max-w-4xl text-center">
        <div className="crm-card p-12">
          <p className="text-sm font-semibold text-rose-500">Customer profile not found</p>
          <Link to="/customers" className="mt-4 inline-block btn btn-secondary">
            Back to Customer List
          </Link>
        </div>
      </div>
    )
  }

  const handleAddContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!cFirstName || !cLastName) {
      addToast('First name and last name are required', 'error')
      return
    }
    addContactMutation.mutate({
      customerId: customer.id,
      firstName: cFirstName,
      lastName: cLastName,
      email: cEmail,
      phone: cPhone,
      jobTitle: cJobTitle,
      department: cDept,
      notes: cNotes
    })
  }

  return (
    <div className="crm-page animate-fade-in max-w-4xl">
      <Link to="/customers" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Customer List
      </Link>

      <div className="flex justify-between items-center flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Avatar name={customer.company || customer.name} size="lg" />
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{customer.company || 'Individual'}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant={statusBadgeVariant(customer.status)} dot>{customer.status}</Badge>
              <span className="text-xs text-slate-400 font-medium">• Corporate Client</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link to={`/customers/${customer.id}/edit`}>
            <Button variant="secondary">Edit Profile</Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Detail Panel */}
        <Card className="md:col-span-1 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <User className="w-4 h-4 text-blue-600" />
              Company Details
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Primary information summary</p>
          </div>

          <div className="space-y-4">
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Contact Person</span>
              <span className="text-sm font-semibold text-slate-800">{customer.name}</span>
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</span>
              <span className="text-sm font-medium text-slate-600 flex items-center gap-1.5 mt-0.5">
                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <a href={`mailto:${customer.email}`} className="hover:underline text-blue-600">{customer.email}</a>
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone Line</span>
              <span className="text-sm font-medium text-slate-600 flex items-center gap-1.5 mt-0.5">
                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                {customer.phone}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Headquarters Address</span>
              <span className="text-sm font-medium text-slate-600 flex items-center gap-1.5 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                {customer.address || 'No Address Logged'}
              </span>
            </div>
            {customer.source && (
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Client Source</span>
                <span className="text-sm font-semibold text-slate-700">{customer.source}</span>
              </div>
            )}
          </div>
        </Card>

        {/* Contacts / Activity panel */}
        <div className="md:col-span-2 space-y-6">
          <Card className="p-0 overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Contact2 className="w-4.5 h-4.5 text-purple-600" />
                  Key Associated Contacts
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Key stakeholder mappings for negotiations</p>
              </div>
              <Button
                onClick={() => setShowAddContactModal(true)}
                variant="secondary"
                size="sm"
                icon={<Plus className="w-3.5 h-3.5" />}
              >
                Add Contact
              </Button>
            </div>

            <div className="overflow-x-auto">
              {isContactsLoading ? (
                <div className="p-8 text-center text-sm text-slate-500">Loading associated contacts...</div>
              ) : contacts.length === 0 ? (
                <div className="p-12 text-center text-sm text-slate-400">No contact persons registered yet.</div>
              ) : (
                <table className="crm-table">
                  <thead>
                    <tr>
                      <th>Full Name</th>
                      <th>Title & Dept</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th className="text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map(c => (
                      <tr key={c.id}>
                        <td><p className="font-semibold text-slate-900 text-sm">{c.fullName}</p></td>
                        <td>
                          <p className="text-xs text-slate-700">
                            {c.jobTitle ? `${c.jobTitle} (${c.department || 'N/A'})` : 'N/A'}
                          </p>
                        </td>
                        <td><span className="text-slate-600 text-xs">{c.email || 'N/A'}</span></td>
                        <td><span className="text-slate-600 text-xs">{c.phone || 'N/A'}</span></td>
                        <td className="text-right">
                          <button
                            onClick={() => { if (confirm('Are you sure you want to delete this contact?')) deleteContactMutation.mutate(c.id) }}
                            className="btn btn-sm text-red-500 hover:bg-red-50 border border-transparent"
                            title="Remove contact"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Add Contact Modal Dialog */}
      <Modal
        open={showAddContactModal}
        onClose={() => setShowAddContactModal(false)}
        title="Log Customer Contact"
        subtitle="Associate a new contact person with this client entity"
        maxWidth="md"
      >
        <form onSubmit={handleAddContactSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">First Name *</label>
              <input
                type="text"
                value={cFirstName}
                onChange={e => setCFirstName(e.target.value)}
                className="form-input"
                required
              />
            </div>
            <div>
              <label className="form-label">Last Name *</label>
              <input
                type="text"
                value={cLastName}
                onChange={e => setCLastName(e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Email</label>
              <input
                type="email"
                value={cEmail}
                onChange={e => setCEmail(e.target.value)}
                className="form-input"
              />
            </div>
            <div>
              <label className="form-label">Phone</label>
              <input
                type="text"
                value={cPhone}
                onChange={e => setCPhone(e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Job Title</label>
              <input
                type="text"
                value={cJobTitle}
                onChange={e => setCJobTitle(e.target.value)}
                className="form-input"
              />
            </div>
            <div>
              <label className="form-label">Department</label>
              <input
                type="text"
                value={cDept}
                onChange={e => setCDept(e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div>
            <label className="form-label">Notes</label>
            <textarea
              value={cNotes}
              onChange={e => setCNotes(e.target.value)}
              rows={2}
              className="form-input h-auto py-2"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowAddContactModal(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={addContactMutation.isPending}
            >
              {addContactMutation.isPending ? 'Saving...' : 'Save Contact'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
