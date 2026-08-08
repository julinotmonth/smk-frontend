import { Navigate } from 'react-router-dom'
import useAuthStore from '@/store/authStore'

export default function ProtectedRoute({ children, requiredRole }) {
  const { user, token } = useAuthStore()

  // Cek token di localStorage langsung sebagai fallback
  const isAuthenticated = !!token || !!localStorage.getItem('smk_token')
  const currentUser = user || JSON.parse(localStorage.getItem('smk_user') || 'null')

  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" replace />
  }

  if (requiredRole && currentUser?.role !== requiredRole) {
    return <Navigate to={currentUser?.role === 'admin' ? '/admin/dashboard' : '/guru/dashboard'} replace />
  }

  return children
}
