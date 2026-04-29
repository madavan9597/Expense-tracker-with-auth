import { TrendingUp, TrendingDown, CreditCard, Calendar } from 'lucide-react'

export default function StatsCards({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0)

  const thisMonth = new Date().toISOString().slice(0, 7)
  const monthTotal = expenses
    .filter(e => e.date?.startsWith(thisMonth))
    .reduce((sum, e) => sum + Number(e.amount), 0)

  const topCategory = expenses.length > 0
    ? Object.entries(
        expenses.reduce((acc, e) => { acc[e.category] = (acc[e.category] || 0) + Number(e.amount); return acc }, {})
      ).sort((a, b) => b[1] - a[1])[0]?.[0]
    : '—'

  const avgExpense = expenses.length > 0 ? (total / expenses.length) : 0

  const stats = [
    { label: 'Total Spent', value: `₹${total.toFixed(2)}`, icon: CreditCard, color: 'violet', sub: `${expenses.length} transactions` },
    { label: 'This Month', value: `₹${monthTotal.toFixed(2)}`, icon: Calendar, color: 'blue', sub: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }) },
    { label: 'Top Category', value: topCategory, icon: TrendingUp, color: 'orange', sub: 'Most spending' },
    { label: 'Avg. Expense', value: `₹${avgExpense.toFixed(2)}`, icon: TrendingDown, color: 'green', sub: 'Per transaction' },
  ]

  const colorMap = {
    violet: { bg: '#7c3aed22', text: '#a78bfa', border: '#7c3aed33' },
    blue:   { bg: '#2563eb22', text: '#60a5fa', border: '#2563eb33' },
    orange: { bg: '#ea580c22', text: '#fb923c', border: '#ea580c33' },
    green:  { bg: '#16a34a22', text: '#4ade80', border: '#16a34a33' },
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s, i) => {
        const Icon = s.icon
        const c = colorMap[s.color]
        return (
          <div
            key={s.label}
            className="bg-[#13131f] border border-[#1e1e30] rounded-2xl p-4 fade-up"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-zinc-500 text-xs">{s.label}</p>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
                <Icon size={14} style={{ color: c.text }} />
              </div>
            </div>
            <p className="text-white font-bold text-xl font-mono">{s.value}</p>
            <p className="text-zinc-600 text-xs mt-1">{s.sub}</p>
          </div>
        )
      })}
    </div>
  )
}
