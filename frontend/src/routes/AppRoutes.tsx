import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import MainLayout from '../layouts/MainLayout'

// Existing core pages
import Login from '../pages/Login'
import Register from '../pages/Register'
import ForgotPassword from '../pages/ForgotPassword'
import ResetPassword from '../pages/ResetPassword'
import Dashboard from '../pages/Dashboard'
import UserProfile from '../pages/UserProfile'
import UserList from '../pages/UserList'
import RoleList from '../pages/RoleList'
import CustomerList from '../pages/CustomerList'
import CustomerDetail from '../pages/CustomerDetail'
import LeadList from '../pages/LeadList'
import LeadDetail from '../pages/LeadDetail'
import OpportunityKanban from '../pages/OpportunityKanban'
import TaskList from '../pages/TaskList'
import Report from '../pages/Report'
import SystemSettings from '../pages/SystemSettings'
import Error403 from '../pages/Error403'
import Error404 from '../pages/Error404'

// New sub-pages added during audit
import CreateUser from '../pages/CreateUser'
import EditUser from '../pages/EditUser'
import UserDetail from '../pages/UserDetail'
import CreateCustomer from '../pages/CreateCustomer'
import EditCustomer from '../pages/EditCustomer'
import CreateLead from '../pages/CreateLead'
import EditLead from '../pages/EditLead'
import CreateOpportunity from '../pages/CreateOpportunity'
import EditOpportunity from '../pages/EditOpportunity'
import OpportunityDetail from '../pages/OpportunityDetail'

// Core enterprise modules
import QuotationList from '../pages/QuotationList'
import CreateQuotation from '../pages/CreateQuotation'
import QuotationDetail from '../pages/QuotationDetail'
import ContractList from '../pages/ContractList'
import CreateContract from '../pages/CreateContract'
import ContractDetail from '../pages/ContractDetail'
import TicketList from '../pages/TicketList'
import CreateTicket from '../pages/CreateTicket'
import TicketDetail from '../pages/TicketDetail'
import CampaignList from '../pages/CampaignList'
import CreateCampaign from '../pages/CreateCampaign'
import CampaignDetail from '../pages/CampaignDetail'
import DepartmentList from '../pages/DepartmentList'

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) {
  const { isAuthenticated, user } = useAuthStore()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && user && user.roles) {
    const hasRole = user.roles.some((r: any) => {
      const roleName = typeof r === 'string' ? r : (r?.name || r?.code || '')
      const cleanRole = roleName.replace(/^ROLE_/, '')
      return allowedRoles.includes(cleanRole) || allowedRoles.includes(roleName)
    })
    if (!hasRole) {
      return <Navigate to="/403" replace />
    }
  }

  return <>{children}</>
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore()

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />
      <Route path="/reset-password" element={<PublicRoute><ResetPassword /></PublicRoute>} />

      {/* Main Structural Layout Routes */}
      <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="profile" element={<UserProfile />} />
        
        {/* User management (Admin & Manager) */}
        <Route path="users" element={<ProtectedRoute allowedRoles={['ADMIN', 'MANAGER']}><UserList /></ProtectedRoute>} />
        <Route path="users/create" element={<ProtectedRoute allowedRoles={['ADMIN', 'MANAGER']}><CreateUser /></ProtectedRoute>} />
        <Route path="users/:id" element={<ProtectedRoute allowedRoles={['ADMIN', 'MANAGER']}><UserDetail /></ProtectedRoute>} />
        <Route path="users/:id/edit" element={<ProtectedRoute allowedRoles={['ADMIN', 'MANAGER']}><EditUser /></ProtectedRoute>} />
        
        {/* Roles & configurations (Admin & Manager) */}
        <Route path="roles" element={<ProtectedRoute allowedRoles={['ADMIN', 'MANAGER']}><RoleList /></ProtectedRoute>} />
        <Route path="settings" element={<ProtectedRoute allowedRoles={['ADMIN']}><SystemSettings /></ProtectedRoute>} />
        
        {/* Customer records (All roles) */}
        <Route path="customers" element={<CustomerList />} />
        <Route path="customers/create" element={<ProtectedRoute allowedRoles={['MANAGER', 'SALES', 'SUPPORT']}><CreateCustomer /></ProtectedRoute>} />
        <Route path="customers/:id" element={<CustomerDetail />} />
        <Route path="customers/:id/edit" element={<ProtectedRoute allowedRoles={['MANAGER', 'SALES', 'SUPPORT']}><EditCustomer /></ProtectedRoute>} />
        
        {/* Lead management */}
        <Route path="leads" element={<LeadList />} />
        <Route path="leads/create" element={<ProtectedRoute allowedRoles={['MANAGER', 'SALES', 'MARKETING']}><CreateLead /></ProtectedRoute>} />
        <Route path="leads/:id" element={<LeadDetail />} />
        <Route path="leads/:id/edit" element={<ProtectedRoute allowedRoles={['MANAGER', 'SALES', 'MARKETING']}><EditLead /></ProtectedRoute>} />
        
        {/* Opportunity pipelines */}
        <Route path="opportunities" element={<OpportunityKanban />} />
        <Route path="opportunities/create" element={<CreateOpportunity />} />
        <Route path="opportunities/:id" element={<OpportunityDetail />} />
        <Route path="opportunities/:id/edit" element={<EditOpportunity />} />
        
        {/* Sales Quotations */}
        <Route path="quotations" element={<QuotationList />} />
        <Route path="quotations/create" element={<CreateQuotation />} />
        <Route path="quotations/:id" element={<QuotationDetail />} />

        {/* Client Contracts */}
        <Route path="contracts" element={<ContractList />} />
        <Route path="contracts/create" element={<CreateContract />} />
        <Route path="contracts/:id" element={<ContractDetail />} />

        {/* Support Tickets */}
        <Route path="tickets" element={<TicketList />} />
        <Route path="tickets/create" element={<CreateTicket />} />
        <Route path="tickets/:id" element={<TicketDetail />} />

        {/* Campaigns */}
        <Route path="campaigns" element={<CampaignList />} />
        <Route path="campaigns/create" element={<CreateCampaign />} />
        <Route path="campaigns/:id" element={<CampaignDetail />} />

        {/* Departments (Manager/Admin Only) */}
        <Route path="departments" element={<ProtectedRoute allowedRoles={['ADMIN', 'MANAGER']}><DepartmentList /></ProtectedRoute>} />

        {/* Common general items */}
        <Route path="tasks" element={<TaskList />} />
        <Route path="reports" element={<Report />} />
        
        <Route path="403" element={<Error403 />} />
      </Route>

      <Route path="*" element={<Error404 />} />
    </Routes>
  )
}
