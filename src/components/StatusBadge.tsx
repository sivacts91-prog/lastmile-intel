import type { ShipmentStatus } from '../data/types'

const config: Record<ShipmentStatus, { label: string; color: string }> = {
  pending:           { label: 'Pending',            color: 'bg-slate-600 text-slate-200' },
  picked_up:         { label: 'Picked Up',          color: 'bg-blue-600 text-blue-100' },
  in_transit:        { label: 'In Transit',         color: 'bg-indigo-600 text-indigo-100' },
  out_for_delivery:  { label: 'Out for Delivery',   color: 'bg-amber-500 text-amber-950' },
  delivered:         { label: 'Delivered',          color: 'bg-emerald-600 text-emerald-100' },
  exception:         { label: 'Exception',          color: 'bg-red-600 text-red-100' },
  returned:          { label: 'Returned',           color: 'bg-rose-700 text-rose-100' },
}

export default function StatusBadge({ status }: { status: ShipmentStatus }) {
  const { label, color } = config[status]
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${color}`}>
      {label}
    </span>
  )
}
