import type { CarrierCode } from '../data/types'

const colors: Record<CarrierCode, { bg: string; text: string; label: string }> = {
  FEDEX: { bg: 'bg-violet-700', text: 'text-white', label: 'FedEx' },
  UPS:   { bg: 'bg-amber-600',  text: 'text-white', label: 'UPS' },
  USPS:  { bg: 'bg-blue-700',   text: 'text-white', label: 'USPS' },
  DHL:   { bg: 'bg-yellow-400', text: 'text-slate-900', label: 'DHL' },
}

export default function CarrierLogo({ carrier, size = 'sm' }: { carrier: CarrierCode; size?: 'sm' | 'md' }) {
  const { bg, text, label } = colors[carrier]
  const cls = size === 'md'
    ? 'w-14 h-8 text-xs font-bold rounded'
    : 'w-12 h-6 text-[10px] font-bold rounded'
  return (
    <span className={`inline-flex items-center justify-center ${bg} ${text} ${cls}`}>
      {label}
    </span>
  )
}
