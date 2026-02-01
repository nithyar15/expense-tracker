export interface Expense {
  id: string;
  date: string; // YYYY-MM-DD format
  category: string;
  description: string;
  amount: number;
  paymentMethod: string;
  createdAt: number; // timestamp
}

export const CATEGORIES = [
  'Groceries',
  'Coffee',
  'Online Shopping',
  'Social Gathering',
  'Food',
  'Gifts',
  'Transportation',
  'Utilities',
  'Entertainment',
  'Other'
] as const;

export const PAYMENT_METHODS = [
  'Credit Card',
  'Debit Card',
  'Cash',
  'Zelle',
  'Venmo',
  'PayPal',
  'Other'
] as const;
