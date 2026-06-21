import { useState } from 'react'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { TrendingUp, Package, AlertTriangle, DollarSign, Clock, ChevronRight, Filter } from 'lucide-react'
import { shipments, carrierSummaries, dailyCosts, zoneCostMatrix } from '../data/mockData'
import type { Shipment } from '../data/types'
import StatusBadge from '../components/StatusBadge'
import CarrierLogo from '../components/CarrierLogo'
import CostBreakdownCard from '../components/CostBreakdownCard'
import TrackingTimeline from '../components/TrackingTimeline'
import { format } from 'date-fns'

const CARRIER_COLORS: Record<string, string> = {
  FEDEX: '#7c3aed', UPS: '#d97706', USPS: '#2563eb', DHL: '#ca8a04'
}

const CHART_COLORS = ['#6366f1', '#f59e0b', '#3b82f6', '#eab308']

function StatCard({ label, value, sub, icon: Icon, accent }: {
  label: string; value: string; sub?: string; icon: React.ElementType; accent?: string
}) {
  return (
    <div className="bg-slate-800/60 border border-slate-700/40 rounded-xl p-4">
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs text-slate-500 uppercase tracking-wide">{label}</p>
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${accent || 'bg-indigo-600/20'}`}>
          <Icon className={`w-4 h-4 ${accent ? 'text-white' : 'text-indigo-400'}`} />
        </div>
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
      {sub && <p className="text-xs text-slate-500 mt-0.5">{sub}</p>}
    </div>
  )
}

function ShipmentRow({ s, onClick }: { s: Shipment; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 p-3 hover:bg-slate-700/40 rounded-xl transition-colors text-left"
    >
      <CarrierLogo carrier={s.carrier} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <p className="text-sm font-medium text-slate-200 truncate">{s.customerName}</p>
          <StatusBadge status={s.status} />
        </div>
        <p className="text-xs text-slate-500">{s.orderId} · {s.destination}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-sm font-semibold text-indigo-400">${s.cost.total.toFixed(2)}</p>
        <p className="text-xs text-slate-600">Zone {s.zone}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-slate-600" />
    </button>
  )
}

export default function OpsDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'shipments' | 'costs' | 'carriers'>('overview')
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null)
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const totalSpend = carrierSummaries.reduce((s, c) => s + c.totalSpend, 0)
  const totalShipments = carrierSummaries.reduce((s, c) => s + c.shipments, 0)
  const exceptions = shipments.filter(s => s.status === 'exception' || s.status === 'returned').length
  const avgCost = totalSpend / totalShipments

  const filteredShipments = statusFilter === 'all'
    ? shipments
    : shipments.filter(s => s.status === statusFilter)

  const pieData = carrierSummaries.map(c => ({ name: c.carrier, value: c.totalSpend }))

  if (selectedShipment) {
    return (
      <div className="min-h-screen bg-slate-950 p-4 pb-20">
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => setSelectedShipment(null)}
            className="flex items-center gap-1 text-slate-400 hover:text-white text-sm mb-4 transition-colors"
          >
            ← Back to Dashboard
          </button>

          <div className="bg-slate-800/70 border border-slate-700/50 rounded-2xl p-5 mb-4">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs text-slate-500">{selectedShipment.orderId}</p>
                <p className="text-lg font-bold text-white">{selectedShipment.customerName}</p>
                <p className="text-sm text-slate-400">{selectedShipment.customerEmail}</p>
              </div>
              <CarrierLogo carrier={selectedShipment.carrier} size="md" />
            </div>
            <StatusBadge status={selectedShipment.status} />

            <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
              <div>
                <p className="text-xs text-slate-500">From</p>
                <p className="text-slate-200">{selectedShipment.origin}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">To</p>
                <p className="text-slate-200">{selectedShipment.destination}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Service</p>
                <p className="text-slate-200 capitalize">{selectedShipment.serviceLevel}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Weight</p>
                <p className="text-slate-200">{selectedShipment.weightLbs} lbs</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Zone</p>
                <p className="text-slate-200">{selectedShipment.zone}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Est. Delivery</p>
                <p className="text-slate-200">{format(new Date(selectedShipment.estimatedDelivery), 'MMM d, yyyy')}</p>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <CostBreakdownCard cost={selectedShipment.cost} />
          </div>

          <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-4">
            <h3 className="text-sm font-semibold text-slate-300 mb-4">Tracking History</h3>
            <TrackingTimeline events={selectedShipment.events} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 pb-24">
      {/* Header */}
      <div className="bg-slate-900/90 border-b border-slate-800 px-4 pt-6 pb-4">
        <div className="max-w-lg mx-auto">
          <p className="text-xs text-indigo-400 font-medium uppercase tracking-widest mb-1">Operations</p>
          <h1 className="text-xl font-bold text-white">LastMile Intel</h1>
          <p className="text-sm text-slate-500">{format(new Date(), 'EEEE, MMMM d, yyyy')}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-10 bg-slate-950/95 backdrop-blur border-b border-slate-800">
        <div className="max-w-lg mx-auto flex">
          {(['overview', 'shipments', 'costs', 'carriers'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-xs font-semibold uppercase tracking-wide transition-colors border-b-2 ${
                activeTab === tab
                  ? 'text-indigo-400 border-indigo-500'
                  : 'text-slate-500 border-transparent hover:text-slate-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 pt-4">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <StatCard label="Total Shipments" value={totalShipments.toString()} sub="Last 7 days" icon={Package} />
              <StatCard label="Total Spend" value={`$${totalSpend.toLocaleString('en', { maximumFractionDigits: 0 })}`} sub="Last 7 days" icon={DollarSign} />
              <StatCard label="Avg Cost / Shipment" value={`$${avgCost.toFixed(2)}`} sub="Across all carriers" icon={TrendingUp} />
              <StatCard label="Exceptions" value={exceptions.toString()} sub="Need attention" icon={AlertTriangle} accent="bg-red-600/20" />
            </div>

            {/* Spend trend */}
            <div className="bg-slate-800/60 border border-slate-700/40 rounded-xl p-4">
              <p className="text-sm font-semibold text-slate-300 mb-3">Daily Shipping Spend ($)</p>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={dailyCosts}>
                  <defs>
                    <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} width={40} />
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, fontSize: 12 }} />
                  <Area type="monotone" dataKey="total" stroke="#6366f1" fill="url(#totalGrad)" strokeWidth={2} name="Total" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Carrier pie */}
            <div className="bg-slate-800/60 border border-slate-700/40 rounded-xl p-4">
              <p className="text-sm font-semibold text-slate-300 mb-3">Spend by Carrier</p>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70}
                    dataKey="value" nameKey="name" paddingAngle={3}>
                    {pieData.map((entry, i) => (
                      <Cell key={entry.name} fill={CHART_COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `$${Number(v).toFixed(0)}`}
                    contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, fontSize: 12 }} />
                  <Legend iconType="circle" iconSize={8}
                    formatter={(v) => <span style={{ color: '#94a3b8', fontSize: 11 }}>{v}</span>} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Recent exceptions */}
            <div className="bg-red-950/30 border border-red-800/30 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-red-400" />
                <p className="text-sm font-semibold text-red-300">Exceptions & Returns</p>
              </div>
              {shipments.filter(s => ['exception','returned'].includes(s.status)).map(s => (
                <button key={s.id} onClick={() => setSelectedShipment(s)}
                  className="w-full flex items-center justify-between p-2 hover:bg-red-900/20 rounded-lg transition-colors mb-1">
                  <div>
                    <p className="text-sm text-slate-200">{s.customerName} · {s.orderId}</p>
                    <p className="text-xs text-slate-500">{s.events[0]?.description}</p>
                  </div>
                  <StatusBadge status={s.status} />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* SHIPMENTS TAB */}
        {activeTab === 'shipments' && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-500" />
              <div className="flex gap-1 flex-wrap">
                {['all', 'out_for_delivery', 'in_transit', 'delivered', 'exception', 'pending'].map(f => (
                  <button key={f}
                    onClick={() => setStatusFilter(f)}
                    className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                      statusFilter === f
                        ? 'bg-indigo-600 border-indigo-500 text-white'
                        : 'border-slate-700 text-slate-400 hover:text-slate-200'
                    }`}>
                    {f === 'all' ? 'All' : f.replace(/_/g, ' ')}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/60 border border-slate-700/40 rounded-xl overflow-hidden">
              <div className="p-3 border-b border-slate-700/40">
                <p className="text-xs text-slate-500">{filteredShipments.length} shipments</p>
              </div>
              <div className="divide-y divide-slate-700/30">
                {filteredShipments.map(s => (
                  <ShipmentRow key={s.id} s={s} onClick={() => setSelectedShipment(s)} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* COSTS TAB */}
        {activeTab === 'costs' && (
          <div className="space-y-4">
            {/* Stacked bar by carrier per day */}
            <div className="bg-slate-800/60 border border-slate-700/40 rounded-xl p-4">
              <p className="text-sm font-semibold text-slate-300 mb-3">Daily Spend by Carrier ($)</p>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={dailyCosts} barSize={14}>
                  <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} width={40} />
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, fontSize: 12 }} />
                  <Legend iconType="circle" iconSize={8}
                    formatter={(v) => <span style={{ color: '#94a3b8', fontSize: 11 }}>{v}</span>} />
                  <Bar dataKey="fedex" name="FedEx" stackId="a" fill={CARRIER_COLORS.FEDEX} radius={[0,0,0,0]} />
                  <Bar dataKey="ups"   name="UPS"   stackId="a" fill={CARRIER_COLORS.UPS} />
                  <Bar dataKey="usps"  name="USPS"  stackId="a" fill={CARRIER_COLORS.USPS} />
                  <Bar dataKey="dhl"   name="DHL"   stackId="a" fill={CARRIER_COLORS.DHL} radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Zone cost matrix */}
            <div className="bg-slate-800/60 border border-slate-700/40 rounded-xl p-4">
              <p className="text-sm font-semibold text-slate-300 mb-3">Zone Cost Matrix</p>
              <div className="space-y-2">
                {zoneCostMatrix.map(z => (
                  <div key={z.zone} className="flex items-center gap-3">
                    <div className="w-14 text-xs text-slate-500">Zone {z.zone}</div>
                    <div className="flex-1">
                      <div className="flex justify-between text-xs mb-0.5">
                        <span className="text-slate-400">${z.avgCost.toFixed(2)} avg · {z.avgDays}d</span>
                        <span className="text-slate-500">{z.shipments} pkgs</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div
                          className="h-2 rounded-full"
                          style={{
                            width: `${(z.avgCost / 40) * 100}%`,
                            background: `hsl(${240 - z.zone * 20}, 80%, 60%)`
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-600 mt-3">
                💡 Zone 8–9 packages represent high cost outliers. Consider regional fulfillment center placement to bring avg zone down by 1–2.
              </p>
            </div>

            {/* Surcharge breakdown across fleet */}
            <div className="bg-slate-800/60 border border-slate-700/40 rounded-xl p-4">
              <p className="text-sm font-semibold text-slate-300 mb-3">Top Cost Drivers (Fleet-wide)</p>
              {[
                { label: 'Base Rates', pct: 58, amount: '$5,112' },
                { label: 'Fuel Surcharges', pct: 18, amount: '$1,585' },
                { label: 'Residential Surcharges', pct: 13, amount: '$1,145' },
                { label: 'DAS / Remote Area', pct: 6, amount: '$528' },
                { label: 'Oversize / Heavy', pct: 3, amount: '$264' },
                { label: 'Signature Required', pct: 2, amount: '$176' },
              ].map(d => (
                <div key={d.label} className="mb-2.5">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">{d.label}</span>
                    <span className="text-slate-300">{d.amount} ({d.pct}%)</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-1.5">
                    <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${d.pct}%` }} />
                  </div>
                </div>
              ))}
              <p className="text-xs text-slate-600 mt-3">
                💡 Residential surcharges alone cost $1,145. Offering USPS PO Box or parcel locker options could reduce this 30–40%.
              </p>
            </div>
          </div>
        )}

        {/* CARRIERS TAB */}
        {activeTab === 'carriers' && (
          <div className="space-y-3">
            {carrierSummaries.map(c => (
              <div key={c.carrier} className="bg-slate-800/60 border border-slate-700/40 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <CarrierLogo carrier={c.carrier} size="md" />
                  <span className="text-lg font-bold text-white">${c.totalSpend.toLocaleString('en', { maximumFractionDigits: 0 })}</span>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-3">
                  <div className="text-center">
                    <p className="text-lg font-bold text-slate-200">{c.shipments}</p>
                    <p className="text-[10px] text-slate-500 uppercase">Shipments</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-slate-200">${c.avgCost.toFixed(2)}</p>
                    <p className="text-[10px] text-slate-500 uppercase">Avg Cost</p>
                  </div>
                  <div className="text-center">
                    <p className={`text-lg font-bold ${c.onTimeRate >= 95 ? 'text-emerald-400' : c.onTimeRate >= 90 ? 'text-amber-400' : 'text-red-400'}`}>
                      {c.onTimeRate}%
                    </p>
                    <p className="text-[10px] text-slate-500 uppercase">On-Time</p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div>
                    <div className="flex justify-between text-xs mb-0.5">
                      <span className="text-slate-500">On-Time Rate</span>
                      <span className={c.onTimeRate >= 95 ? 'text-emerald-400' : c.onTimeRate >= 90 ? 'text-amber-400' : 'text-red-400'}>{c.onTimeRate}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${c.onTimeRate >= 95 ? 'bg-emerald-500' : c.onTimeRate >= 90 ? 'bg-amber-500' : 'bg-red-500'}`}
                        style={{ width: `${c.onTimeRate}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-0.5">
                      <span className="text-slate-500">Exception Rate</span>
                      <span className={c.exceptionRate <= 2 ? 'text-emerald-400' : c.exceptionRate <= 4 ? 'text-amber-400' : 'text-red-400'}>{c.exceptionRate}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${c.exceptionRate <= 2 ? 'bg-emerald-500' : c.exceptionRate <= 4 ? 'bg-amber-500' : 'bg-red-500'}`}
                        style={{ width: `${c.exceptionRate * 10}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Recommendation block */}
            <div className="bg-indigo-950/50 border border-indigo-700/30 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-indigo-400" />
                <p className="text-sm font-semibold text-indigo-300">Ops Insight</p>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                <strong className="text-slate-300">USPS</strong> has the lowest avg cost ($7.21) but the highest exception rate (5.2%).
                For lightweight packages under 1 lb, USPS Priority Mail remains the most cost-effective.
                <br /><br />
                <strong className="text-slate-300">DHL</strong> average cost ($62.18) is 8× USPS — restrict DHL to urgent cross-border or overnight only.
                <br /><br />
                <strong className="text-slate-300">UPS</strong> leads on-time performance (96.9%). Consider shifting high-value orders to UPS ground for improved SLA.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
