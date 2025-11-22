# 🚀 Development Guide - Shopping Complex

## Getting Started with Development

This guide helps you understand and work with the Shopping Complex codebase.

## Project Structure Overview

```
shopping-complex/
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── (auth)/          # Auth grouped routes
│   │   ├── (shop)/          # Shop grouped routes
│   │   ├── api/             # API routes
│   │   ├── auth/            # Auth pages
│   │   ├── cart/            # Cart page
│   │   ├── categories/      # Categories page
│   │   ├── checkout/        # Checkout flow
│   │   ├── products/        # Product listing & details
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Homepage
│   │   └── globals.css      # Global styles
│   ├── components/          # Reusable UI Components
│   │   ├── auth/           # Auth components
│   │   ├── cart/           # Cart components
│   │   ├── layout/         # Layout components
│   │   ├── products/       # Product components
│   │   └── ui/             # Utility UI components
│   ├── features/            # Redux Feature Slices
│   │   ├── auth/           # Auth slice
│   │   ├── cart/           # Cart slice
│   │   ├── checkout/       # Checkout slice
│   │   └── products/       # Products slice
│   ├── hooks/              # Custom React Hooks
│   ├── lib/                # Utility Functions
│   │   ├── auth.ts         # Auth utilities
│   │   ├── db/             # Database utilities
│   │   ├── hooks/          # Redux hooks
│   │   └── localStorage.ts # Client storage
│   ├── data/               # Mock Data
│   │   ├── categories.ts   # Category data
│   │   ├── products.ts     # Product data
│   │   └── users.ts        # User demo accounts
│   ├── types/              # TypeScript Definitions
│   ├── store/              # Redux Store
│   └── providers/          # React Providers
├── public/                 # Static Assets
├── next.config.js          # Next.js Configuration
├── tsconfig.json           # TypeScript Configuration
├── tailwind.config.js      # Tailwind CSS Configuration
├── package.json            # Dependencies
└── README.md               # Project Documentation
```

## Setup Instructions

### Prerequisites

- **Node.js**: 18.0.0 or higher
- **npm**: 9.0.0 or higher (or yarn)
- **Git**: For version control

### Initial Setup

```bash
# Clone the repository
git clone https://github.com/rivosys/shopping-complex.git
cd shopping-complex

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Edit .env.local with your values
nano .env.local
```

### Environment Variables

Create `.env.local` in the root directory:

```env
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# Razorpay (for payments)
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_test_key_id
RAZORPAY_SECRET=your_test_secret

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# Optional: Database (for backend integration)
DATABASE_URL=mongodb://localhost:27017/shopping-complex
```

### Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Development Workflow

### 1. Code Style & Standards

**File Naming**
- Components: PascalCase (e.g., `ProductCard.tsx`)
- Utilities: camelCase (e.g., `authService.ts`)
- Constants: UPPER_SNAKE_CASE (e.g., `API_TIMEOUT`)

**Component Structure**
```tsx
'use client';

import { useState } from 'react';
import type { FC } from 'react';

interface MyComponentProps {
  title: string;
  onAction?: () => void;
}

const MyComponent: FC<MyComponentProps> = ({ title, onAction }) => {
  const [state, setState] = useState(false);

  return (
    <div className="p-4">
      <h1>{title}</h1>
      <button onClick={onAction}>Click me</button>
    </div>
  );
};

export default MyComponent;
```

**Import Order**
```tsx
// 1. External libraries
import { useState } from 'react';
import Link from 'next/link';

// 2. Internal components/hooks
import MyComponent from '@/components/MyComponent';
import { useCustomHook } from '@/hooks';

// 3. Types
import type { MyType } from '@/types';

// 4. Styles
import styles from './styles.module.css';
```

### 2. Working with Redux State

**Access Redux State**
```tsx
import { useAppSelector, useAppDispatch } from '@/lib/hooks/reduxHooks';
import { selectCartItems } from '@/features/cart/cartSlice';

export function MyComponent() {
  const cartItems = useAppSelector(selectCartItems);
  const dispatch = useAppDispatch();

  return <div>{cartItems.length} items in cart</div>;
}
```

**Create New Redux Slice**
```typescript
// src/features/myFeature/mySlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface MyState {
  value: string;
}

const initialState: MyState = {
  value: ''
};

const mySlice = createSlice({
  name: 'myFeature',
  initialState,
  reducers: {
    setValue: (state, action: PayloadAction<string>) => {
      state.value = action.payload;
    },
    reset: (state) => {
      state.value = '';
    },
  },
});

export const { setValue, reset } = mySlice.actions;
export default mySlice.reducer;
```

