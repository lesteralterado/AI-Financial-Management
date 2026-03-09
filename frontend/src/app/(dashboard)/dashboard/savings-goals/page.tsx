'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatCurrency, formatDate } from '@/lib/utils';
import { SavingsGoal, SavingsCalculation } from '@/types';
import {
  Target,
  Plus,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Trash2,
  Edit2,
} from 'lucide-react';

// Mock data for demonstration
const mockGoals: SavingsGoal[] = [
  {
    id: '1',
    organizationId: 'org-1',
    userId: 'user-1',
    name: 'Buy New Laptop',
    targetAmount: 50000,
    currentAmount: 10000,
    targetDate: '2026-12-31',
    frequency: 'daily',
    dailySalary: 1000,
    isCompleted: false,
    createdAt: '2026-01-01',
    updatedAt: '2026-03-08',
  },
  {
    id: '2',
    organizationId: 'org-1',
    userId: 'user-1',
    name: 'Emergency Fund',
    targetAmount: 30000,
    currentAmount: 15000,
    targetDate: '2026-06-30',
    frequency: 'weekends',
    dailySalary: 1000,
    isCompleted: false,
    createdAt: '2026-01-15',
    updatedAt: '2026-03-08',
  },
  {
    id: '3',
    organizationId: 'org-1',
    userId: 'user-1',
    name: 'Vacation to Japan',
    targetAmount: 80000,
    currentAmount: 80000,
    targetDate: '2026-04-01',
    frequency: 'daily',
    dailySalary: 1000,
    isCompleted: true,
    createdAt: '2025-12-01',
    updatedAt: '2026-03-08',
  },
];

// Calculate savings
function calculateSavings(
  targetAmount: number,
  currentAmount: number,
  targetDate: string,
  frequency: 'daily' | 'weekends',
  dailySalary: number
): SavingsCalculation {
  const today = new Date();
  const target = new Date(targetDate);
  const diffTime = target.getTime() - today.getTime();
  const daysRemaining = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  // Calculate weekends remaining
  let weekendsRemaining = 0;
  const currentDate = new Date(today);
  while (currentDate <= target) {
    const dayOfWeek = currentDate.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      weekendsRemaining++;
    }
    currentDate.setDate(currentDate.getDate() + 1);
  }

  const remainingAmount = targetAmount - currentAmount;
  const dailySavingsRequired = daysRemaining > 0 ? remainingAmount / daysRemaining : remainingAmount;
  const weekendSavingsRequired = weekendsRemaining > 0 ? remainingAmount / weekendsRemaining : remainingAmount;
  const progress = targetAmount > 0 ? (currentAmount / targetAmount) * 100 : 0;

  return {
    remainingAmount,
    daysRemaining,
    weekendsRemaining,
    dailySavingsRequired,
    weekendSavingsRequired,
    progress: Math.min(100, progress),
    isRealistic: frequency === 'daily' ? dailySavingsRequired <= dailySalary : weekendSavingsRequired <= dailySalary * 2,
  };
}

