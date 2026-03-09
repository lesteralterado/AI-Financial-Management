'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Plus, Search, TrendingUp, TrendingDown, AlertTriangle, Download, Edit, Trash2 } from 'lucide-react';

// Mock data
const budgets = [
  { id: '1', category: 'Rent', period: 'March 2026', allocated: 15000, spent: 15000, remaining: 0, status: 'on_track' },
  { id: '2', category: 'Utilities', period: 'March 2026', allocated: 5000, spent: 4500, remaining: 500, status: 'on_track' },
  { id: '3', category: 'Supplies', period: 'March 2026', allocated: 3000, spent: 2800, remaining: 200, status: 'on_track' },
  { id: '4', category: 'Marketing', period: 'March 2026', allocated: 10000, spent: 12500, remaining: -2500, status: 'over_budget' },
  { id: '5', category: 'Software', period: 'March 2026', allocated: 5000, spent: 3000, remaining: 2000, status: 'under_budget' },
  { id: '6', category: 'Travel', period: 'March 2026', allocated: 8000, spent: 7200, remaining: 800, status: 'on_track' },
  { id: '7', category: 'Services', period: 'March 2026', allocated: 6000, spent: 5800, remaining: 200, status: 'on_track' },
  { id: '8', category: 'Equipment', period: 'March 2026', allocated: 10000, spent: 8000, remaining: 2000, status: 'on_track' },
];

const periodOptions = ['All', 'March 2026', 'February 2026', 'January 2026'];

export default function BudgetsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('All');

  const filteredBudgets = budgets.filter((budget) => {
    const matchesSearch = budget.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPeriod = selectedPeriod === 'All' || budget.period === selectedPeriod;
    return matchesSearch && matchesPeriod;
  });

  const totalAllocated = filteredBudgets.reduce((sum, budget) => sum + budget.allocated, 0);
  const totalSpent = filteredBudgets.reduce((sum, budget) => sum + budget.spent, 0);
  const totalRemaining = totalAllocated - totalSpent;
  const overBudgetCount = budgets.filter(b => b.status === 'over_budget').length;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'on_track': return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'over_budget': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'under_budget': return <TrendingDown className="h-4 w-4 text-blue-600" />;
      default: return null;
    }
  };

  const getProgressColor = (spent: number, allocated: number) => {
    const percentage = (spent / allocated) * 100;
    if (percentage >= 100) return 'bg-red-500';
    if (percentage >= 80) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Budgets</h1>
          <p className="text-muted-foreground">Manage and track your budgets</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Budget
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Allocated</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalAllocated)}</div>
            <p className="text-xs text-muted-foreground">{budgets.length} budgets</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalSpent)}</div>
            <p className="text-xs text-muted-foreground">
              {((totalSpent / totalAllocated) * 100).toFixed(1)}% of budget
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Remaining</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalRemaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(totalRemaining)}
            </div>
            <p className="text-xs text-muted-foreground">
              {totalRemaining >= 0 ? 'Under budget' : 'Over budget'}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Over Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overBudgetCount}</div>
            <p className="text-xs text-muted-foreground">Categories</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search budgets..."
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                {periodOptions.map((period) => (
                  <SelectItem key={period} value={period}>
                    {period}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Budgets Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Budgets</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Allocated</TableHead>
                <TableHead>Spent</TableHead>
                <TableHead>Remaining</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBudgets.map((budget) => (
                <TableRow key={budget.id}>
                  <TableCell className="font-medium">{budget.category}</TableCell>
                  <TableCell>{budget.period}</TableCell>
                  <TableCell>{formatCurrency(budget.allocated)}</TableCell>
                  <TableCell>{formatCurrency(budget.spent)}</TableCell>
                  <TableCell className={budget.remaining < 0 ? 'text-red-600 font-medium' : ''}>
                    {formatCurrency(budget.remaining)}
                  </TableCell>
                  <TableCell>
                    <div className="w-full max-w-[150px]">
                      <div className="h-2 w-full rounded-full bg-gray-200">
                        <div
                          className={`h-2 rounded-full ${getProgressColor(budget.spent, budget.allocated)}`}
                          style={{ width: `${Math.min((budget.spent / budget.allocated) * 100, 100)}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {((budget.spent / budget.allocated) * 100).toFixed(0)}%
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(budget.status)}
                      <span className={`text-sm capitalize ${
                        budget.status === 'over_budget' ? 'text-red-600' : 
                        budget.status === 'under_budget' ? 'text-blue-600' : 'text-green-600'
                      }`}>
                        {budget.status.replace('_', ' ')}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
