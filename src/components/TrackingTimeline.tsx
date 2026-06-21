import type { TrackingEvent, ShipmentStatus } from '../data/types'
import { format } from 'date-fns'
import { CheckCircle2, AlertTriangle, Package, Truck, MapPin, Clock } from 'lucide-react'

const iconMap: Record<ShipmentStatus, React.ReactNode> = {
  pending:           <Clock className="w-4 h-4" />,
  picked_up:         <Package className="w-4 h-4" />,
  in_transit:        <Truck className="w-4 h-4" />,
  out_for_delivery:  <MapPin className="w-4 h-4" />,
  delivered:         <CheckCircle2 className="w-4 h-4" />,
  exception:         <AlertTriangle className="w-4 h-4" />,
  returned:          <AlertTriangle className="w-4 h-4" />,
}

const dotColor: Record<ShipmentStatus, string> = {
  pending:           'bg-slate-500 text-slate-300',
  picked_up:         'bg-blue-600 text-blue-200',
  in_transit:        'bg-indigo-600 text-indigo-200',
  out_for_delivery:  'bg-amber-500 text-amber-900',
  delivered:         'bg-emerald-600 text-emerald-200',
  exception:         'bg-red-600 text-red-200',
  returned:          'bg-rose-700 text-rose-200',
}

export default function TrackingTimeline({ events }: { events: TrackingEvent[] }) {
  return (
    <ol className="relative border-l border-slate-700 ml-4">
      {events.map((event, i) => (
        <li key={event.id} className="mb-6 ml-6">
          <span className={`absolute flex items-center justify-center w-7 h-7 rounded-full -left-3.5 ${dotColor[event.status]}`}>
            {iconMap[event.status]}
          </span>
          <div className={`p-3 rounded-lg border ${i === 0 ? 'border-indigo-600/40 bg-indigo-950/40' : 'border-slate-700/50 bg-slate-800/40'}`}>
            <div className="flex items-center justify-between mb-1">
              <p className={`text-sm font-medium ${i === 0 ? 'text-indigo-300' : 'text-slate-300'}`}>
                {event.description}
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span>{event.location}</span>
              <span>·</span>
              <span>{format(new Date(event.timestamp), 'MMM d, h:mm a')}</span>
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}
