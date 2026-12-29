export interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  departmentId?: number;
  departmentName?: string;
  status: 'ACTIVE' | 'LOCKED' | 'INACTIVE';
  failedAttempts: number;
  lockedUntil?: string;
  roles: string[];
  createdAt?: string;
}

export interface Role {
  id: number;
  name: string;
  description?: string;
  permissions: string[];
}

export interface Lead {
  id: number;
  title: string;
  firstName: string;
  lastName: string;
  company?: string;
  email: string;
  phone: string;
  status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'UNQUALIFIED' | 'CONVERTED';
  source?: string;
  campaignId?: number;
  assignedToId?: number;
  createdAt?: string;
}

export interface Customer {
  id: number;
  name: string;
  company: string;
  address?: string;
  email: string;
  phone: string;
  status: 'NEW' | 'ACTIVE' | 'INACTIVE' | 'BLOCKED';
  source?: string;
  assignedToId?: number;
  assignedToName?: string;
  createdAt?: string;
}

export interface Opportunity {
  id: number;
  customerId: number;
  customerName?: string;
  leadId?: number;
  name: string;
  stage: 'PROSPECTING' | 'QUALIFICATION' | 'PROPOSAL' | 'NEGOTIATION' | 'CLOSED_WON' | 'CLOSED_LOST';
  probability: number;
  amount: number;
  closeDate?: string;
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  dueDate: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'DEFERRED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  assignedTo?: {
    id: number;
    username: string;
    fullName: string;
  };
  customerId?: number;
  customerName?: string;
  leadId?: number;
  opportunityId?: number;
}

export interface Department {
  id: number;
  name: string;
  description?: string;
  parent?: {
    id: number;
    name: string;
  };
  createdAt?: string;
}

export interface Campaign {
  id: number;
  name: string;
  type: string;
  status: string;
  budget?: number;
  expectedRevenue?: number;
  actualCost?: number;
  startDate?: string;
  endDate?: string;
  description?: string;
  createdAt?: string;
}

export interface Contact {
  id: number;
  customerId: number;
  customerName?: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email?: string;
  phone?: string;
  jobTitle?: string;
  department?: string;
  notes?: string;
  createdAt?: string;
}

export interface Payment {
  id: number;
  contractId: number;
  contractNumber?: string;
  paymentNumber: string;
  amount: number;
  paymentDate: string;
  paymentMethod: string;
  status: string;
  notes?: string;
  createdAt?: string;
}

export interface Ticket {
  id: number;
  customerId: number;
  customerName?: string;
  contactId?: number;
  contactName?: string;
  assignedToId?: number;
  assignedToName?: string;
  ticketNumber: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  createdAt?: string;
}

export interface Contract {
  id: number;
  contractNumber: string;
  title: string;
  status: string;
  value?: number;
  startDate?: string;
  endDate?: string;
  signedDate?: string;
  notes?: string;
  customerId: number;
  customerName?: string;
  quotationId?: number;
  ownerId?: number;
  ownerName?: string;
  createdAt?: string;
}

export interface Quotation {
  id: number;
  quotationNumber: string;
  title: string;
  status: string;
  totalAmount?: number;
  discountAmount?: number;
  taxAmount?: number;
  finalAmount?: number;
  validUntil?: string;
  notes?: string;
  customerId: number;
  customerName?: string;
  opportunityId?: number;
  ownerId?: number;
  ownerName?: string;
  items?: QuotationItem[];
  createdAt?: string;
}

export interface QuotationItem {
  id: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  discount?: number;
  totalPrice: number;
}

