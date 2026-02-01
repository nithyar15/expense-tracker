# Expense Tracker

A minimalistic expense tracking web app with PIN authentication, built with Next.js and designed for quick access from phone or laptop.

## Features

- **Simple PIN Authentication** - No signup required, stays logged in for 30 days
- **Quick Expense Entry** - Date, Category, Description, Amount, Payment Method
- **Mobile Responsive** - Works seamlessly on phone and desktop
- **Persistent Storage** - Uses Vercel KV (Upstash Redis) in production
- **Clean UI** - Minimalistic design focused on speed and simplicity

## Getting Started

### 1. Local Development

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and use the default PIN: **1234**

In development, data is stored in-memory and will reset when you restart the server.

### 2. Change Your PIN

Edit [.env.local](.env.local):

```env
AUTH_PIN=your_pin_here
```

### 3. Deploy to Vercel

#### Quick Deploy:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

#### Manual Deploy:

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Add **Upstash Redis** integration:
   - Go to your project settings → Integrations
   - Search for "Upstash Redis" or "Redis"
   - Click "Add Integration"
   - This will automatically set up `KV_REST_API_URL` and `KV_REST_API_TOKEN`

4. Set your PIN in Environment Variables:
   - Go to Settings → Environment Variables
   - Add `AUTH_PIN` with your custom PIN (e.g., 5678)

5. Deploy!

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/           # PIN authentication endpoint
│   │   └── expenses/       # CRUD operations for expenses
│   └── page.tsx            # Main page
├── components/
│   ├── PinAuth.tsx         # PIN entry screen
│   ├── ExpenseForm.tsx     # Add expense form
│   └── ExpenseList.tsx     # Display expenses (table + mobile cards)
├── lib/
│   ├── auth.ts             # Authentication utilities
│   └── kv.ts               # KV storage wrapper
└── types/
    └── expense.ts          # TypeScript types
```

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Vercel KV (Upstash Redis)
- **Deployment**: Vercel

## Usage

1. Enter your PIN on first visit
2. Add expenses using the form
3. View all expenses in a sortable list
4. Delete expenses with one tap
5. Stay logged in for 30 days

## Customization

### Categories

Edit [types/expense.ts](types/expense.ts#L8) to add/remove categories:

```typescript
export const CATEGORIES = [
  'Groceries',
  'Coffee',
  // Add your categories here
] as const;
```

### Payment Methods

Edit [types/expense.ts](types/expense.ts#L19) to customize payment methods:

```typescript
export const PAYMENT_METHODS = [
  'Credit Card',
  'Cash',
  // Add your methods here
] as const;
```

## Security Notes

- PIN is stored as an environment variable (not in code)
- Authentication cookie is HTTP-only and secure in production
- All API routes check authentication before processing
- Data is stored in Upstash Redis with encryption at rest

## License

MIT
