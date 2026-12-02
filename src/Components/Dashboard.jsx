import Navbar from "@/Components/Navbar";
import { useEffect, useState, useCallback } from "react";
import { useNavigate } from 'react-router-dom'
import { loadSession } from "@/Api/User";
import { Discover } from "@/Components/DiscoverComp";
import "@/Components/Dasboard.css"
import "@/App.css"

export default function Dashboard() {
  const navigate = useNavigate()
  const [meMessage, setMeMessage] = useState('')
  const [auth, setAuth] = useState({ authenticated: false, username: null, sessionId: null })
  const initializeSession = useCallback(async () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem('user') || 'null')

      if (import.meta.env.DEV && storedUser?.isAdmin) {
        setAuth({
          name: storedUser.name,
          authenticated: true,
          email: storedUser.email,
          sessionId: null,
        })
        setMeMessage('Development session loaded.')
        return
      }

      const session = await loadSession()

      if (!session?.authenticated) {
        navigate('/login')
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
        {/* <h1>Dashboard</h1> */}
        <h1>Welcome, {auth.name}!</h1>
      </main>
      <div className="DashboardContentLayout">
        <div className="PosterBoardBackground">
          <div className="DiscoverText">
            <h1>Discover</h1>
          </div>
          <Discover limit={8} />
        </div>
        
        <div className="DashboardActivitiesLayout">
          <div className="DashboardActivityCards">
            <div className="DashboardUpcomingGroupsActivities">
              <button onClick={() => navigate('/Myactivities')}>
                See all activities
              </button>
            </div>
            <div className="DashboardUpcomingGroupsActivities">
              <button onClick={() => navigate('/Activitiesfollowedgroups')}>
                See all group activities
              </button>
            </div>
          </div>
          <div className="DashboardPatchNotes">
            <h2>Patch notes</h2>
            <ul>
              <li>Added bulletin board to dashboard</li>
              <li>Updated logo</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}


/* <div className="menu-icon-placement" data-no-close="true">
    <button onClick={() => setOpenSidebar(!openSidebar)}><img src={BurgerMenuWhite} className="menu-image-size" /></button> 
</div> 
*/