import { useEffect, useState } from 'react'
import { api } from '../services/api.js'

export default function Payments() {
  const [items,setItems] = useState([])
  const load = async ()=> {
    const res = await api.get('/payments')
    setItems(res.data)
  }
  useEffect(()=>{ load() },[])
  const reconcile = async id => {
    await api.patch(`/payments/${id}`, { status:'reconciled' })
    load()
  }
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="text-lg font-semibold">Payment Reconciliation</div>
        <button className="btn btn-secondary" onClick={load}>Refresh</button>
      </div>
      <table className="table">
        <thead><tr><th>ID</th><th>Order</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          {items.map(p=>{
            const statusClass = p.status==='reconciled' ? 'badge badge-green' : 'badge badge-yellow'
            return (
              <tr key={p.id} className="border-t hover:bg-gray-50">
                <td className="p-2">{p.id}</td>
                <td className="p-2">{p.orderId}</td>
                <td className="p-2">{p.amount}</td>
                <td className="p-2"><span className={statusClass}>{p.status}</span></td>
                <td className="p-2">
                  {p.status!=='reconciled' && (
                    <button className="btn btn-success" onClick={()=>reconcile(p.id)}>Reconcile</button>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
