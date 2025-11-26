import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import RoleGate from './RoleGate.jsx'

export default function NavBar() {
  const { user, logout } = useAuth()
  const loc = useLocation()
  const link = (to, label) => (
    <Link to={to} className={`px-3 py-2 rounded-lg ${loc.pathname===to?'bg-white/20 text-white':'text-white/80 hover:text-white'}`}>
      {label}
    </Link>
  )
  return (
    <div className="gradient-header">
      <div className="max-w-7xl mx-auto flex items-center gap-3 p-3 text-white">
        <div className="font-semibold tracking-wide">Ops Portal</div>
        <RoleGate allowed={['Agent','Manager','Admin']}>{link('/', 'Dashboard')}</RoleGate>
        <RoleGate allowed={['Manager','Admin']}>{link('/merchants', 'Merchants')}</RoleGate>
        <RoleGate allowed={['Agent','Manager','Admin']}>{link('/orders', 'Orders')}</RoleGate>
        <RoleGate allowed={['Manager','Admin']}>{link('/payments', 'Payments')}</RoleGate>
        <RoleGate allowed={['Agent','Manager','Admin']}>{link('/tickets', 'Tickets')}</RoleGate>
        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <>
              <div className="badge badge-gray">{user.role}</div>
              <div className="text-sm text-white/90">{user.name}</div>
              <button onClick={logout} className="btn btn-outline bg-white/10 text-white border-white/30 hover:bg-white/20">Logout</button>
            </>
          ) : (
            link('/login','Login')
          )}
        </div>
      </div>
    </div>
  )
}
