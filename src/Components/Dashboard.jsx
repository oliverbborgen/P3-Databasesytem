import Navbar from "@/Components/Navbar";
import { useEffect, useState, useCallback } from "react";
import { useNavigate } from 'react-router-dom'
import { loadSession } from "@/Api/User";
import {randomNumber} from "@/Components/DiscoverComp";
import {OpenActivity} from "@/Components/SpecificActivity";
import "@/Components/Dasboard.css"
import "@/Components/DiscoverCSS.css"
import "@/App.css"
import {getAllActivities} from "@/Api/Activity.js";

// Splits the first part of the string
function splitStringDate(string){
  let newString = []
  newString = string.split("T");
  let date = newString[0];
  return(date)
}

// Splits the second part of the string
function splitStringTime(string){
  let newString = []
  newString = string.split("T");
  let time = newString[1];
  // This subtracks a part of a string into a new string
  // Used to remove the seconds from the time
  let newTime = time.substring(0,5)
  return(newTime)
}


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

  //  Contains the array of activities
  const [activityPosts, setActivityPosts] = useState([])
  const [selected, setSelected] = useState(null)
  const [isOpen, setOpen] = useState(false)

  function updateSelected(activityId) {
    setSelected(activityId)
    setOpen(true)
  }

  // Fetches all activities from the server
  useEffect(() => {
    (async function () {
      const data = await getAllActivities();
      const temp = [];
      for(let i = 0; i < 6; i++){
        if (await data[i] != null){
          temp.push(await data[i])
        }
      }
      setActivityPosts(await temp);
    }())
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void initializeSession()
    }, 0)

    return () => window.clearTimeout(timer)
  }, [])

  if (isOpen) {
    return (
      <div className="page">
        <Navbar />
        <OpenActivity ID={selected} onBack={() => setOpen(false)} />
      </div>
    );
  }

  // Creates the activity posters
  function CreatePosters(){
    return(
        <>
          {activityPosts.map(p => (
              <div
                  key={p.activityId}
                  className="poster-card"
                  style={{
                    width: '33.33%',
                    height: '48%',
                    left: '0%',
                  }}
              >
                <button className="poster" style={{
                  zIndex: randomNumber(1020,1030),
                  rotate: randomNumber(-5, 5) + 'deg',
                  top: randomNumber(8, 12) + '%',
                  left: '20%',
                  width: '55%'
                }}
                onClick={() => updateSelected(p.activityId)}
                >
                  <div>
                    <div className={'headerPanel'}>
                      <div className={'headerTitle'}>
                        {p.information.name}
                      </div>
                      <div className={'headerDate'} style={{left: '-30%'}}>
                        {splitStringDate(p.startDate)}
                      </div>
                      <div className={'headerDate'} style={{left: '30%'}}>
                        {splitStringTime(p.startDate)}
                      </div>
                      <div className={"pin"}></div>
                    </div>
                  </div>
                  <span className={'hover-button--on'}>
                    <div className={'infoOverlay'} ></div>
                      <div className={'creatorBackground'}>
                        {p.groupId != null ?
                            <>
                              <div className={'creatorName'}>
                                Group Name
                              </div>
                            </>
                            :
                            <>
                              <div className={'creatorName'}>
                                Jacob
                              </div>
                              <div className={'creatorEmail'}>
                                123@student.aau.dk
                              </div>
                            </>
                        }
                        <div className={'creatorImage'}></div>
                      </div>
                    <div className={'addressBackground'}>
                      <div className={'addressText'}>
                        {p.location}
                      </div>
                    </div>
                    <div className={'tagsContainer'}>
                      <div className={'tagsCard'}>
                        <div className={'tags'}>
                          Sport Party
                        </div>
                      </div>
                    </div>
                  </span>
                  <span className={'hover-button--off'}></span>
                </button>
              </div>
          ))}
        </>
    );
  }


  return (
    <div className="page">
      <Navbar />
      <main className="page-content">
      </main>
      <div className="DashboardContentLayout">
        <div className="PosterBoardBackground">
          <div className="DiscoverText">
            <h1>Discover</h1>
          </div>
        </div>
        <div className={'discoverContainer'}>
          <CreatePosters/>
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