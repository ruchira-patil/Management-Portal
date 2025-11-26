import { useEffect, useState } from 'react'
import { api } from '../services/api.js'

export default function Dashboard() {
  const [metrics,setMetrics] = useState({ merchants:0, orders:0, payments:0, tickets:0 })

  useEffect(()=>{
    const load = async ()=>{
      const [m,o,p,t] = await Promise.all([
        api.get('/merchants'),
        api.get('/orders'),
        api.get('/payments'),
        api.get('/tickets')
      ])
      setMetrics({ merchants:m.data.length, orders:o.data.length, payments:p.data.length, tickets:t.data.length })
    }
    load()
  },[])

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="card p-5">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl">🏬</div>
          <div>
            <div className="text-sm text-gray-600">Merchants</div>
            <div className="text-2xl font-semibold">{metrics.merchants}</div>
          </div>
        </div>
      </div>
      <div className="card p-5">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center text-xl">📦</div>
          <div>
            <div className="text-sm text-gray-600">Orders</div>
            <div className="text-2xl font-semibold">{metrics.orders}</div>
          </div>
        </div>
      </div>
      <div className="card p-5">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl">💳</div>
          <div>
            <div className="text-sm text-gray-600">Payments</div>
            <div className="text-2xl font-semibold">{metrics.payments}</div>
          </div>
        </div>
      </div>
      <div className="card p-5">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center text-xl">🎫</div>
          <div>
            <div className="text-sm text-gray-600">Tickets</div>
            <div className="text-2xl font-semibold">{metrics.tickets}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
