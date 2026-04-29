import { supabase } from '../supabase/client'
import { useAuth } from '../context/AuthContext'
import { TrendingDown, LogOut } from 'lucide-react'

export default function Navbar() {
  const { user } = useAuth()

  async function handleLogout() {
    await supabase.auth.signOut()
  }

  return (
    <nav className="border-b border-[#1e1e30] bg-[#0a0a0f]/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
            <TrendingDown size={16} className="text-white" />
          </div>
          <span className="font-bold text-white tracking-tight">SpendWise</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-zinc-500 text-sm hidden sm:block font-mono">
            {user?.email}
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-zinc-400 hover:text-white bg-[#13131f] hover:bg-[#1e1e30] border border-[#1e1e30] rounded-xl px-4 py-2 text-sm transition-all"
          >
            <LogOut size={14} />
            <span className="hidden sm:block">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
