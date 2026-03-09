const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
}

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, headers = {} } = options;

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  
  const config: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...token && { Authorization: `Bearer ${token}` },
      ...headers,
    },
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new ApiError(response.status, error.message);
  }

  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}

export const api = {
  // Auth
  login: (email: string, password: string) =>
    request<{ token: string; user: unknown }>('/auth/login', { method: 'POST', body: { email, password } }),
  
  register: (data: { email: string; password: string; firstName: string; lastName: string; organizationName: string }) =>
    request<{ token: string; user: unknown }>('/auth/register', { method: 'POST', body: data }),
  
  getMe: () => request<{ user: unknown }>('/auth/me'),

  // Expenses
  getExpenses: (params?: { page?: number; limit?: number; category?: string; search?: string; startDate?: string; endDate?: string }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.append(key, String(value));
      });
    }
    const query = searchParams.toString();
    return request<{ data: unknown[]; total: number }>(`/expenses${query ? `?${query}` : ''}`);
  },
  
  getExpense: (id: string) => request<{ data: unknown }>(`/expenses/${id}`),
  
  createExpense: (data: unknown) => request<{ data: unknown }>('/expenses', { method: 'POST', body: data }),
  
  updateExpense: (id: string, data: unknown) => request<{ data: unknown }>(`/expenses/${id}`, { method: 'PATCH', body: data }),
  
  deleteExpense: (id: string) => request<{ data: unknown }>(`/expenses/${id}`, { method: 'DELETE' }),

  // Categories
  getCategories: () => request<{ data: unknown[] }>('/categories'),
  
  createCategory: (data: unknown) => request<{ data: unknown }>('/categories', { method: 'POST', body: data }),
  
  updateCategory: (id: string, data: unknown) => request<{ data: unknown }>(`/categories/${id}`, { method: 'PATCH', body: data }),
  
  deleteCategory: (id: string) => request<{ data: unknown }>(`/categories/${id}`, { method: 'DELETE' }),

  // Invoices
  getInvoices: (params?: { page?: number; limit?: number; status?: string }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.append(key, String(value));
      });
    }
    const query = searchParams.toString();
    return request<{ data: unknown[]; total: number }>(`/invoices${query ? `?${query}` : ''}`);
  },
  
  getInvoice: (id: string) => request<{ data: unknown }>(`/invoices/${id}`),
  
  createInvoice: (data: unknown) => request<{ data: unknown }>('/invoices', { method: 'POST', body: data }),
  
  updateInvoice: (id: string, data: unknown) => request<{ data: unknown }>(`/invoices/${id}`, { method: 'PATCH', body: data }),
  
  deleteInvoice: (id: string) => request<{ data: unknown }>(`/invoices/${id}`, { method: 'DELETE' }),
  
  sendInvoice: (id: string) => request<{ data: unknown }>(`/invoices/${id}/send`, { method: 'POST' }),
  
  markInvoicePaid: (id: string) => request<{ data: unknown }>(`/invoices/${id}/mark-paid`, { method: 'POST' }),

  // Clients
  getClients: () => request<{ data: unknown[] }>('/clients'),
  
  createClient: (data: unknown) => request<{ data: unknown }>('/clients', { method: 'POST', body: data }),
  
  updateClient: (id: string, data: unknown) => request<{ data: unknown }>(`/clients/${id}`, { method: 'PATCH', body: data }),
  
  deleteClient: (id: string) => request<{ data: unknown }>(`/clients/${id}`, { method: 'DELETE' }),

  // Budgets
  getBudgets: () => request<{ data: unknown[] }>('/budgets'),
  
  getBudget: (id: string) => request<{ data: unknown }>(`/budgets/${id}`),
  
  createBudget: (data: unknown) => request<{ data: unknown }>('/budgets', { method: 'POST', body: data }),
  
  updateBudget: (id: string, data: unknown) => request<{ data: unknown }>(`/budgets/${id}`, { method: 'PATCH', body: data }),
  
  deleteBudget: (id: string) => request<{ data: unknown }>(`/budgets/${id}`, { method: 'DELETE' }),
  
  getBudgetActual: (id: string) => request<{ data: unknown }>(`/budgets/${id}/actual`),

  // Dashboard
  getDashboardMetrics: () => request<{ data: unknown }>('/dashboard/metrics'),
  
  getRecentExpenses: () => request<{ data: unknown[] }>('/dashboard/recent-expenses'),
  
  getExpenseChartData: (period: string) => request<{ data: unknown[] }>(`/dashboard/expense-chart?period=${period}`),
  
  getRevenueChartData: (period: string) => request<{ data: unknown[] }>(`/dashboard/revenue-chart?period=${period}`),

  // AI Features
  getAIInsights: () => request<{ data: unknown[] }>('/ai/insights'),
  
  getCostSavingRecommendations: () => request<{ data: unknown[] }>('/ai/cost-saving'),
  
  getAICategorization: (description: string) => request<{ data: unknown }>('/ai/categorize', { method: 'POST', body: { description } }),
  
  getAIChat: (message: string, context?: unknown) => request<{ data: unknown }>('/ai/chat', { method: 'POST', body: { message, context } }),

  // Reports
  getProfitLoss: (startDate: string, endDate: string) => 
    request<{ data: unknown }>(`/reports/profit-loss?startDate=${startDate}&endDate=${endDate}`),
  
  getCashFlow: (startDate: string, endDate: string) => 
    request<{ data: unknown }>(`/reports/cash-flow?startDate=${startDate}&endDate=${endDate}`),
  
  getExpenseBreakdown: (startDate: string, endDate: string) => 
    request<{ data: unknown }>(`/reports/expenses?startDate=${startDate}&endDate=${endDate}`),

  // Users
  getUsers: () => request<{ data: unknown[] }>('/users'),
  
  createUser: (data: unknown) => request<{ data: unknown }>('/users', { method: 'POST', body: data }),
  
  updateUser: (id: string, data: unknown) => request<{ data: unknown }>(`/users/${id}`, { method: 'PATCH', body: data }),
  
  deleteUser: (id: string) => request<{ data: unknown }>(`/users/${id}`, { method: 'DELETE' }),

  // Organization
  getOrganization: () => request<{ data: unknown }>('/organizations'),
  
  updateOrganization: (data: unknown) => request<{ data: unknown }>('/organizations', { method: 'PATCH', body: data }),
};

export { ApiError };
