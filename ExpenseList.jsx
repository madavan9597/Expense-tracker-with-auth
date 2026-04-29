import { supabase } from '../supabase/client'
import { Trash2, Filter } from 'lucide-react'
import { CATEGORY_COLORS, CATEGORIES } from './ExpenseForm'
import { useState } from 'react'

export default function ExpenseList({ expenses, onDelete, loading }) {
  const [filterCategory, setFilterCategory] = useState('All')
  const [filterMonth, setFilterMonth] = useState('')

  const filtered = expenses.filter(e => {
    const catOk = filterCategory === 'All' || e.category === filterCategory
    const monthOk = !filterMonth || e.date?.startsWith(filterMonth)
    return catOk && monthOk
  })

  async function handleDelete(id) {
    await supabase.from('expenses').delete().eq('id', id)
    onDelete()
  }

  return (
    <div className="bg-[#13131f] border border-[#1e1e30] rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-white text-lg flex items-center gap-2">
          <Filter size={18} className="text-violet-400" />
          Expenses
          <span className="text-xs text-zinc-500 font-mono bg-[#0a0a0f] border border-[#1e1e30] px-2 py-0.5 rounded-lg">
            {filtered.length}
          </span>
        </h2>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-5 flex-wrap">
        <select
          value={filterCategory}
          onChange={e => setFilterCategory(e.target.value)}
          className="bg-[#0a0a0f] border border-[#1e1e30] rounded-xl px-3 py-2 text-sm text-zinc-300 focus:outline-none focus:border-violet-600 transition-colors"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>

        <input
          type="month"
          value={filterMonth}
          onChange={e => setFilterMonth(e.target.value)}
          className="bg-[#0a0a0f] border border-[#1e1e30] rounded-xl px-3 py-2 text-sm text-zinc-300 focus:outline-none focus:border-violet-600 transition-colors"
        />

        {(filterCategory !== 'All' || filterMonth) && (
          <button
            onClick={() => { setFilterCategory('All'); setFilterMonth('') }}
            className="text-xs text-zinc-500 hover:text-zinc-300 underline"
          >
            Clear
          </button>
        )}
      </div>

      {/* List */}
      {loading ? (
        <div className="space-y-3">
          {[1,2,3].map(i => (
            <div key={i} className="h-16 shimmer rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-zinc-600">
          <p className="text-4xl mb-3">🧾</p>
          <p className="text-sm">No expenses found</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
          {filtered.map((expense, i) => (
            <div
              key={expense.id}
              className="flex items-center justify-between bg-[#0a0a0f] border border-[#1e1e30] rounded-xl px-4 py-3 hover:border-[#2a2a3a] transition-all group fade-up"
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: CATEGORY_COLORS[expense.category] || '#6b7280' }}
                />
                <div>
                  <p className="text-white text-sm font-medium">{expense.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span
                      className="text-xs px-2 py-0.5 rounded-md font-medium"
                      style={{
                        background: (CATEGORY_COLORS[expense.category] || '#6b7280') + '22',
                        color: CATEGORY_COLORS[expense.category] || '#6b7280'
                      }}
                    >
                      {expense.category}
                    </span>
                    <span className="text-zinc-600 text-xs font-mono">{expense.date}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-white font-bold font-mono text-sm">
                  ₹{Number(expense.amount).toFixed(2)}
                </span>
                <button
                  onClick={() => handleDelete(expense.id)}
                  className="text-zinc-700 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
