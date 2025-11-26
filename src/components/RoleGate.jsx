import { useAuth } from '../context/AuthContext.jsx'
export default function RoleGate({ allowed, children }) {
  const { hasRole } = useAuth()
  if (!hasRole(allowed)) return null
  return children
}
