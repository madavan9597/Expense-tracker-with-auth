import { useEffect, useState } from 'react'
import { supabase } from '../supabase/client'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList'
import ExpenseChart from '../components/ExpenseChart'
import StatsCards from '../components/StatsCards'

export default function Dashboard() {
  const { user } = useAuth()
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)

  async function fetchExpenses() {
    setLoading(true)
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .eq('user_id', user.id)
      .order('date', { ascending: false })
    if (!error) setExpenses(data || [])
    setLoading(false)
  }

  useEffect(() => { fetchExpenses() }, [])

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Background grid */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        {/* Header */}
        <div className="fade-up">
          <h1 className="text-2xl font-extrabold text-white">
            Dashboard
          </h1>
          <p className="text-zinc-500 text-sm mt-1">Track and manage your spending</p>
        </div>

        {/* Stats */}
        <StatsCards expenses={expenses} />

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Form + Chart */}
          <div className="space-y-6">
            <ExpenseForm onAdd={fetchExpenses} />
            <ExpenseChart expenses={expenses} />
          </div>

          {/* Right: List */}
          <div className="lg:col-span-2">
            <ExpenseList expenses={expenses} onDelete={fetchExpenses} loading={loading} />
          </div>
        </div>
      </main>
    </div>
  )
}
