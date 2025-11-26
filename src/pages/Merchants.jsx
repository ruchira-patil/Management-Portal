import { useEffect, useState } from 'react'
import { api } from '../services/api.js'

export default function Merchants() {
  const [list,setList] = useState([])
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const load = async ()=> {
    const res = await api.get('/merchants')
    setList(res.data)
  }
  useEffect(()=>{ load() },[])
  const add = async e => {
    e.preventDefault()
    await api.post('/merchants', { name, email, status:'onboarded' })
    setName('')
    setEmail('')
    load()
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="card p-5">
        <div className="text-lg font-semibold mb-3">Onboard Merchant</div>
        <form onSubmit={add} className="space-y-3">
          <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <button className="btn btn-primary">Create</button>
        </form>
      </div>
      <div className="card p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="text-lg font-semibold">Merchants</div>
          <button className="btn btn-secondary" onClick={load}>Refresh</button>
        </div>
        <ul className="divide-y">
          {list.map(m=>(
            <li key={m.id} className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-sm">{m.name.slice(0,1).toUpperCase()}</div>
                <div className="font-medium">{m.name}</div>
              </div>
              <div className="badge badge-gray">{m.email}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
