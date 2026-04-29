import { useState } from 'react'
import { supabase } from '../supabase/client'
import { useAuth } from '../context/AuthContext'
import { Plus, DollarSign, Tag, Calendar, FileText } from 'lucide-react'

const CATEGORIES = ['Food', 'Transport', 'Shopping', 'Entertainment', 'Health', 'Education', 'Bills', 'Other']

const CATEGORY_COLORS = {
  Food: '#f97316', Transport: '#3b82f6', Shopping: '#ec4899',
  Entertainment: '#a855f7', Health: '#22c55e', Education: '#eab308',
  Bills: '#ef4444', Other: '#6b7280'
}

export default function ExpenseForm({ onAdd }) {
  const { user } = useAuth()
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!title || !amount || isNaN(amount) || Number(amount) <= 0) {
      setError('Please enter a valid title and amount.')
      return
    }
    setLoading(true)
    const { error } = await supabase.from('expenses').insert([{
      user_id: user.id,
      title,
      amount: parseFloat(amount),
      category,
      date,
    }])
    if (error) setError(error.message)
    else {
      setTitle('')
      setAmount('')
      setCategory('Food')
      setDate(new Date().toISOString().split('T')[0])
      onAdd()
    }
    setLoading(false)
  }

  return (
    <div className="bg-[#13131f] border border-[#1e1e30] rounded-2xl p-6">
      <h2 className="font-bold text-white text-lg mb-5 flex items-center gap-2">
        <Plus size={18} className="text-violet-400" />
        Add Expense
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <FileText size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="What did you spend on?"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            className="w-full bg-[#0a0a0f] border border-[#1e1e30] rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600 transition-colors"
          />
        </div>

        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 text-sm font-mono">₹</span>
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            required
            min="0"
            step="0.01"
            className="w-full bg-[#0a0a0f] border border-[#1e1e30] rounded-xl pl-8 pr-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600 transition-colors font-mono"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="relative">
            <Tag size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-[#1e1e30] rounded-xl pl-9 pr-4 py-3 text-sm text-white focus:outline-none focus:border-violet-600 transition-colors appearance-none"
            >
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="relative">
            <Calendar size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-[#1e1e30] rounded-xl pl-9 pr-4 py-3 text-sm text-white focus:outline-none focus:border-violet-600 transition-colors"
            />
          </div>
        </div>

        {/* Category color preview */}
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map(c => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${category === c ? 'opacity-100 scale-105' : 'opacity-40 hover:opacity-70'}`}
              style={{ background: CATEGORY_COLORS[c] + '33', color: CATEGORY_COLORS[c], border: `1px solid ${CATEGORY_COLORS[c]}44` }}
            >
              {c}
            </button>
          ))}
        </div>

        {error && (
          <p className="text-red-400 text-xs">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold rounded-xl py-3 flex items-center justify-center gap-2 transition-colors text-sm"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <><Plus size={16} /> Add Expense</>
          )}
        </button>
      </form>
    </div>
  )
}

export { CATEGORY_COLORS, CATEGORIES }
