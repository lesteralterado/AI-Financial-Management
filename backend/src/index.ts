import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes (will be implemented)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Auth routes
app.post('/api/auth/register', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

app.post('/api/auth/login', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// Expenses routes
app.get('/api/expenses', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

app.post('/api/expenses', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// Categories routes
app.get('/api/categories', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// Invoices routes
app.get('/api/invoices', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// Budgets routes
app.get('/api/budgets', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// Savings Goals routes
app.get('/api/savings-goals', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

app.post('/api/savings-goals', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

app.put('/api/savings-goals/:id', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

app.delete('/api/savings-goals/:id', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// Dashboard routes
app.get('/api/dashboard/metrics', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// AI routes
app.get('/api/ai/insights', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

app.get('/api/ai/cost-saving', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
