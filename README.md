# 💸 SpendWise – Expense Tracker

Full-stack expense tracker built with **React + Supabase**.

---

## 🚀 Setup (Step by Step)

### 1. Install dependencies
```bash
npm install
```

### 2. Setup Supabase

1. Go to [https://supabase.com](https://supabase.com) and create a free account
2. Click **New Project** → give it a name
3. Go to **SQL Editor** → run this SQL to create the table:

```sql
create table expenses (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  title text not null,
  amount numeric not null,
  category text default 'Other',
  date date,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table expenses enable row level security;

-- Policy: users can only see/edit their own expenses
create policy "Users can manage their own expenses"
on expenses for all
using (auth.uid() = user_id);
```

4. Go to **Settings → API** and copy:
   - **Project URL**
   - **anon/public key**

### 3. Add your Supabase credentials

Open `src/supabase/client.js` and replace:
```js
const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co'
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY_HERE'
```

### 4. Run the app
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## ✨ Features

- 🔐 Auth (Signup / Login / Logout)
- ➕ Add expenses with title, amount, category, date
- 🗑️ Delete expenses
- 🔍 Filter by category and month
- 📊 Pie chart & Bar chart breakdown
- 📈 Stats: Total, This Month, Top Category, Avg. Expense
- 🌑 Dark mode UI

---

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| Backend | Supabase (Auth + PostgreSQL) |
| Charts | Recharts |
| Icons | Lucide React |
| Deploy | Vercel + Supabase |

---

## 📦 Deploy to Vercel

```bash
npm run build
```
Then push to GitHub and connect to [Vercel](https://vercel.com) — auto-deploy done!

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx         ← Top nav with logout
│   ├── ExpenseForm.jsx    ← Add expense form
│   ├── ExpenseList.jsx    ← List with filter + delete
│   ├── ExpenseChart.jsx   ← Pie + Bar chart
│   └── StatsCards.jsx     ← Summary stats
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Dashboard.jsx
├── context/
│   └── AuthContext.jsx    ← Global auth state
├── supabase/
│   └── client.js          ← Supabase config
```
