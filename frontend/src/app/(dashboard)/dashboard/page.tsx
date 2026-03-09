'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Receipt,
  PiggyBank,
  Wallet,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';

// Mock data for demonstration
const metrics = [
  {
    title: 'Total Revenue',
    value: 125000,
    change: 12,
    icon: DollarSign,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  {
    title: 'Total Expenses',
    value: 89000,
    change: 5,
    icon: Receipt,
    color: 'text-red-600',
    bgColor: 'bg-red-100',
  },
  {
    title: 'Profit',
    value: 36000,
    change: 18,
    icon: TrendingUp,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    title: 'Cash Flow',
    value: 45000,
    change: 8,
    icon: Wallet,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
];

const recentExpenses = [
  { id: '1', description: 'Office Supplies', amount: 2500, category: 'Supplies', date: '2026-03-08' },
  { id: '2', description: 'Rent Payment', amount: 15000, category: 'Rent', date: '2026-03-07' },
  { id: '3', description: 'Internet Bill', amount: 1500, category: 'Utilities', date: '2026-03-06' },
  { id: '4', description: 'Marketing Materials', amount: 5000, category: 'Marketing', date: '2026-03-05' },
  { id: '5', description: 'Software License', amount: 3000, category: 'Software', date: '2026-03-04' },
];

const aiInsights = [
  {
    id: '1',
    type: 'warning',
    title: 'High Utility Costs',
    description: 'Your utilities expenses are 15% higher than last month. Consider switching to energy-efficient equipment.',
  },
  {
    id: '2',
    type: 'opportunity',
    title: 'Save on Supplies',
    description: 'Save approximately ₱1,000 by switching to a bulk supplier for office supplies.',
  },
  {
    id: '3',
    type: 'info',
    title: 'Rent Due Soon',
    description: 'Your rent payment of ₱15,000 is due in 3 days.',
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your financial overview.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/expenses">
            <Button>Add Expense</Button>
          </Link>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <div className={`rounded-full p-2 ${metric.bgColor}`}>
                <metric.icon className={`h-4 w-4 ${metric.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(metric.value)}</div>
              <p className="flex items-center text-xs text-muted-foreground">
                {metric.change > 0 ? (
                  <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                ) : (
                  <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
                )}
                <span className={metric.change > 0 ? 'text-green-500' : 'text-red-500'}>
                  {Math.abs(metric.change)}%
                </span>
                <span className="ml-1">from last month</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts and Tables */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Revenue Chart Placeholder */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Revenue vs Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <TrendingUp className="mx-auto h-12 w-12 opacity-50" />
                <p className="mt-2">Chart visualization will appear here</p>
                <p className="text-sm">Connect to your data to see trends</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Insights */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {aiInsights.map((insight) => (
                <div
                  key={insight.id}
                  className={`rounded-lg border p-3 ${
                    insight.type === 'warning'
                      ? 'border-yellow-200 bg-yellow-50'
                      : insight.type === 'opportunity'
                      ? 'border-green-200 bg-green-50'
                      : 'border-blue-200 bg-blue-50'
                  }`}
                >
                  <p className="font-medium text-sm">{insight.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{insight.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Expenses */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Expenses</CardTitle>
            <Link href="/dashboard/expenses">
              <Button variant="ghost" size="sm">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentExpenses.map((expense) => (
                <div
                  key={expense.id}
                  className="flex items-center justify-between border-b pb-3 last:border-0"
                >
                  <div>
                    <p className="font-medium">{expense.description}</p>
                    <p className="text-sm text-muted-foreground">
                      {expense.category} • {expense.date}
                    </p>
                  </div>
                  <span className="font-semibold">{formatCurrency(expense.amount)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Link href="/dashboard/expenses">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                  <Receipt className="h-5 w-5" />
                  <span>Add Expense</span>
                </Button>
              </Link>
              <Link href="/dashboard/invoices">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                  <DollarSign className="h-5 w-5" />
                  <span>Create Invoice</span>
                </Button>
              </Link>
              <Link href="/dashboard/budgets">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                  <PiggyBank className="h-5 w-5" />
                  <span>Set Budget</span>
                </Button>
              </Link>
              <Link href="/dashboard/ai">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                  <Sparkles className="h-5 w-5" />
                  <span>AI Assistant</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
