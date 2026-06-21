import { useState } from 'react'
import { Search, Package, MapPin, ArrowLeft } from 'lucide-react'
import { shipments } from '../data/mockData'
import type { Shipment } from '../data/types'
import StatusBadge from '../components/StatusBadge'
import CarrierLogo from '../components/CarrierLogo'
import TrackingTimeline from '../components/TrackingTimeline'
import CostBreakdownCard from '../components/CostBreakdownCard'
import { format } from 'date-fns'

function ProgressBar({ status }: { status: Shipment['status'] }) {
  const steps = ['pending', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered']
  const idx = status === 'exception' || status === 'returned'
    ? steps.indexOf('out_for_delivery')
    : steps.indexOf(status)

  return (
    <div className="flex items-center gap-0 w-full my-4">
      {steps.map((step, i) => {
        const done = i <= idx
        const active = i === idx
        const labels = ['Label', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered']
        return (
          <div key={step} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-shrink-0">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition-colors
                ${done
                  ? active
                    ? 'border-indigo-400 bg-indigo-600'
                    : 'border-emerald-500 bg-emerald-600'
                  : 'border-slate-600 bg-slate-800'}`}>
                {done && !active && <span className="text-white text-xs">✓</span>}
                {active && <span className="w-2.5 h-2.5 rounded-full bg-white block" />}
              </div>
              <span className={`text-[9px] mt-1 text-center whitespace-nowrap ${done ? 'text-slate-300' : 'text-slate-600'}`}>
                {labels[i]}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`h-0.5 flex-1 mx-1 ${i < idx ? 'bg-emerald-600' : 'bg-slate-700'}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function CustomerTrack() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<Shipment | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [showCost, setShowCost] = useState(false)

  const handleSearch = () => {
    const q = query.trim().toLowerCase()
    const found = shipments.find(
      s => s.trackingNumber.toLowerCase() === q || s.orderId.toLowerCase() === q
    )
    if (found) { setResult(found); setNotFound(false) }
    else { setResult(null); setNotFound(true) }
  }

  const demoFill = (tracking: string) => {
    setQuery(tracking)
    const found = shipments.find(s => s.trackingNumber === tracking)!
    setResult(found)
    setNotFound(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-4 pb-20">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center pt-8 pb-6">
          <div className="inline-flex items-center gap-2 bg-indigo-600/20 border border-indigo-500/30 rounded-full px-4 py-1.5 mb-4">
            <Package className="w-4 h-4 text-indigo-400" />
            <span className="text-indigo-300 text-sm font-medium">LastMile Intel</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">Track Your Order</h1>
          <p className="text-slate-400 text-sm">Enter your order ID or tracking number</p>
        </div>

        {/* Search */}
        <div className="flex gap-2 mb-4">
          <input
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            placeholder="ORD-8821 or tracking number"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
          />
          <button
            onClick={handleSearch}
            className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 py-3 transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* Demo quick-fill */}
        {!result && (
          <div className="mb-6">
            <p className="text-xs text-slate-600 mb-2">Try a demo order:</p>
            <div className="flex flex-wrap gap-2">
              {shipments.slice(0, 4).map(s => (
                <button key={s.id}
                  onClick={() => demoFill(s.trackingNumber)}
                  className="text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-400 hover:text-slate-200 transition-colors">
                  {s.orderId}
                </button>
              ))}
            </div>
          </div>
        )}

        {notFound && (
          <div className="bg-red-950/50 border border-red-800/50 rounded-xl p-4 text-center">
            <p className="text-red-400 text-sm">No shipment found for <strong>{query}</strong></p>
          </div>
        )}

        {result && (
          <div className="space-y-4">
            {/* Back */}
            <button onClick={() => { setResult(null); setQuery('') }}
              className="flex items-center gap-1 text-slate-400 hover:text-slate-200 text-sm transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>

            {/* Status card */}
            <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-5">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">{result.orderId}</p>
                  <StatusBadge status={result.status} />
                </div>
                <CarrierLogo carrier={result.carrier} size="md" />
              </div>

              <ProgressBar status={result.status} />

              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="bg-slate-900/60 rounded-xl p-3">
                  <p className="text-[10px] text-slate-500 mb-1 uppercase tracking-wide">From</p>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    <p className="text-sm text-slate-200">{result.origin}</p>
                  </div>
                </div>
                <div className="bg-slate-900/60 rounded-xl p-3">
                  <p className="text-[10px] text-slate-500 mb-1 uppercase tracking-wide">To</p>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-indigo-400" />
                    <p className="text-sm text-slate-200">{result.destination}</p>
                  </div>
                </div>
              </div>

              <div className="mt-3 bg-indigo-950/50 border border-indigo-700/30 rounded-xl p-3">
                <p className="text-[10px] text-indigo-400 uppercase tracking-wide mb-0.5">
                  {result.actualDelivery ? 'Delivered' : 'Estimated Delivery'}
                </p>
                <p className="text-base font-semibold text-white">
                  {format(new Date(result.actualDelivery || result.estimatedDelivery), 'EEEE, MMMM d, yyyy')}
                </p>
              </div>

              <div className="mt-3">
                <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-1">Tracking #</p>
                <p className="text-xs font-mono text-slate-300">{result.trackingNumber}</p>
              </div>
            </div>

            {/* Latest event highlight */}
            {result.events[0] && (
              <div className={`rounded-xl p-4 border ${
                result.status === 'exception' ? 'bg-red-950/50 border-red-700/40' :
                result.status === 'delivered' ? 'bg-emerald-950/50 border-emerald-700/40' :
                'bg-indigo-950/50 border-indigo-700/40'}`}>
                <p className="text-xs text-slate-400 mb-1">Latest Update</p>
                <p className={`text-sm font-medium ${
                  result.status === 'exception' ? 'text-red-300' :
                  result.status === 'delivered' ? 'text-emerald-300' :
                  'text-indigo-300'}`}>
                  {result.events[0].description}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {result.events[0].location} · {format(new Date(result.events[0].timestamp), 'MMM d, h:mm a')}
                </p>
              </div>
            )}

            {/* Timeline */}
            <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-4">
              <h3 className="text-sm font-semibold text-slate-300 mb-4">Tracking History</h3>
              <TrackingTimeline events={result.events} />
            </div>

            {/* Shipping cost (toggle) */}
            <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl overflow-hidden">
              <button
                className="w-full flex items-center justify-between p-4 text-left"
                onClick={() => setShowCost(!showCost)}
              >
                <span className="text-sm font-semibold text-slate-300">Shipping Cost Detail</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-indigo-400">${result.cost.total.toFixed(2)}</span>
                  <span className="text-slate-500 text-xs">{showCost ? '▲' : '▼'}</span>
                </div>
              </button>
              {showCost && (
                <div className="px-4 pb-4">
                  <CostBreakdownCard cost={result.cost} />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
