import { Expense } from '@/types/expense';

// In-memory store for local development
const inMemoryStore = new Map<string, string>();

// Simple KV wrapper that works locally and in production
export const kv = {
  async get<T>(key: string): Promise<T | null> {
    if (process.env.KV_REST_API_URL) {
      // Use Vercel KV in production
      const { kv: vercelKv } = await import('@vercel/kv');
      return vercelKv.get<T>(key);
    }

    // Use in-memory store locally
    const value = inMemoryStore.get(key);
    return value ? JSON.parse(value) : null;
  },

  async set(key: string, value: any): Promise<void> {
    if (process.env.KV_REST_API_URL) {
      const { kv: vercelKv } = await import('@vercel/kv');
      await vercelKv.set(key, value);
      return;
    }

    inMemoryStore.set(key, JSON.stringify(value));
  },

  async del(key: string): Promise<void> {
    if (process.env.KV_REST_API_URL) {
      const { kv: vercelKv } = await import('@vercel/kv');
      await vercelKv.del(key);
      return;
    }

    inMemoryStore.delete(key);
  }
};

// Expense-specific functions
const EXPENSES_KEY = 'expenses';

export async function getExpenses(): Promise<Expense[]> {
  const expenses = await kv.get<Expense[]>(EXPENSES_KEY);
  return expenses || [];
}

export async function addExpense(expense: Omit<Expense, 'id' | 'createdAt'>): Promise<Expense> {
  const expenses = await getExpenses();
  const newExpense: Expense = {
    ...expense,
    id: `exp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: Date.now()
  };

  expenses.push(newExpense);
  await kv.set(EXPENSES_KEY, expenses);

  return newExpense;
}

export async function deleteExpense(id: string): Promise<boolean> {
  const expenses = await getExpenses();
  const filteredExpenses = expenses.filter(e => e.id !== id);

  if (filteredExpenses.length === expenses.length) {
    return false; // Expense not found
  }

  await kv.set(EXPENSES_KEY, filteredExpenses);
  return true;
}
