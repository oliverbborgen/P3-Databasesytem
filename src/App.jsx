import './App.css'
import {BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from '@/Components/ProtectedRoutes'

import Calendar from './Pages/Calendar/Calendar'

import Createactivity from './Pages/Create_Activity/Createactivity'

import Dashboard from './Pages/Dashboard/Dashboard'

import Activitymap from './Pages/Discover_Activities/Activity_map/Activitymap'
import Specificactivity from './Pages/Discover_Activities/Specific_activity/Specificactivity'
import Discoveractivities from './Pages/Discover_Activities/Discoveractivities'

import Facilities from './Pages/Facilities/Facilities'

import Discovergroups from './Pages/Groups/Discover_groups/Discovergroups'
import Specificgroups from './Pages/Groups/Specific_Groups/Specificgroups' 
import Groups from './Pages/Groups/Groups'

import Signup from './Pages/Login/Signup'
import Login from './Pages/Login/Login'

import Profile from './Pages/Profile/Profile'


//all global code in here

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/Signup" element={<Signup />} />
        <Route path="/" element={<Login />} />

    <Route element={<ProtectedRoute />}>
        <Route path="/Calendar" element={<Calendar />} />
        <Route path="/Createactivity" element={<Createactivity />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Activitymap" element={<Activitymap />} />
        <Route path="/Specificactivity/:ActivityID" element={<Specificactivity />} />
        <Route path="/Discoveractivities" element={<Discoveractivities />} />
        <Route path="/Facilities" element={<Facilities />} />
        <Route path="/Discovergroups" element={<Discovergroups />} />
        <Route path="/Specificgroups/:groupId" element={<Specificgroups />} />
        <Route path="/Groups" element={<Groups />} />
        <Route path="/Profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App
