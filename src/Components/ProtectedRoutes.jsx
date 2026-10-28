import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'

export default function ProtectedRoute() {
  const [status, setStatus] = useState('loading')

useEffect(() => {
  fetch('/api/me')
    .then(async (res) => {
      const isJson = res.headers.get('content-type')?.includes('application/json')
      setStatus(res.ok && isJson ? 'in' : 'out')
    })
    .catch(() => setStatus('out'))
}, [])

  if (status === 'loading') return null       
  if (status === 'out') return <Navigate to='/login' replace />
  return <Outlet />     
}