export type CarrierCode = 'FEDEX' | 'UPS' | 'USPS' | 'DHL'
export type ShipmentStatus = 'pending' | 'picked_up' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'exception' | 'returned'
export type ServiceLevel = 'ground' | 'express' | 'overnight' | 'economy'

export interface TrackingEvent {
  id: string
  timestamp: string
  status: ShipmentStatus
  location: string
  description: string
  lat?: number
  lng?: number
}

export interface CostBreakdown {
  baseRate: number
  fuelSurcharge: number
  residentialSurcharge: number
  deliveryAreaSurcharge: number
  oversizeSurcharge: number
  signatureRequired: number
  total: number
}

export interface Shipment {
  id: string
  trackingNumber: string
  carrier: CarrierCode
  serviceLevel: ServiceLevel
  status: ShipmentStatus
  orderId: string
  customerName: string
  customerEmail: string
  origin: string
  destination: string
  estimatedDelivery: string
  actualDelivery?: string
  weightLbs: number
  zone: number
  cost: CostBreakdown
  events: TrackingEvent[]
  createdAt: string
}

export interface CarrierSummary {
  carrier: CarrierCode
  shipments: number
  avgCost: number
  onTimeRate: number
  exceptionRate: number
  totalSpend: number
}

export interface DailyCost {
  date: string
  fedex: number
  ups: number
  usps: number
  dhl: number
  total: number
}

export interface ZoneCostMatrix {
  zone: number
  shipments: number
  avgCost: number
  avgDays: number
}
