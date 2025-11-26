import { useEffect, useState } from 'react'
import { api } from '../services/api.js'

export default function Tickets() {
  const [tickets,setTickets] = useState([])
  const [subject,setSubject] = useState('')
  const [description,setDescription] = useState('')

  const load = async ()=> {
    const res = await api.get('/tickets')
    setTickets(res.data)
  }
  useEffect(()=>{ load() },[])
  const create = async e => {
    e.preventDefault()
    await api.post('/tickets', { subject, description, status:'open' })
    setSubject('')
    setDescription('')
    load()
  }
  const close = async id => {
    await api.patch(`/tickets/${id}`, { status:'closed' })
    load()
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="card p-5">
        <div className="text-lg font-semibold mb-3">Create Ticket</div>
        <form onSubmit={create} className="space-y-3">
          <input className="input" placeholder="Subject" value={subject} onChange={e=>setSubject(e.target.value)} />
          <textarea className="input" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
          <button className="btn btn-primary">Submit</button>
        </form>
      </div>
      <div className="card p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="text-lg font-semibold">Tickets</div>
          <button className="btn btn-secondary" onClick={load}>Refresh</button>
        </div>
        <ul className="divide-y">
          {tickets.map(t=>{
            const statusClass = t.status==='closed' ? 'badge badge-gray' : 'badge badge-yellow'
            return (
              <li key={t.id} className="py-3">
                <div className="flex justify-between items-center">
                  <div className="font-medium">{t.subject}</div>
                  <span className={statusClass}>{t.status}</span>
                </div>
                {t.status!=='closed' && <button className="mt-2 btn btn-secondary" onClick={()=>close(t.id)}>Close</button>}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
