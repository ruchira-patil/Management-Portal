import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const [username,setUsername] = useState('')
  const [password,setPassword] = useState('')
  const [show,setShow] = useState(false)
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState('')

  const submit = async e => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(username,password)
    } catch (err) {
      const msg = err?.response?.status===401 ? 'Invalid credentials' : 'Unable to reach backend'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 card p-6">
      <div className="text-xl font-semibold mb-4">Sign in</div>
      <form onSubmit={submit} className="space-y-3">
        <input className="input" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
        <div className="relative">
          <input type={show?'text':'password'} className="input pr-12" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button type="button" aria-label="Toggle password visibility" onClick={()=>setShow(s=>!s)} className="absolute right-2 top-1/2 -translate-y-1/2 btn btn-secondary px-2 py-1">
            {show?'Hide':'Show'}
          </button>
        </div>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button disabled={loading} className="btn btn-primary w-full">{loading?'Signing in...':'Login'}</button>
      </form>
      <div className="text-xs text-gray-600 mt-4">
        agent/agent123 • manager/manager123 • admin/admin123
      </div>
    </div>
  )
}
