'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatCurrency } from '@/lib/utils';
import { Sparkles, Lightbulb, TrendingDown, CheckCircle, XCircle, MessageCircle, Send } from 'lucide-react';

const costSavings = [
  {
    id: '1',
    category: 'Utilities',
    currentSpending: 6000,
    potentialSavings: 1000,
    recommendation: 'Switch to a more energy-efficient internet provider. Estimated savings: ₱1,000/month',
    priority: 'high',
    status: 'pending',
  },
  {
    id: '2',
    category: 'Supplies',
    currentSpending: 2500,
    potentialSavings: 500,
    recommendation: 'Buy office supplies in bulk from wholesale suppliers. Estimated savings: ₱500/month',
    priority: 'medium',
    status: 'pending',
  },
  {
    id: '3',
    category: 'Rent',
    currentSpending: 15000,
    potentialSavings: 2000,
    recommendation: 'Consider negotiating a longer lease term for a 10-15% discount. Estimated savings: ₱2,000/month',
    priority: 'high',
    status: 'pending',
  },
  {
    id: '4',
    category: 'Software',
    currentSpending: 5000,
    potentialSavings: 1500,
    recommendation: 'Review unused software subscriptions and cancel redundant services. Estimated savings: ₱1,500/month',
    priority: 'medium',
    status: 'pending',
  },
  {
    id: '5',
    category: 'Marketing',
    currentSpending: 8000,
    potentialSavings: 2000,
    recommendation: 'Shift some marketing spend to digital channels with better ROI. Estimated savings: ₱2,000/month',
    priority: 'low',
    status: 'pending',
  },
];

export default function AIPage() {
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: 'Hello! I\'m your AI financial assistant. Ask me anything about your expenses, savings opportunities, or financial insights.' },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [savingsData, setSavingsData] = useState(costSavings);

  const totalPotentialSavings = savingsData.reduce((sum, s) => sum + s.potentialSavings, 0);

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    
    setChatMessages([...chatMessages, { role: 'user', content: chatInput }]);
    setChatInput('');
    
    // Simulate AI response
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'I\'ve analyzed your financial data. Here are some insights based on your question. You can also check the Cost-Saving Recommendations below for actionable tips!' },
      ]);
    }, 1000);
  };

  const handleDismiss = (id: string) => {
    setSavingsData(savingsData.filter((s) => s.id !== id));
  };

  const handleImplement = (id: string) => {
    setSavingsData(
      savingsData.map((s) =>
        s.id === id ? { ...s, status: 'implemented' as const } : s
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-primary" />
            AI Assistant
          </h1>
          <p className="text-muted-foreground">Get AI-powered insights and cost-saving recommendations</p>
        </div>
      </div>

      {/* Summary Card */}
      <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center justify-center text-center">
            <TrendingDown className="h-12 w-12 mb-4" />
            <h2 className="text-2xl font-bold">Potential Monthly Savings</h2>
            <p className="text-4xl font-bold my-2">{formatCurrency(totalPotentialSavings)}</p>
            <p className="text-sm opacity-80">Based on AI analysis of your spending patterns</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Cost-Saving Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-500" />
              Cost-Saving Recommendations
            </CardTitle>
            <CardDescription>
              AI-generated suggestions to reduce your expenses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {savingsData.map((saving) => (
                <div
                  key={saving.id}
                  className={`rounded-lg border p-4 ${
                    saving.priority === 'high'
                      ? 'border-red-200 bg-red-50'
                      : saving.priority === 'medium'
                      ? 'border-yellow-200 bg-yellow-50'
                      : 'border-green-200 bg-green-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{saving.category}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            saving.priority === 'high'
                              ? 'bg-red-100 text-red-800'
                              : saving.priority === 'medium'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                          }`}
                        >
                          {saving.priority} priority
                        </span>
                      </div>
                      <p className="text-sm mt-1">{saving.recommendation}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-sm text-muted-foreground">
                          Current: {formatCurrency(saving.currentSpending)}
                        </span>
                        <span className="text-sm font-medium text-green-600">
                          Save: {formatCurrency(saving.potentialSavings)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDismiss(saving.id)}
                      className="flex-1"
                    >
                      <XCircle className="mr-2 h-4 w-4" />
                      Dismiss
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleImplement(saving.id)}
                      className="flex-1"
                    >
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Implement
                    </Button>
                  </div>
                </div>
              ))}
              {savingsData.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-2" />
                  <p>All recommendations have been addressed!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* AI Chat */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              Ask AI
            </CardTitle>
            <CardDescription>
              Chat with your AI financial assistant
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col h-[400px]">
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-2">
                {chatMessages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-2 ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Chat Input */}
              <div className="flex gap-2">
                <Input
                  placeholder="Ask about your finances..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button onClick={handleSendMessage}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
