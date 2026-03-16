# 📊 TravelOps Dashboard

A production-grade B2B travel operations dashboard built with **React 18**, **TypeScript**, and **Recharts**. Displays real-time booking metrics, GDS provider performance, revenue analytics, and API health monitoring.

---

## 🖥️ Preview

Dark-themed ops dashboard featuring:
- Revenue vs target area chart (12 months)
- Live booking feed with status indicators
- GDS provider split donut chart (Amadeus / Sabre / TBO / Webbeds)
- API response time + Redis cache hit rate overlay chart
- Top routes by revenue with growth indicators

---

## ⚡ Quick Start

```bash
git clone https://github.com/YOUR_USERNAME/travel-dashboard.git
cd travel-dashboard
npm install
npm run dev
# → http://localhost:5173
```

---

## 🛠️ Tech Stack

| | |
|---|---|
| Framework | React 18 + TypeScript |
| Charts | Recharts |
| Build | Vite |
| Fonts | Syne (display) + DM Sans (body) + DM Mono |

---

## 📁 Structure

```
src/
├── components/
│   ├── Sidebar.tsx       # Navigation
│   ├── Overview.tsx      # Main dashboard page
│   ├── StatCard.tsx      # KPI metric cards
│   ├── Routes.tsx        # Route performance page
│   └── Placeholder.tsx   # Coming soon pages
├── data/
│   └── mockData.ts       # Mock metrics (wire to real API)
└── App.tsx
```

---

## 🔌 Connect to Real APIs

Replace `src/data/mockData.ts` imports with real API calls:
```typescript
// Before (mock)
import { revenueData } from '../data/mockData'

// After (real API)
const { data: revenueData } = useSWR('/api/analytics/revenue', fetcher)
```

Pairs directly with the other repos in this portfolio:
- `travel-booking-api` → bookings feed
- `mock-gds-api` → provider stats
- `redis-caching-demo` → cache hit rates
- `stripe-payment-api` → payment metrics

---

## 📄 License
MIT
