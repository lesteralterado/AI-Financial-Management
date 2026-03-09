import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { signIn, signOut, useSession } from 'next-auth/react';
import type { User, Organization, Category, Expense, Invoice, Budget, DashboardMetrics, CostSavingRecommendation, AIInsight } from '@/types';

interface AuthState {
  user: User | null;
  organization: Organization | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, organization: Organization, token: string) => void;
  setAuthFromSession: (user: User, organization: Organization) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      organization: null,
      token: null,
      isAuthenticated: false,
      setAuth: (user, organization, token) => {
        localStorage.setItem('token', token);
        set({ user, organization, token, isAuthenticated: true });
      },
      setAuthFromSession: (user, organization) => {
        set({ user, organization, token: 'session-based', isAuthenticated: true });
      },
      logout: () => {
        localStorage.removeItem('token');
        signOut({ callbackUrl: '/login' });
        set({ user: null, organization: null, token: null, isAuthenticated: false });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ token: state.token }),
    }
  )
);

interface ExpenseState {
  expenses: Expense[];
  categories: Category[];
  isLoading: boolean;
  setExpenses: (expenses: Expense[]) => void;
  setCategories: (categories: Category[]) => void;
  setLoading: (loading: boolean) => void;
  addExpense: (expense: Expense) => void;
  updateExpense: (id: string, expense: Partial<Expense>) => void;
  removeExpense: (id: string) => void;
}

export const useExpenseStore = create<ExpenseState>((set) => ({
  expenses: [],
  categories: [],
  isLoading: false,
  setExpenses: (expenses) => set({ expenses }),
  setCategories: (categories) => set({ categories }),
  setLoading: (isLoading) => set({ isLoading }),
  addExpense: (expense) => set((state) => ({ expenses: [expense, ...state.expenses] })),
  updateExpense: (id, updated) =>
    set((state) => ({
      expenses: state.expenses.map((e) => (e.id === id ? { ...e, ...updated } : e)),
    })),
  removeExpense: (id) =>
    set((state) => ({
      expenses: state.expenses.filter((e) => e.id !== id),
    })),
}));

interface InvoiceState {
  invoices: Invoice[];
  isLoading: boolean;
  setInvoices: (invoices: Invoice[]) => void;
  setLoading: (loading: boolean) => void;
  addInvoice: (invoice: Invoice) => void;
  updateInvoice: (id: string, invoice: Partial<Invoice>) => void;
  removeInvoice: (id: string) => void;
}

export const useInvoiceStore = create<InvoiceState>((set) => ({
  invoices: [],
  isLoading: false,
  setInvoices: (invoices) => set({ invoices }),
  setLoading: (isLoading) => set({ isLoading }),
  addInvoice: (invoice) => set((state) => ({ invoices: [invoice, ...state.invoices] })),
  updateInvoice: (id, updated) =>
    set((state) => ({
      invoices: state.invoices.map((i) => (i.id === id ? { ...i, ...updated } : i)),
    })),
  removeInvoice: (id) =>
    set((state) => ({
      invoices: state.invoices.filter((i) => i.id !== id),
    })),
}));

interface BudgetState {
  budgets: Budget[];
  isLoading: boolean;
  setBudgets: (budgets: Budget[]) => void;
  setLoading: (loading: boolean) => void;
  addBudget: (budget: Budget) => void;
  updateBudget: (id: string, budget: Partial<Budget>) => void;
  removeBudget: (id: string) => void;
}

export const useBudgetStore = create<BudgetState>((set) => ({
  budgets: [],
  isLoading: false,
  setBudgets: (budgets) => set({ budgets }),
  setLoading: (isLoading) => set({ isLoading }),
  addBudget: (budget) => set((state) => ({ budgets: [budget, ...state.budgets] })),
  updateBudget: (id, updated) =>
    set((state) => ({
      budgets: state.budgets.map((b) => (b.id === id ? { ...b, ...updated } : b)),
    })),
  removeBudget: (id) =>
    set((state) => ({
      budgets: state.budgets.filter((b) => b.id !== id),
    })),
}));

interface DashboardState {
  metrics: DashboardMetrics | null;
  recentExpenses: Expense[];
  costSavings: CostSavingRecommendation[];
  aiInsights: AIInsight[];
  isLoading: boolean;
  setMetrics: (metrics: DashboardMetrics) => void;
  setRecentExpenses: (expenses: Expense[]) => void;
  setCostSavings: (savings: CostSavingRecommendation[]) => void;
  setAIInsights: (insights: AIInsight[]) => void;
  setLoading: (loading: boolean) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  metrics: null,
  recentExpenses: [],
  costSavings: [],
  aiInsights: [],
  isLoading: false,
  setMetrics: (metrics) => set({ metrics }),
  setRecentExpenses: (recentExpenses) => set({ recentExpenses }),
  setCostSavings: (costSavings) => set({ costSavings }),
  setAIInsights: (aiInsights) => set({ aiInsights }),
  setLoading: (isLoading) => set({ isLoading }),
}));

interface UIState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