### 3. Working with Data

**Static Data (Mock Data)**
```typescript
// src/data/myData.ts
export interface MyData {
  id: string;
  name: string;
}

export const myData: MyData[] = [
  { id: '1', name: 'Item 1' },
  { id: '2', name: 'Item 2' },
];
```

**Using in Components**
```tsx
import { myData } from '@/data/myData';

export function MyComponent() {
  return (
    <ul>
      {myData.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}
```

### 4. Creating API Routes

**Server-side Route Handler**
```typescript
// src/app/api/myRoute/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const data = { message: 'Hello World' };
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // Process data
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }
}
```

### 5. Forms & Validation

**Handling Forms**
```tsx
'use client';

import { FormEvent, useState } from 'react';
import { toast } from 'react-toastify';

export function MyForm() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      const formData = new FormData(e.currentTarget);
      const data = {
        email: formData.get('email'),
        password: formData.get('password'),
      };

      // Validation
      if (!data.email) {
        setErrors(prev => ({ ...prev, email: 'Email is required' }));
        return;
      }

      // Submit
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Submission failed');

      toast.success('Success!');
    } catch (error) {
      toast.error('Error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="email"
        type="email"
        placeholder="Email"
      />
      {errors.email && <span className="text-red-500">{errors.email}</span>}
      <button type="submit" disabled={loading}>
        {loading ? 'Loading...' : 'Submit'}
      </button>
    </form>
  );
}
```

## Testing

### Manual Testing

```bash
# Check for TypeScript errors
npm run lint

# Build check
npm run build

# Run development server with logging
npm run dev
```

### Code Quality

```bash
# Fix linting issues
npm run lint -- --fix

# Check build size
npm run build && du -sh .next
```

## Common Tasks

### Add a New Page

1. Create file in `src/app/your-page/page.tsx`
2. Export default component
3. File-based routing handles the rest

```tsx
// src/app/my-page/page.tsx
export default function MyPage() {
  return <div>My Page</div>;
}
```

### Add a New Component

1. Create file in `src/components/`
2. Export React component
3. Import where needed

### Add a New Feature (Redux)

1. Create slice in `src/features/featureName/`
2. Create reducer functions
3. Import and add to store
4. Use `useAppSelector` and `useAppDispatch` in components

### Add Styling

**Tailwind CSS (Preferred)**
```tsx
<div className="p-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
  Styled div
</div>
```

**CSS Modules**
```tsx
import styles from './MyComponent.module.css';

export function MyComponent() {
  return <div className={styles.container}>Content</div>;
}
```

## Debugging

### Browser DevTools

- Open DevTools (F12 or Cmd+Opt+I)
- Check Console for errors
- Use React DevTools extension
- Use Redux DevTools extension

### NextAuth Debugging

```tsx
import { useSession } from 'next-auth/react';

export function DebugSession() {
  const { data: session } = useSession();
  console.log('Session:', session);
  return <pre>{JSON.stringify(session, null, 2)}</pre>;
}
```

### Performance Profiling

```tsx
// Use React DevTools Profiler
// Menu → Profiler → Record → Interact → Stop
```

## Useful Extensions

Recommended VS Code extensions:
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- TypeScript Vue Plugin
- Thunder Client or REST Client
- GitLens

## Deployment During Development

### Preview Deploy

```bash
# Build locally
npm run build

# Test production build
npm start
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

## Performance Tips

1. Use `useCallback` for event handlers
2. Use `useMemo` for expensive calculations
3. Split large components into smaller ones
4. Use dynamic imports for large libraries
5. Optimize images with Next.js Image component
6. Profile with React DevTools

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/feature-name

# Make changes
git add .
git commit -m "feat: add feature description"

# Push branch
git push origin feature/feature-name

# Create Pull Request on GitHub
```

## Troubleshooting

**Port 3000 already in use**
```bash
npm run dev -- -p 3001
```

**Module not found**
- Check path aliases in `tsconfig.json`
- Verify file exists
- Check import path is correct

**Styles not applying**
- Check Tailwind config
- Verify class names are valid
- Check specificity issues

**State not updating**
- Check Redux DevTools
- Verify selectors
- Check dispatch is called

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [NextAuth.js Docs](https://next-auth.js.org/)

## Contact & Support

- Report bugs in GitHub Issues
- Discuss features in GitHub Discussions
- Follow the Contributing Guidelines

---

**Last Updated**: November 22, 2025
**Version**: 0.1.0
