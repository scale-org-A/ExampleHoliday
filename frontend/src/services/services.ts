import api from './api';

export const authService = {
  login: (data: any): Promise<any> => api.post('/auth/login', data),
  logout: (): Promise<any> => api.post('/auth/logout'),
  register: (data: any): Promise<any> => api.post('/auth/register', data),
  forgotPassword: (data: any): Promise<any> => api.post('/auth/forgot-password', data),
  resetPassword: (data: any): Promise<any> => api.post('/auth/reset-password', data)
};

export const userService = {
  getMe: (): Promise<any> => api.get('/profile'),
  updateProfile: (data: any): Promise<any> => api.put('/profile', data),
  changePassword: (data: any): Promise<any> => api.put('/profile/change-password', data),
  
  listUsers: (params?: any): Promise<any> => api.get('/users', { params }),
  getUser: (id: number): Promise<any> => api.get(`/users/${id}`),
  createUser: (data: any): Promise<any> => api.post('/users', data),
  updateUser: (id: number, data: any): Promise<any> => api.put(`/users/${id}`, data),
  deleteUser: (id: number): Promise<any> => api.delete(`/users/${id}`),
  lockUser: (id: number, lock: boolean): Promise<any> => api.put(`/users/${id}/lock`, null, { params: { lock } }),
  assignRoles: (id: number, data: any): Promise<any> => api.put(`/users/${id}/roles`, data)
};

export const roleService = {
  listRoles: (): Promise<any> => api.get('/roles'),
  getRole: (id: number): Promise<any> => api.get(`/roles/${id}`),
  createRole: (data: any): Promise<any> => api.post('/roles', data),
  updateRole: (id: number, data: any): Promise<any> => api.put(`/roles/${id}`, data),
  deleteRole: (id: number): Promise<any> => api.delete(`/roles/${id}`)
};

export const leadService = {
  listLeads: (params?: any): Promise<any> => api.get('/leads', { params }),
  getLead: (id: number): Promise<any> => api.get(`/leads/${id}`),
  createLead: (data: any): Promise<any> => api.post('/leads', data),
  updateLead: (id: number, data: any): Promise<any> => api.put(`/leads/${id}`, data),
  deleteLead: (id: number): Promise<any> => api.delete(`/leads/${id}`),
  convertLead: (id: number, data: any): Promise<any> => api.post(`/leads/${id}/convert`, data)
};

export const customerService = {
  listCustomers: (params?: any): Promise<any> => api.get('/customers', { params }),
  getCustomer: (id: number): Promise<any> => api.get(`/customers/${id}`),
  createCustomer: (data: any): Promise<any> => api.post('/customers', data),
  updateCustomer: (id: number, data: any): Promise<any> => api.put(`/customers/${id}`, data),
  deleteCustomer: (id: number): Promise<any> => api.delete(`/customers/${id}`)
};

export const opportunityService = {
  listOpportunities: (params?: any): Promise<any> => api.get('/opportunities', { params }),
  getOpportunity: (id: number): Promise<any> => api.get(`/opportunities/${id}`),
  createOpportunity: (data: any): Promise<any> => api.post('/opportunities', data),
  updateOpportunity: (id: number, data: any): Promise<any> => api.put(`/opportunities/${id}`, data),
  deleteOpportunity: (id: number): Promise<any> => api.delete(`/opportunities/${id}`),
  updateOpportunityStage: (id: number, stage: string): Promise<any> => api.patch(`/opportunities/${id}/stage`, { stage })
};

export const taskService = {
  listTasks: (params?: any): Promise<any> => api.get('/tasks', { params }),
  getTask: (id: number): Promise<any> => api.get(`/tasks/${id}`),
  createTask: (data: any): Promise<any> => api.post('/tasks', data),
  updateTask: (id: number, data: any): Promise<any> => api.put(`/tasks/${id}`, data),
  deleteTask: (id: number): Promise<any> => api.delete(`/tasks/${id}`),
  updateTaskStatus: (id: number, status: string): Promise<any> => api.patch(`/tasks/${id}/status`, { status })
};

export const notificationService = {
  listNotifications: (): Promise<any> => api.get('/notifications/my'),
  getUnreadCount: (): Promise<any> => api.get('/notifications/unread-count'),
  markAsRead: (id: number): Promise<any> => api.patch(`/notifications/${id}/read`),
  markAllAsRead: (): Promise<any> => api.post('/notifications/read-all'),
  deleteNotification: (id: number): Promise<any> => api.delete(`/notifications/${id}`)
};

