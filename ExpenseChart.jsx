import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Legend } from 'recharts'
import { CATEGORY_COLORS } from './ExpenseForm'
import { PieChart as PieIcon, BarChart2 } from 'lucide-react'
import { useState } from 'react'

export default function ExpenseChart({ expenses }) {
  const [chartType, setChartType] = useState('pie')

  // Group by category
  const categoryData = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + Number(e.amount)
    return acc
  }, {})

  const data = Object.entries(categoryData).map(([name, value]) => ({
    name, value: parseFloat(value.toFixed(2))
  })).sort((a, b) => b.value - a.value)

  if (data.length === 0) {
    return (
      <div className="bg-[#13131f] border border-[#1e1e30] rounded-2xl p-6 flex items-center justify-center h-48">
        <p className="text-zinc-600 text-sm">Add expenses to see chart</p>
      </div>
    )
  }

  return (
    <div className="bg-[#13131f] border border-[#1e1e30] rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-white text-lg">Breakdown</h2>
        <div className="flex gap-1 bg-[#0a0a0f] border border-[#1e1e30] rounded-xl p-1">
          <button
            onClick={() => setChartType('pie')}
            className={`p-2 rounded-lg transition-colors ${chartType === 'pie' ? 'bg-violet-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <PieIcon size={14} />
          </button>
          <button
            onClick={() => setChartType('bar')}
            className={`p-2 rounded-lg transition-colors ${chartType === 'bar' ? 'bg-violet-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <BarChart2 size={14} />
          </button>
        </div>
      </div>

      {chartType === 'pie' ? (
        <div className="flex flex-col items-center">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value">
                {data.map((entry) => (
                  <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#6b7280'} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#13131f', border: '1px solid #1e1e30', borderRadius: '12px', color: '#fff' }}
                formatter={(value) => [`₹${value}`, '']}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="flex flex-wrap gap-2 justify-center mt-2">
            {data.map(d => (
              <div key={d.name} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ background: CATEGORY_COLORS[d.name] || '#6b7280' }} />
                <span className="text-zinc-400 text-xs">{d.name}</span>
                <span className="text-zinc-500 text-xs font-mono">₹{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} barSize={28}>
            <XAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: '#13131f', border: '1px solid #1e1e30', borderRadius: '12px', color: '#fff' }}
              formatter={(value) => [`₹${value}`, 'Amount']}
            />
            <Bar dataKey="value" radius={[6,6,0,0]}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#6b7280'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
