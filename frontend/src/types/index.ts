export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'manager' | 'employee';
  organizationId: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  plan: 'free' | 'starter' | 'professional' | 'enterprise';
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  type: 'income' | 'expense';
  icon?: string;
  color: string;
  isDefault: boolean;
  organizationId: string;
}

export interface Expense {
  id: string;
  organizationId: string;
  userId: string;
  amount: number;
  currency: string;
  category: Category;
  categoryId: string;
  description: string;
  date: string;
  receipt?: string;
  status: 'pending' | 'approved' | 'rejected';
  aiCategory?: string;
  aiConfidence?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Invoice {
  id: string;
  organizationId: string;
  clientId: string;
  client?: Client;
  invoiceNumber: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  issueDate: string;
  dueDate: string;
  subtotal: number;
  tax: number;
  total: number;
  lineItems: InvoiceLineItem[];
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface Client {
  id: string;
  organizationId: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Budget {
  id: string;
  organizationId: string;
  categoryId: string;
  category?: Category;
  amount: number;
  period: 'monthly' | 'quarterly' | 'annual';
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardMetrics {
  totalRevenue: number;
  totalExpenses: number;
  profit: number;
  cashFlow: number;
  revenueChange: number;
  expensesChange: number;
  profitChange: number;
  cashFlowChange: number;
}

export interface CostSavingRecommendation {
  id: string;
  category: string;
  currentSpending: number;
  potentialSavings: number;
  recommendation: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'implemented' | 'dismissed';
}

export interface AIInsight {
  id: string;
  type: 'warning' | 'opportunity' | 'info';
  title: string;
  description: string;
  createdAt: string;
}

export interface ChartData {
  name: string;
  value: number;
  color?: string;
}

export interface TimeSeriesData {
  date: string;
  value: number;
  category?: string;
}

export interface SavingsGoal {
  id: string;
  organizationId: string;
  userId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  frequency: 'daily' | 'weekends';
  dailySalary: number;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SavingsCalculation {
  remainingAmount: number;
  daysRemaining: number;
  weekendsRemaining: number;
  dailySavingsRequired: number;
  weekendSavingsRequired: number;
  progress: number;
  isRealistic: boolean;
}

// NextAuth Session Types
export interface NextAuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'manager' | 'employee';
  organizationId: string;
  avatar?: string;
}

export interface NextAuthOrganization {
  id: string;
  name: string;
  slug: string;
  plan: 'free' | 'starter' | 'professional' | 'enterprise';
}

export interface Session {
  user: NextAuthUser;
  organization: NextAuthOrganization;
}
