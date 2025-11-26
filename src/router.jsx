import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Merchants from './pages/Merchants.jsx'
import Orders from './pages/Orders.jsx'
import Payments from './pages/Payments.jsx'
import Tickets from './pages/Tickets.jsx'

function Protected({ children, roles }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (roles && roles.length > 0 && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

export default function Router() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Protected roles={['Agent','Manager','Admin']}><Dashboard /></Protected>} />
      <Route path="/merchants" element={<Protected roles={['Manager','Admin']}><Merchants /></Protected>} />
      <Route path="/orders" element={<Protected roles={['Agent','Manager','Admin']}><Orders /></Protected>} />
      <Route path="/payments" element={<Protected roles={['Manager','Admin']}><Payments /></Protected>} />
      <Route path="/tickets" element={<Protected roles={['Agent','Manager','Admin']}><Tickets /></Protected>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}