export default function SavingsGoalsPage() {
  const [goals, setGoals] = useState<SavingsGoal[]>(mockGoals);
  const [showForm, setShowForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState<SavingsGoal | null>(null);
  const [dailySalary, setDailySalary] = useState(1000);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    targetAmount: '',
    currentAmount: '0',
    targetDate: '',
    frequency: 'daily' as 'daily' | 'weekends',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newGoal: SavingsGoal = {
      id: editingGoal?.id || Date.now().toString(),
      organizationId: 'org-1',
      userId: 'user-1',
      name: formData.name,
      targetAmount: parseFloat(formData.targetAmount),
      currentAmount: parseFloat(formData.currentAmount),
      targetDate: formData.targetDate,
      frequency: formData.frequency,
      dailySalary: dailySalary,
      isCompleted: parseFloat(formData.currentAmount) >= parseFloat(formData.targetAmount),
      createdAt: editingGoal?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (editingGoal) {
      setGoals(goals.map(g => g.id === editingGoal.id ? newGoal : g));
    } else {
      setGoals([...goals, newGoal]);
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      targetAmount: '',
      currentAmount: '0',
      targetDate: '',
      frequency: 'daily',
    });
    setShowForm(false);
    setEditingGoal(null);
  };

  const handleEdit = (goal: SavingsGoal) => {
    setFormData({
      name: goal.name,
      targetAmount: goal.targetAmount.toString(),
      currentAmount: goal.currentAmount.toString(),
      targetDate: goal.targetDate,
      frequency: goal.frequency,
    });
    setEditingGoal(goal);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  const handleAddSavings = (goalId: string, amount: number) => {
    setGoals(goals.map(g => {
      if (g.id === goalId) {
        const newAmount = g.currentAmount + amount;
        return {
          ...g,
          currentAmount: newAmount,
          isCompleted: newAmount >= g.targetAmount,
          updatedAt: new Date().toISOString(),
        };
      }
      return g;
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Savings Goals</h1>
          <p className="text-muted-foreground">Plan and track your savings for big purchases</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowForm(true)}>
            <Plus className="mr-2 h-4 w-4" />
            New Goal
          </Button>
        </div>
      </div>

      {/* Daily Salary Input */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            My Daily Salary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex-1 max-w-xs">
              <Input
                type="number"
                value={dailySalary}
                onChange={(e) => setDailySalary(parseFloat(e.target.value) || 0)}
                placeholder="Enter your daily salary"
              />
            </div>
            <span className="text-muted-foreground">
              This helps us calculate if your goals are realistic
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Create/Edit Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingGoal ? 'Edit Goal' : 'Create New Savings Goal'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="name">Goal Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Buy New Laptop"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="targetAmount">Target Amount</Label>
                  <Input
                    id="targetAmount"
                    type="number"
                    value={formData.targetAmount}
                    onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                    placeholder="50000"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="currentAmount">Current Savings</Label>
                  <Input
                    id="currentAmount"
                    type="number"
                    value={formData.currentAmount}
                    onChange={(e) => setFormData({ ...formData, currentAmount: e.target.value })}
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="targetDate">Target Date</Label>
                  <Input
                    id="targetDate"
                    type="date"
                    value={formData.targetDate}
                    onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="frequency">Save Frequency</Label>
                  <select
                    id="frequency"
                    className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.frequency}
                    onChange={(e) => setFormData({ ...formData, frequency: e.target.value as 'daily' | 'weekends' })}
                  >
                    <option value="daily">Every Day</option>
                    <option value="weekends">Weekends Only (Sat-Sun)</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit">{editingGoal ? 'Update Goal' : 'Create Goal'}</Button>
                <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Goals List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {goals.map((goal) => {
          const calculation = calculateSavings(
            goal.targetAmount,
            goal.currentAmount,
            goal.targetDate,
            goal.frequency,
            dailySalary
          );

          return (
            <Card key={goal.id} className={goal.isCompleted ? 'border-green-500' : ''}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    {goal.name}
                  </CardTitle>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(goal)}>
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(goal.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Progress */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progress</span>
                    <span className="font-medium">{calculation.progress.toFixed(1)}%</span>
                  </div>
                  <div className="h-3 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${goal.isCompleted ? 'bg-green-500' : 'bg-primary'}`}
                      style={{ width: `${calculation.progress}%` }}
                    />
                  </div>
                </div>

                {/* Amounts */}
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Target</p>
                    <p className="font-medium">{formatCurrency(goal.targetAmount)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Saved</p>
                    <p className="font-medium text-green-600">{formatCurrency(goal.currentAmount)}</p>
                  </div>
                </div>

                {/* Target Date */}
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Target: {formatDate(goal.targetDate)}</span>
                  <span className="text-muted-foreground">
                    ({calculation.daysRemaining} days left)
                  </span>
                </div>

                {/* Savings Required */}
                <div className={`rounded-lg border p-3 ${calculation.isRealistic ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    {calculation.isRealistic ? (
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${calculation.isRealistic ? 'text-green-700' : 'text-red-700'}`}>
                      {calculation.isRealistic ? 'Goal is achievable!' : 'Goal may be unrealistic'}
                    </span>
                  </div>
                  <div className="space-y-1 text-sm">
                    {goal.frequency === 'daily' ? (
                      <p className="flex justify-between">
                        <span className="text-muted-foreground">Save daily:</span>
                        <span className="font-medium">{formatCurrency(calculation.dailySavingsRequired)}</span>
                      </p>
                    ) : (
                      <p className="flex justify-between">
                        <span className="text-muted-foreground">Save weekends:</span>
                        <span className="font-medium">{formatCurrency(calculation.weekendSavingsRequired)}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Quick Add Savings */}
                {!goal.isCompleted && (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleAddSavings(goal.id, 100)}
                    >
                      +{formatCurrency(100)}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleAddSavings(goal.id, 500)}
                    >
                      +{formatCurrency(500)}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleAddSavings(goal.id, 1000)}
                    >
                      +{formatCurrency(1000)}
                    </Button>
                  </div>
                )}

                {/* Completed Badge */}
                {goal.isCompleted && (
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="font-medium">Goal Completed!</span>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Empty State */}
      {goals.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Target className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No savings goals yet</h3>
            <p className="text-muted-foreground text-center mb-4">
              Create your first savings goal to start planning for your big purchases
            </p>
            <Button onClick={() => setShowForm(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Your First Goal
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Summary */}
      {goals.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Goals</p>
                <p className="text-2xl font-bold">{goals.length}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Goals</p>
                <p className="text-2xl font-bold">{goals.filter(g => !g.isCompleted).length}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold text-green-600">{goals.filter(g => g.isCompleted).length}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Saved</p>
                <p className="text-2xl font-bold">{formatCurrency(goals.reduce((sum, g) => sum + g.currentAmount, 0))}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
