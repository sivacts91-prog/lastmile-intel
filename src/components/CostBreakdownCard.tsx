import type { CostBreakdown } from '../data/types'

const rows: { key: keyof CostBreakdown; label: string }[] = [
  { key: 'baseRate',              label: 'Base Rate' },
  { key: 'fuelSurcharge',        label: 'Fuel Surcharge' },
  { key: 'residentialSurcharge', label: 'Residential Surcharge' },
  { key: 'deliveryAreaSurcharge',label: 'Delivery Area Surcharge' },
  { key: 'oversizeSurcharge',    label: 'Oversize / Heavy' },
  { key: 'signatureRequired',    label: 'Signature Required' },
]

export default function CostBreakdownCard({ cost }: { cost: CostBreakdown }) {
  return (
    <div className="bg-slate-800/60 rounded-xl border border-slate-700/50 p-4">
      <h3 className="text-sm font-semibold text-slate-300 mb-3">Cost Breakdown</h3>
      <div className="space-y-2">
        {rows.map(({ key, label }) => {
          const val = cost[key]
          if (val === 0) return null
          const pct = ((val / cost.total) * 100).toFixed(0)
          return (
            <div key={key}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">{label}</span>
                <span className="text-slate-200">${val.toFixed(2)}</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-1.5">
                <div
                  className="bg-indigo-500 h-1.5 rounded-full"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
        <div className="pt-2 border-t border-slate-700 flex justify-between">
          <span className="text-sm font-semibold text-slate-200">Total</span>
          <span className="text-sm font-bold text-indigo-400">${cost.total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}
