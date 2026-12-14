import Navbar from "@/Components/Navbar";
import { useEffect, useState, useCallback } from "react";
import { useNavigate } from 'react-router-dom'
import { loadSession } from "@/Api/User";
import {OpenActivity} from "@/Components/SpecificActivity";
import "@/Components/Dasboard.css"
import "@/Components/DiscoverCSS.css"
import "@/App.css"
import {getAllActivities} from "@/Api/Activity.js";
import { ListingMain } from "@/Components/ActivitySideList.jsx"
import {getInformationTagsByInformationId} from "@/Api/InformationTag.js";
import {getAllParticipants} from "@/Api/Participants.js";
import {getGroupById} from "@/Api/Group.js";
import {CreatePosters} from "@/Components/poster"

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

  //  Contains the array of activities tags
  const [activityTags, setActivityTags] = useState([])

  //  Contains the array of activities
  const [groups, setGroups] = useState([])

  //  Contains the array of activities tags
  const [users, setUsers] = useState([])

  function updateSelected(activityId) {
    setSelected(activityId)
    setOpen(true)
  }

  // Fetches all activities from the server
  useEffect(() => {
    (async function () {
      const data = await getAllActivities();
      const limited = []
      const tempTag = []
      const tempUser = []
      const tempGroup = []

      for (let i = 0; i < data.length; i++){
        tempTag.push(await getInformationTagsByInformationId(data[i].information.informationId))
      }

      for (let i = 0; i < data.length; i++){
        const comp = await getAllParticipants(data[i].activityId)
        if(comp != null){
          tempUser.push(comp)
        }
      }

      for (let i = 0; i < data.length; i++){
        if(data[i].groupId != null){
          tempGroup.push(await getGroupById(data[i].groupId))
        }
      }
      for(let i = 0; i < 6; i++){
        if (await data[i] != null){
          limited.push(await data[i])
        }
      }

      setActivityPosts(limited);
      setActivityTags(tempTag)
      setGroups(tempGroup)
      setUsers(tempUser)
    }())
  }, []);

  function CreateTagsList(index){
    const currentTags = activityTags[index]
    const smallList = [];

    if(currentTags.length > 4){
      for (let i = 0; i < 4; i++){
        if(currentTags[i] !== null){
          smallList.push(currentTags[i])
        }
      }
    }else {
      for (let i = 0; i < currentTags.length; i++){
        if(currentTags[i] !== null){
          smallList.push(currentTags[i])
        }
      }
    }
    return(
        <>
          {smallList.map(t => (
              <div className={'activityTag'} key={t.tag.tagId} style={{
                fontSize: '0.65vw'
              }}>
                {t.tag.title}
              </div>
          ))}
        </>
    )
  }

  function getUserByActivityID(actID){
    for (let i = 0; i < users.length; i++){
      for (let h = 0; h < users[i].length; h++){
        if(users[i][h].role === "organiser"  && users[i][h].activity.activityId === actID){
          return(
              <>
                <div className={'creatorName'}>
                  {users[i][h].user.name}
                </div>
                <div className={'creatorEmail'}>
                  {users[i][h].user.email}
                </div>
              </>
          )
        }
      }
    }
  }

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
          <CreatePosters
            activityPosts={activityPosts}
            onSelect={updateSelected}
            groups={groups}
            getUserByActivityID={getUserByActivityID}
            createTagsList={CreateTagsList}
          />
        </div>

        
        <div className="DashboardActivitiesLayout">
          <div className="DashboardActivityCards">
            <div className="DashboardUpcomingGroupsActivities">
              <button onClick={() => navigate('/Myactivities')}>
                See all activities
              </button>
              <div className={'activityListContainer'} >
                <ListingMain version = {2}/>
              </div>
              <div className={'activityListContainer'} style={{left: '80.7%'}}>
                <ListingMain version = {3}/>
              </div>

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