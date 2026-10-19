import './App.css'
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

import Calendar from './Pages/Calendar/Calendar'

import Createactivity from './Pages/Create_Activity/Createactivity'

import Dashboard from './Pages/Dashboard/Dashboard'

import ActivitiesFollowedGroups from './Pages/Discover_Activities/Activities_followed_groups/Activitiesfollowedgroups'
import Activitymap from './Pages/Discover_Activities/Activity_map/Activitymap'
import Bookmarked from './Pages/Discover_Activities/Bookmarked/Bookmarked'
import Myactivities from './Pages/Discover_Activities/My_Activities/Myactivities'
import Specificactivity from './Pages/Discover_Activities/Specific_activity/Specificactivity'
import Specificpoll from './Pages/Discover_Activities/Specific_poll/Specificpoll'
import Discoveractivities from './Pages/Discover_Activities/Discoveractivities'

import Specificequipment from './Pages/Facilities/Equipment/Specific_equipment/Specificequipment'
import Equipment from './Pages/Facilities/Equipment/Equipment'
import Roommap from './Pages/Facilities/Rooms/Room_map/Roommap'
import Specificroom from './Pages/Facilities/Rooms/Specific_room/Specificroom'
import Rooms from './Pages/Facilities/Rooms/Rooms'
import Facilities from './Pages/Facilities/Facilities'

import Discovergroups from './Pages/Groups/Discover_groups/Discovergroups'
import Followedgroups from './Pages/Groups/Followed_groups/Followedgroups'
import Mygroups from './Pages/Groups/My_groups/Mygroups'
import ActivitiesByGroup from './Pages/Groups/Specific_Groups/Activities_by_group/Activitiesbygroup'
import Managegroup from './Pages/Groups/Specific_Groups/Manage_group/Managegroup'
import Specificgroups from './Pages/Groups/Specific_Groups/Specificgroups' 
import Groups from './Pages/Groups/Groups'

import Leaderboard from './Pages/Leaderboard/Leaderboard'

import Login from './Pages/Login/Login'

import Prelogin from './Pages/Pre-login/prelogin'

import Profile from './Pages/Profile/Profile'


//all global code in here

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Prelogin />} />
        <Route path="/Calendar" element={<Calendar />} />
        <Route path="/Createactivity" element={<Createactivity />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Activitiesfollowedgroups" element={<ActivitiesFollowedGroups />} />
        <Route path="/Activitymap" element={<Activitymap />} />
        <Route path="/Bookmarked" element={<Bookmarked />} />
        <Route path="/Myactivities" element={<Myactivities />} />
        <Route path="/Specificactivity" element={<Specificactivity />} />
        <Route path="/Specificpoll" element={<Specificpoll />} />
        <Route path="/Discoveractivities" element={<Discoveractivities />} />
        <Route path="/Specificequipment" element={<Specificequipment />} />
        <Route path="/Equipment" element={<Equipment />} />
        <Route path="/Roommap" element={<Roommap />} />
        <Route path="/Specificroom" element={<Specificroom />} />
        <Route path="/Rooms" element={<Rooms />} />
        <Route path="/Facilities" element={<Facilities />} />
        <Route path="/Discovergroups" element={<Discovergroups />} />
        <Route path="/Followedgroups" element={<Followedgroups />} />
        <Route path="/Mygroups" element={<Mygroups />} />
        <Route path="/Activitiesbygroup" element={<ActivitiesByGroup />} />
        <Route path="/Managegroup" element={<Managegroup />} />
        <Route path="/Specificgroups" element={<Specificgroups />} />
        <Route path="/Groups" element={<Groups />} />
        <Route path="/Leaderboard" element={<Leaderboard />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App
