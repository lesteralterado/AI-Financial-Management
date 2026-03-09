'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { formatCurrency } from '@/lib/utils';
import { FileText, Download, TrendingUp, TrendingDown, DollarSign, PieChart, BarChart3, Calendar } from 'lucide-react';

// Mock data
const monthlyData = [
  { month: 'Jan', revenue: 85000, expenses: 65000, profit: 20000 },
  { month: 'Feb', revenue: 92000, expenses: 68000, profit: 24000 },
  { month: 'Mar', revenue: 78000, expenses: 62000, profit: 16000 },
  { month: 'Apr', revenue: 105000, expenses: 75000, profit: 30000 },
  { month: 'May', revenue: 98000, expenses: 71000, profit: 27000 },
  { month: 'Jun', revenue: 112000, expenses: 78000, profit: 34000 },
];

const expenseBreakdown = [
  { category: 'Rent', amount: 15000, percentage: 19 },
  { category: 'Utilities', amount: 8000, percentage: 10 },
  { category: 'Salaries', amount: 35000, percentage: 45 },
  { category: 'Marketing', amount: 10000, percentage: 13 },
  { category: 'Supplies', amount: 6000, percentage: 8 },
  { category: 'Other', amount: 4000, percentage: 5 },
];

const reportTypes = [
  { id: 'profit_loss', name: 'Profit & Loss Statement', description: 'Overview of revenue, expenses, and profit', icon: TrendingUp },
  { id: 'balance_sheet', name: 'Balance Sheet', description: 'Assets, liabilities, and equity snapshot', icon: DollarSign },
  { id: 'cash_flow', name: 'Cash Flow Statement', description: 'Cash inflows and outflows analysis', icon: BarChart3 },
  { id: 'expense_report', name: 'Expense Report', description: 'Detailed breakdown of expenses by category', icon: PieChart },
];

const periodOptions = ['This Month', 'Last Month', 'This Quarter', 'This Year', 'Custom'];

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('This Month');

  const totalRevenue = monthlyData.reduce((sum, m) => sum + m.revenue, 0);
  const totalExpenses = monthlyData.reduce((sum, m) => sum + m.expenses, 0);
  const totalProfit = totalRevenue - totalExpenses;

  const getCategoryColor = (index: number) => {
    const colors = ['bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500', 'bg-purple-500', 'bg-gray-500'];
    return colors[index % colors.length];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">View and generate financial reports</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[180px]">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              {periodOptions.map((period) => (
                <SelectItem key={period} value={period}>
                  {period}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(totalRevenue)}</div>
            <p className="text-xs text-muted-foreground">+12.5% from last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{formatCurrency(totalExpenses)}</div>
            <p className="text-xs text-muted-foreground">+5.2% from last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{formatCurrency(totalProfit)}</div>
            <p className="text-xs text-muted-foreground">+18.3% from last period</p>
          </CardContent>
        </Card>
      </div>

      {/* Report Types */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {reportTypes.map((report) => (
          <Card key={report.id} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center gap-4 pb-2">
              <div className="rounded-lg bg-primary/10 p-2">
                <report.icon className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-base">{report.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{report.description}</p>
              <Button variant="link" className="mt-2 h-auto p-0 text-sm">
                Generate Report
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyData.map((month) => (
                <div key={month.month} className="flex items-center justify-between">
                  <div className="w-12 text-sm font-medium">{month.month}</div>
                  <div className="flex-1 mx-4">
                    <div className="flex h-6 items-center gap-1">
                      <div
                        className="bg-green-500 h-4 rounded-sm"
                        style={{ width: `${(month.revenue / 120000) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="w-24 text-right text-sm">{formatCurrency(month.revenue)}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t pt-4">
              <div className="text-sm text-muted-foreground">Total Revenue</div>
              <div className="text-lg font-bold">{formatCurrency(totalRevenue)}</div>
            </div>
          </CardContent>
        </Card>

        {/* Expense Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Expense Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {expenseBreakdown.map((expense, index) => (
                <div key={expense.category} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`h-3 w-3 rounded-full ${getCategoryColor(index)}`} />
                    <span className="text-sm font-medium">{expense.category}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${getCategoryColor(index)}`}
                        style={{ width: `${expense.percentage}%` }}
                      />
                    </div>
                    <div className="w-20 text-right text-sm">
                      {formatCurrency(expense.amount)}
                    </div>
                    <div className="w-12 text-right text-sm text-muted-foreground">
                      {expense.percentage}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t pt-4">
              <div className="text-sm text-muted-foreground">Total Expenses</div>
              <div className="text-lg font-bold">{formatCurrency(totalExpenses)}</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
