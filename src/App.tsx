import { useState } from 'react'
import { Package, LayoutDashboard } from 'lucide-react'
import CustomerTrack from './pages/CustomerTrack'
import OpsDashboard from './pages/OpsDashboard'

type View = 'track' | 'ops'

export default function App() {
  const [view, setView] = useState<View>('track')

  return (
    <div className="relative min-h-screen">
      {view === 'track' ? <CustomerTrack /> : <OpsDashboard />}

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur border-t border-slate-800 z-50">
        <div className="max-w-lg mx-auto flex">
          <button
            onClick={() => setView('track')}
            className={`flex-1 flex flex-col items-center gap-1 py-3 transition-colors ${
              view === 'track' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Package className="w-5 h-5" />
            <span className="text-[10px] font-medium uppercase tracking-wide">Track</span>
          </button>
          <button
            onClick={() => setView('ops')}
            className={`flex-1 flex flex-col items-center gap-1 py-3 transition-colors ${
              view === 'ops' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-[10px] font-medium uppercase tracking-wide">Operations</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
