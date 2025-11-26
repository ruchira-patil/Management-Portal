import { useEffect, useState } from 'react'
import { api } from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Orders() {
  const [orders,setOrders] = useState([])
  const { user } = useAuth()
  const load = async ()=> {
    const res = await api.get('/orders')
    setOrders(res.data)
  }
  useEffect(()=>{ load() },[])
  const updateStatus = async (id,status) => {
    await api.patch(`/orders/${id}`, { status })
    load()
  }
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="text-lg font-semibold">Orders</div>
        <button className="btn btn-secondary" onClick={load}>Refresh</button>
      </div>
      <table className="table">
        <thead><tr><th>ID</th><th>Merchant</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          {orders.map(o=>{
            const s = o.status
            const statusClass = s==='delivered' ? 'badge badge-green' : s==='shipped' ? 'badge badge-blue' : 'badge badge-yellow'
            return (
              <tr key={o.id} className="border-t hover:bg-gray-50">
                <td className="p-2">{o.id}</td>
                <td className="p-2">{o.merchant}</td>
                <td className="p-2">{o.amount}</td>
                <td className="p-2"><span className={statusClass}>{o.status}</span></td>
                <td className="p-2">
                  {(user.role==='Agent' || user.role==='Manager' || user.role==='Admin') && (
                    <div className="flex flex-wrap gap-2">
                      <button className="btn btn-warning" onClick={()=>updateStatus(o.id,'processing')}>Processing</button>
                      <button className="btn btn-primary" onClick={()=>updateStatus(o.id,'shipped')}>Shipped</button>
                      <button className="btn btn-success" onClick={()=>updateStatus(o.id,'delivered')}>Delivered</button>
                    </div>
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
