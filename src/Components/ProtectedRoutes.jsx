import { Navigate, Outlet } from 'react-router-dom'

function getUser() {
  try {
    return JSON.parse(localStorage.getItem('user') || 'null')
  } catch {
    return null
  }
}

export default function ProtectedRoute() {
  return getUser() ? <Outlet /> : <Navigate to='/login' replace />
}