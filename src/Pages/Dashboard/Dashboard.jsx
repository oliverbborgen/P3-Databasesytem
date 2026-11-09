import Navbar from "@/Components/Navbar";
import { useEffect, useState, useCallback } from "react";
import { useNavigate } from 'react-router-dom'
import { loadSession } from "@/Api/User";





export default function Dashboard() {
  const navigate = useNavigate()
  const [meMessage, setMeMessage] = useState('')
  const [auth, setAuth] = useState({ authenticated: false, username: null, sessionId: null })
  const initializeSession = useCallback(async () => {
    try {
      const session = await loadSession()

      if (!session?.authenticated) {
        navigate('/')
        return
      }

      setAuth({
        name: session.name ?? null,
        authenticated: Boolean(session.authenticated),
        email: session.email ?? null,
        sessionId: session.sessionId ?? null,
      })
      setMeMessage(session.message ?? 'Authenticated session loaded.')
    } catch {
      setMeMessage('Backend unavailable. Start the Spring Boot app and try again.')
    }
  }, [navigate])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void initializeSession()
    }, 0)

    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="page">
      <Navbar />
      <main className="page-content">
        <h1>Dashboard</h1>
        <h2>Welcome, {auth.name}!</h2>
      </main>
    </div>
  );
}