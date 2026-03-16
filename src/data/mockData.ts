export const revenueData = [
  { month: 'Jan', revenue: 42000, bookings: 312, target: 40000 },
  { month: 'Feb', revenue: 38500, bookings: 287, target: 42000 },
  { month: 'Mar', revenue: 51200, bookings: 398, target: 45000 },
  { month: 'Apr', revenue: 47800, bookings: 364, target: 48000 },
  { month: 'May', revenue: 63400, bookings: 491, target: 55000 },
  { month: 'Jun', revenue: 71200, bookings: 548, target: 60000 },
  { month: 'Jul', revenue: 89600, bookings: 702, target: 70000 },
  { month: 'Aug', revenue: 94100, bookings: 738, target: 85000 },
  { month: 'Sep', revenue: 78300, bookings: 601, target: 80000 },
  { month: 'Oct', revenue: 82700, bookings: 634, target: 78000 },
  { month: 'Nov', revenue: 91400, bookings: 712, target: 85000 },
  { month: 'Dec', revenue: 108900, bookings: 851, target: 95000 },
]

export const providerData = [
  { name: 'Amadeus', value: 38, color: '#4d9fff' },
  { name: 'Sabre',   value: 27, color: '#e8ff47' },
  { name: 'TBO',     value: 22, color: '#4dffb4' },
  { name: 'Webbeds', value: 13, color: '#ff9f4d' },
]

export const routeData = [
  { route: 'DXB → LHR', bookings: 1842, revenue: 284000, growth: 12.4 },
  { route: 'DXB → JFK', bookings: 1204, revenue: 312000, growth: 8.7  },
  { route: 'DXB → BOM', bookings: 2341, revenue: 187000, growth: 22.1 },
  { route: 'AUH → CDG', bookings: 891,  revenue: 198000, growth: -3.2  },
  { route: 'DXB → SIN', bookings: 1103, revenue: 243000, growth: 15.8 },
  { route: 'SHJ → DEL', bookings: 1678, revenue: 142000, growth: 31.4 },
]

export const recentBookings = [
  { id: 'BK-A4F2C1',  route: 'DXB → LHR', amount: 842,  status: 'confirmed',  time: '2m ago',  pnr: 'AM492011' },
  { id: 'BK-B8D3E9',  route: 'AUH → JFK', amount: 1240, status: 'pending',    time: '5m ago',  pnr: '—'        },
  { id: 'BK-C1A7F3',  route: 'DXB → BOM', amount: 310,  status: 'confirmed',  time: '11m ago', pnr: 'TB881234' },
  { id: 'BK-D9E4B2',  route: 'SHJ → DEL', amount: 280,  status: 'failed',     time: '18m ago', pnr: '—'        },
  { id: 'BK-E2C8A1',  route: 'DXB → SIN', amount: 920,  status: 'confirmed',  time: '24m ago', pnr: 'SB203918' },
  { id: 'BK-F5B1D7',  route: 'DXB → CDG', amount: 760,  status: 'confirmed',  time: '31m ago', pnr: 'AM118847' },
  { id: 'BK-G3A9C4',  route: 'AUH → LHR', amount: 1100, status: 'pending',    time: '47m ago', pnr: '—'        },
]

export const apiMetrics = [
  { time: '00:00', responseMs: 1240, cacheHit: 18  },
  { time: '04:00', responseMs: 980,  cacheHit: 22  },
  { time: '08:00', responseMs: 1480, cacheHit: 41  },
  { time: '10:00', responseMs: 1820, cacheHit: 67  },
  { time: '12:00', responseMs: 1640, cacheHit: 78  },
  { time: '14:00', responseMs: 1380, cacheHit: 82  },
  { time: '16:00', responseMs: 1920, cacheHit: 85  },
  { time: '18:00', responseMs: 2140, cacheHit: 88  },
  { time: '20:00', responseMs: 1760, cacheHit: 91  },
  { time: '22:00', responseMs: 1340, cacheHit: 87  },
  { time: '23:59', responseMs: 1080, cacheHit: 84  },
]