export const dashboardService = {
  getSummary: (): Promise<any> => api.get('/dashboard/summary')
};

export const permissionService = {
  listPermissions: (): Promise<any> => api.get('/permissions/list')
};

export const reportService = {
  getRevenueReport: (year?: number, month?: number): Promise<any> => api.get('/reports/revenue', { params: { year, month } }),
  getCustomerReport: (): Promise<any> => api.get('/reports/customers'),
  getContractReport: (): Promise<any> => api.get('/reports/contracts'),
  getEmployeeReport: (): Promise<any> => api.get('/reports/employees'),
  exportExcel: (type: string): Promise<any> => api.get('/reports/export/excel', { params: { type }, responseType: 'blob' }),
  exportPdf: (type: string): Promise<any> => api.get('/reports/export/pdf', { params: { type }, responseType: 'blob' })
};

export const contractService = {
  listContracts: (params?: any): Promise<any> => api.get('/contracts', { params }),
  getContract: (id: number): Promise<any> => api.get(`/contracts/${id}`),
  createContract: (data: any): Promise<any> => api.post('/contracts', data),
  updateContract: (id: number, data: any): Promise<any> => api.put(`/contracts/${id}`, data),
  deleteContract: (id: number): Promise<any> => api.delete(`/contracts/${id}`)
};

export const quotationService = {
  listQuotations: (params?: any): Promise<any> => api.get('/quotations', { params }),
  getQuotation: (id: number): Promise<any> => api.get(`/quotations/${id}`),
  createQuotation: (data: any): Promise<any> => api.post('/quotations', data),
  updateQuotation: (id: number, data: any): Promise<any> => api.put(`/quotations/${id}`, data),
  deleteQuotation: (id: number): Promise<any> => api.delete(`/quotations/${id}`)
};

export const departmentService = {
  listDepartments: (): Promise<any> => api.get('/departments'),
  getDepartment: (id: number): Promise<any> => api.get(`/departments/${id}`),
  createDepartment: (data: any): Promise<any> => api.post('/departments', data),
  updateDepartment: (id: number, data: any): Promise<any> => api.put(`/departments/${id}`, data),
  deleteDepartment: (id: number): Promise<any> => api.delete(`/departments/${id}`)
};

export const campaignService = {
  listCampaigns: (params?: any): Promise<any> => api.get('/campaigns', { params }),
  listActiveCampaigns: (): Promise<any> => api.get('/campaigns/active'),
  getCampaign: (id: number): Promise<any> => api.get(`/campaigns/${id}`),
  createCampaign: (data: any): Promise<any> => api.post('/campaigns', data),
  updateCampaign: (id: number, data: any): Promise<any> => api.put(`/campaigns/${id}`, data),
  deleteCampaign: (id: number): Promise<any> => api.delete(`/campaigns/${id}`)
};

export const contactService = {
  listContactsByCustomer: (customerId: number): Promise<any> => api.get(`/contacts/customer/${customerId}`),
  getContact: (id: number): Promise<any> => api.get(`/contacts/${id}`),
  createContact: (data: any): Promise<any> => api.post('/contacts', data),
  updateContact: (id: number, data: any): Promise<any> => api.put(`/contacts/${id}`, data),
  deleteContact: (id: number): Promise<any> => api.delete(`/contacts/${id}`)
};

export const paymentService = {
  listPaymentsByContract: (contractId: number, params?: any): Promise<any> => api.get(`/payments/contract/${contractId}`, { params }),
  getCompletedSum: (contractId: number): Promise<any> => api.get(`/payments/contract/${contractId}/completed-sum`),
  getPayment: (id: number): Promise<any> => api.get(`/payments/${id}`),
  createPayment: (data: any): Promise<any> => api.post('/payments', data),
  updatePayment: (id: number, data: any): Promise<any> => api.put(`/payments/${id}`, data),
  deletePayment: (id: number): Promise<any> => api.delete(`/payments/${id}`)
};

export const ticketService = {
  listTickets: (params?: any): Promise<any> => api.get('/tickets', { params }),
  listTicketsByCustomer: (customerId: number, params?: any): Promise<any> => api.get(`/tickets/customer/${customerId}`, { params }),
  getTicket: (id: number): Promise<any> => api.get(`/tickets/${id}`),
  createTicket: (data: any): Promise<any> => api.post('/tickets', data),
  updateTicket: (id: number, data: any): Promise<any> => api.put(`/tickets/${id}`, data),
  deleteTicket: (id: number): Promise<any> => api.delete(`/tickets/${id}`)
};

