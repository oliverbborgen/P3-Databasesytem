import { Link, useLocation, useNavigate } from "react-router-dom";
import CreateActivity from "@/Components/CreateActivity";
import { useState, useEffect, useRef } from 'react'
import Logo from "@/assets/Logo.png";
import { logoutUser } from "@/Api/User";
import "./Navbar.css";
import {
  TrophyFill,
  PeopleFill,
  CalendarFill,
  BuildingFill,
  Globe,
  Search,
  PlusSquare,
  BellFill,
  PersonFill,
} from 'react-bootstrap-icons';
import NotificationTray from "./NotificationTray";


const navLinks = [
  { to: "/Dashboard", label: "Dashboard" },
  { to: "/Discoveractivities", label: "Discover activities" },
  { to: "/Activitymap", label: "Activity map" },
  { to: "/Activitiesfollowedgroups", label: "Followed groups' activities" },
  { to: "/Myactivities", label: "My activities" },
  { to: "/Bookmarked", label: "Bookmarked" },
  { to: "/Specificactivity", label: "Specific activity" },
  { to: "/Specificpoll", label: "Specific poll" },
  { to: "/Createactivity", label: "Create activity" },
  { to: "/Calendar", label: "Calendar" },
  { to: "/Facilities", label: "Facilities" },
  { to: "/Equipment", label: "Equipment" },
  { to: "/Specificequipment", label: "Specific equipment" },
  { to: "/Rooms", label: "Rooms" },
  { to: "/Roommap", label: "Room map" },
  { to: "/Specificroom", label: "Specific room" },
  { to: "/Groups", label: "Groups" },
  { to: "/Discovergroups", label: "Discover groups" },
  { to: "/Followedgroups", label: "Followed groups" },
  { to: "/Mygroups", label: "My groups" },
  { to: "/Specificgroups", label: "Specific group" },
  { to: "/Activitiesbygroup", label: "Activities by group" },
  { to: "/Managegroup", label: "Manage group" },
  { to: "/Leaderboard", label: "Leaderboard" },
  { to: "/Profile", label: "Profile" },
];

export default function Navbar() {
  // Use useNavigate to navigate to the login page after you logout
  const navigate = useNavigate();

  async function handleLogout(event) {
    event.preventDefault();
    try {
      await logoutUser();
      navigate("/Login");
    } catch (error) {
      window.alert(error instanceof Error ? error.message : "Logout failed");
    }
  }
  const [trayOpen, setTrayOpen] = useState(false);
  const [inviteCount, setInviteCount] = useState(0);
  const trayRef = useRef(null);

  // close the tray when clicking outside it
  useEffect(() => {
    if (!trayOpen) return;
    const handleClickOutside = (e) => {
      if (trayRef.current && !trayRef.current.contains(e.target)) {
        setTrayOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [trayOpen]);

  const { pathname } = useLocation();
  const [expanded, setExpanded] = useState(false);
  const detailsRef = useRef(null);
  
useEffect(() => {
  if(!expanded) return;
  const handleClickOutside = (e) => {
      if (detailsRef.current && !detailsRef.current.contains(e.target)) {
      setExpanded(false)            
      }
  };
          document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [expanded]);


  return (
    <div className="header">
      <div className= "left-header">
        <Link to="/Dashboard" className="nav-btn logo-btn">
          <img src={Logo} className="logo-image" />
        </Link>

        <Link to="/Leaderboard" className="nav-btn">
          <TrophyFill size={16} />
        </Link>

        <div className="dropdown">
          <button className="nav-btn">
            <PeopleFill size={16} />
          </button>
          <div className="dropdown-content">
            <Link to="/Discovergroups" className="dropdown-item">
              Groups
            </Link>
            <Link to="/Followedgroups" className="dropdown-item">
              Followed groups
            </Link>
            <Link to="/Mygroups" className="dropdown-item">
              My groups
            </Link>
          </div>
        </div>

        <Link to="/Calendar" className="nav-btn">
          <CalendarFill size={16} />
        </Link>

        <Link to="/Facilities" className="nav-btn">
          <BuildingFill size={16} />
        </Link>

        <div className="dropdown">
          <button className="nav-btn">
            <Globe size={16} />
          </button>
          <div className="dropdown-content">
            <Link to="/Discoveractivities" className="dropdown-item">Discover</Link>
            <Link to="/Bookmarked" className="dropdown-item">Upcoming activities</Link>
            <Link to="/Activitiesfollowedgroups" className="dropdown-item">Followed groups' activities</Link>
            <Link to="/Myactivities" className="dropdown-item">Activities by me</Link>
            <Link to="/Activitymap" className="dropdown-item">Activity map</Link>
          </div>
        </div>
      </div>

      <div className="search-container">
        <Search size={14} className="search-icon" />
        <input className="search-bar" placeholder="Search" />
      </div>

      <div className="right-header">
        <div ref={detailsRef}>
          <button className="nav-btn" onClick={() => setExpanded((current) => !current)}>
            <PlusSquare size={16} />
          </button>
          <CreateActivity expanded={expanded} setExpanded={setExpanded} />
        </div>
        
        <div className="notificationWrapper" ref={trayRef}>
          <button className="nav-btn" onClick={() => setTrayOpen((current) => !current)}>
            <BellFill size={16} />
            {inviteCount > 0 && <span className="notificationBadge">{inviteCount}</span>}
          </button>
          <NotificationTray open={trayOpen} onCountChange={setInviteCount} />
        </div>

        <div className="dropdown dropdown-right">
          <button className="nav-btn">
            <PersonFill size={16} />
          </button>
          <div className="dropdown-content">
            <Link to="/Profile" className="dropdown-item">My account</Link>
            <Link to="/Profile" className="dropdown-item">Settings</Link>
            <Link to="/Profile" className="dropdown-item">Activities by me</Link>
            <Link to="/Profile" className="dropdown-item">Polls by me</Link>
            <Link to="/Profile" className="dropdown-item">Groups by me</Link>
            <Link to="/Profile" className="dropdown-item">Terms of Service</Link>
            <Link to="/Login" className="dropdown-item" onClick={handleLogout}>Log out</Link>
          </div>
        </div>
      </div>
    </div>
  );
}