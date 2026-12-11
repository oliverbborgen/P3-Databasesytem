import { Link, useLocation, useNavigate } from "react-router-dom";
import CreateActivity from "@/Components/CreateActivity";
import { useState, useEffect, useRef } from 'react'
import { logoutUser } from "@/Api/User";
import "./Navbar.css";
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
          <svg width="26" height="27" viewBox="0 0 46 47" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="DashboardIcon">
              <g id="navbarIcon">
                <path id="Compass" d="M17.5 26.6924C16.4325 26.6924 15.575 27.5499 15.575 28.6174C15.575 29.6849 16.4325 30.5424 17.5 30.5424C18.5675 30.5424 19.425 29.6849 19.425 28.6174C19.425 27.5499 18.5675 26.6924 17.5 26.6924ZM17.5 11.1174C7.84 11.1174 0 18.9574 0 28.6174C0 38.2774 7.84 46.1174 17.5 46.1174C27.16 46.1174 35 38.2774 35 28.6174C35 18.9574 27.16 11.1174 17.5 11.1174ZM21.6404 31.788C21.4416 32.2155 21.0981 32.559 20.6706 32.7578L8.24204 38.5396C7.8192 38.7363 7.38109 38.2982 7.5778 37.8754L13.3596 25.4468C13.5584 25.0194 13.9019 24.6759 14.3294 24.477L26.758 18.6952C27.1808 18.4985 27.6189 18.9366 27.4222 19.3595L21.6404 31.788Z"/>
                <path id="Star" d="M36.8663 0C36.8663 0 37.4247 4.61219 39.3591 6.54661C41.2935 8.48103 45.9057 9.03943 45.9057 9.03943C45.9057 9.03943 41.2935 9.59783 39.3591 11.5322C37.4247 13.4667 36.8663 18.0789 36.8663 18.0789C36.8663 18.0789 36.3079 13.4667 34.3735 11.5322C32.439 9.59783 27.8268 9.03943 27.8268 9.03943C27.8268 9.03943 32.439 8.48103 34.3735 6.54661C36.3079 4.61219 36.8663 0 36.8663 0Z"/>
              </g>
            </g>
          </svg>
        </Link>

        <Link to="/Leaderboard" className="nav-btn">
          <svg width="28" height="30" viewBox="0 0 38 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="LeaderboardIcon">
              <g id="navbarIcon">
                <path id="2ndPillar" d="M9.79199 11.6846C10.6204 11.6846 11.292 12.3561 11.292 13.1846V38.4541C11.292 39.2825 10.6204 39.9541 9.79199 39.9541H1.5C0.671573 39.9541 0 39.2825 0 38.4541V13.1846C0 12.3561 0.671573 11.6846 1.5 11.6846H9.79199ZM5.76562 16.6045C5.37249 16.6045 5.01927 16.6777 4.70605 16.8242C4.39275 16.9642 4.14272 17.1679 3.95605 17.4346C3.77605 17.7012 3.67935 18.0078 3.66602 18.3545V18.7842C3.66602 18.8508 3.69904 18.8847 3.76562 18.8848H4.53613C4.60255 18.8846 4.63574 18.8507 4.63574 18.7842V18.4844C4.6291 18.1712 4.72902 17.9179 4.93555 17.7246C5.14219 17.5313 5.41902 17.4346 5.76562 17.4346C6.11229 17.4346 6.38904 17.5313 6.5957 17.7246C6.80901 17.9113 6.91602 18.1613 6.91602 18.4746C6.91594 18.8813 6.60528 19.4544 5.98535 20.1943L5.2959 21.0244C4.48256 21.9844 3.96202 22.5945 3.73535 22.8545C3.70216 22.8878 3.68555 22.928 3.68555 22.9746V23.584C3.68555 23.6507 3.71947 23.6846 3.78613 23.6846H7.97559C8.04225 23.6846 8.07617 23.6507 8.07617 23.584V22.9541C8.07605 22.8877 8.04213 22.8545 7.97559 22.8545H4.96582C4.96222 22.8545 4.95885 22.8543 4.95571 22.8538C4.94097 22.8516 4.93003 22.838 4.93065 22.8231C4.93117 22.8104 4.93985 22.7999 4.94834 22.7905C5.31076 22.3884 5.67373 21.9796 6.03613 21.5645C6.40273 21.1379 6.71873 20.754 6.98535 20.4141C7.58533 19.6608 7.88574 19.0074 7.88574 18.4541C7.88568 18.1011 7.79908 17.7847 7.62598 17.5049C7.45266 17.2249 7.20569 17.0047 6.88574 16.8447C6.56574 16.6847 6.19229 16.6045 5.76562 16.6045Z"/>
                <path id="3rdPillar" d="M36.375 23.3662C37.2034 23.3662 37.875 24.0378 37.875 24.8662V38.4541C37.875 39.2825 37.2034 39.9541 36.375 39.9541H28.083C27.2546 39.9541 26.583 39.2825 26.583 38.4541V24.8662C26.583 24.0378 27.2546 23.3662 28.083 23.3662H36.375ZM30.3584 28.3662C30.2921 28.3663 30.2589 28.3995 30.2588 28.4658V29.0957C30.2588 29.1622 30.292 29.1962 30.3584 29.1963H33.0186C33.068 29.1963 33.022 29.2643 32.9883 29.3004L31.3291 31.0762C31.3091 31.1028 31.2988 31.1265 31.2988 31.1465C31.299 31.1948 31.3327 31.2354 31.3613 31.2744L31.6992 31.7363C31.7191 31.7693 31.7453 31.786 31.7783 31.7861C31.7916 31.7861 31.8122 31.7799 31.8389 31.7666C32.0121 31.6667 32.1553 31.6163 32.2686 31.6162C32.7486 31.6162 33.0819 31.823 33.2686 32.2363C33.3752 32.503 33.4287 32.8065 33.4287 33.1465C33.4287 33.4662 33.3854 33.7259 33.2988 33.9258C33.1255 34.3858 32.785 34.6162 32.2783 34.6162C32.0053 34.6161 31.7754 34.543 31.5889 34.3965C31.409 34.2499 31.2854 34.0531 31.2188 33.8066C31.1788 33.6933 31.152 33.5163 31.1387 33.2764C31.1387 33.2098 31.1055 33.1759 31.0391 33.1758H30.2686C30.202 33.1758 30.1689 33.2098 30.1689 33.2764C30.1823 33.6229 30.2255 33.8895 30.2988 34.0762C30.4388 34.496 30.6818 34.8295 31.0283 35.0762C31.3815 35.3228 31.7985 35.4462 32.2783 35.4463C32.7583 35.4463 33.1688 35.3362 33.5088 35.1162C33.8487 34.8896 34.0916 34.5695 34.2383 34.1562C34.3449 33.8562 34.3984 33.5291 34.3984 33.1758C34.3984 32.7493 34.3325 32.3725 34.1992 32.0459C34.0726 31.7526 33.8925 31.519 33.6592 31.3457C33.4301 31.1689 33.1491 31.0635 32.8171 31.0282C32.805 31.0269 32.7888 31.0233 32.7778 31.0181C32.7617 31.0105 32.7509 30.996 32.7584 30.9798C32.7605 30.9751 32.7639 30.9705 32.7686 30.9658L34.2891 29.3066C34.3223 29.2601 34.3387 29.2198 34.3389 29.1865V28.4658C34.3388 28.3994 34.3048 28.3662 34.2383 28.3662H30.3584Z"/>
                <path id="1stPillar" d="M23.083 0.000976562C23.9114 0.000976562 24.583 0.672549 24.583 1.50098V38.4541C24.583 39.2825 23.9114 39.9541 23.083 39.9541H14.792C13.9636 39.9541 13.292 39.2825 13.292 38.4541V1.50098C13.292 0.67255 13.9636 0.000976562 14.792 0.000976562H23.083ZM18.7676 5C18.721 5 18.6776 5.01035 18.6377 5.03027L17.4971 5.59961C17.4572 5.61294 17.4376 5.65325 17.4375 5.71973L17.4775 6.29004C17.4842 6.34315 17.5071 6.36995 17.5469 6.37012C17.5669 6.37012 17.5843 6.36702 17.5977 6.36035L18.6475 6C18.6667 5.99044 18.6936 6.00336 18.6968 6.02459C18.6971 6.02642 18.6973 6.02832 18.6973 6.03027V11.9004C18.6974 11.9667 18.7306 11.9999 18.7969 12H19.5576C19.6239 11.9999 19.6571 11.9667 19.6572 11.9004V5.09961C19.6571 5.03332 19.6239 5.00012 19.5576 5H18.7676Z"/>
              </g>            
            </g>
          </svg>
        </Link>

        <div className="dropdown">
          <Link to="/Discovergroups" className="nav-btn">
            <svg width="34" height="22" viewBox="0 0 44 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g id="navbarIcon">
                <path id="GroupsIcon" d="M21.625 12.3428C23.8774 12.3428 25.9485 13.114 27.5938 14.4033H27.5947C27.6024 14.4093 27.6096 14.4159 27.6172 14.4219C28.4389 15.0699 29.1529 15.8472 29.7285 16.7246C29.7644 16.7793 29.8001 16.8342 29.835 16.8896C29.88 16.9614 29.9246 17.0334 29.9678 17.1064C30.0115 17.1803 30.0539 17.255 30.0957 17.3301C30.1198 17.3734 30.1445 17.4163 30.168 17.46C30.2211 17.559 30.2715 17.6597 30.3213 17.7607C30.3451 17.8091 30.3686 17.8575 30.3916 17.9062C30.4361 18.0005 30.479 18.0955 30.5205 18.1914C30.5423 18.2419 30.563 18.2928 30.584 18.3438C30.6845 18.5874 30.7757 18.8357 30.8564 19.0889C30.867 19.122 30.8775 19.1552 30.8877 19.1885C30.925 19.3102 30.9596 19.433 30.9922 19.5566C31.0025 19.5956 31.0127 19.6346 31.0225 19.6738C31.0533 19.797 31.0823 19.9209 31.1084 20.0459C31.1143 20.0741 31.1194 20.1025 31.125 20.1309C31.1827 20.4204 31.2276 20.7144 31.2588 21.0127C31.2605 21.0293 31.262 21.0459 31.2637 21.0625C31.2953 21.3808 31.3135 21.7036 31.3135 22.0303V28.6113H31.3125V29.6279C31.3125 30.4563 30.6409 31.1279 29.8125 31.1279H13.4375C12.6091 31.1279 11.9375 30.4563 11.9375 29.6279V22.0303C11.9375 21.7156 11.9531 21.4046 11.9824 21.0977C11.9865 21.0553 11.9905 21.0129 11.9951 20.9707C12.009 20.8433 12.0252 20.7167 12.0439 20.5908C12.0491 20.5559 12.055 20.5211 12.0605 20.4863C12.1046 20.2115 12.1598 19.9404 12.2266 19.6738C12.2364 19.6347 12.2466 19.5956 12.2568 19.5566C12.2867 19.4435 12.3187 19.3312 12.3525 19.2197C12.3695 19.1638 12.3874 19.1082 12.4053 19.0527C12.441 18.9422 12.478 18.8324 12.5176 18.7236C12.5297 18.6903 12.5422 18.6572 12.5547 18.624C12.5924 18.5239 12.632 18.4247 12.6729 18.3262C12.6858 18.295 12.6977 18.2634 12.7109 18.2324C12.7578 18.1227 12.8066 18.0139 12.8574 17.9062C12.8692 17.8812 12.8806 17.856 12.8926 17.8311L12.9482 17.7197C12.9887 17.6386 13.0306 17.5583 13.0732 17.4785C13.1125 17.4049 13.1532 17.3322 13.1943 17.2598C13.2113 17.2298 13.2278 17.1996 13.2451 17.1699C13.3145 17.0506 13.3867 16.9334 13.4609 16.8174C13.4739 16.7972 13.4869 16.777 13.5 16.7568C15.2276 14.1007 18.2203 12.3428 21.625 12.3428ZM9.6875 12.3428C10.7947 12.3428 11.8577 12.531 12.8486 12.873C10.4398 15.1823 8.93762 18.4299 8.9375 22.0303V28.6113H1.5C0.671573 28.6113 0 27.9398 0 27.1113V22.0303C0.000222703 16.6801 4.33731 12.3428 9.6875 12.3428ZM33.5635 12.3428C38.9134 12.343 43.2508 16.6803 43.251 22.0303V27.1113C43.251 27.9396 42.5792 28.6111 41.751 28.6113H34.3135V22.0303C34.3134 18.43 32.8111 15.1822 30.4023 12.873C31.3932 12.5311 32.4565 12.3428 33.5635 12.3428ZM8.11816 3.24707C10.2271 3.24707 11.9373 4.95657 11.9375 7.06543C11.9375 9.17446 10.2272 10.8848 8.11816 10.8848C6.00931 10.8846 4.2998 9.17433 4.2998 7.06543C4.30001 4.9567 6.00943 3.24727 8.11816 3.24707ZM35.1318 3.24707C37.2406 3.24726 38.95 4.95669 38.9502 7.06543C38.9502 9.17434 37.2407 10.8846 35.1318 10.8848C33.0228 10.8848 31.3125 9.17446 31.3125 7.06543C31.3127 4.95657 33.0229 3.24707 35.1318 3.24707ZM21.625 0C24.4062 0 26.6611 2.25494 26.6611 5.03613C26.6611 7.81728 24.4062 10.0723 21.625 10.0723C18.8439 10.0722 16.5899 7.81723 16.5898 5.03613C16.5898 2.25499 18.8439 7.8338e-05 21.625 0Z"/>
              </g>
            </svg>
          </Link>
          <div className="dropdown-content">
            <Link to="/Discovergroups" className="dropdown-item">
              Groups
            </Link>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 246 1" fill="none"> 
              <g id="seperator">
                <path d="M0.5 0.5L245.5 0.5" stroke-linecap="round" stroke="var(--DarkPaper, #EEDDB4)"/>
              </g>
            </svg>
            <Link to="/Followedgroups" className="dropdown-item">
              Followed groups
            </Link>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 246 1" fill="none"> 
              <g id="seperator">
                <path d="M0.5 0.5L245.5 0.5" stroke-linecap="round" stroke="var(--DarkPaper, #EEDDB4)"/>
              </g>
            </svg>
            <Link to="/Mygroups" className="dropdown-item">
              My groups
            </Link>
          </div>
        </div>

        <Link to="/Calendar" className="nav-btn">
          <svg width="27" height="26" viewBox="0 0 37 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="navbarIcon">
              <path id="CalendarIcon" d="M33.2446 3.23442H31.3977V1.61721C31.3977 0.727744 30.5666 0 29.5508 0C28.535 0 27.7039 0.727744 27.7039 1.61721V3.23442H9.23462V1.61721C9.23462 0.727744 8.4035 0 7.3877 0C6.37189 0 5.54077 0.727744 5.54077 1.61721V3.23442H3.69385C1.66223 3.23442 0 4.68991 0 6.46884V32.3442C0 34.1231 1.66223 35.5786 3.69385 35.5786H33.2446C35.2762 35.5786 36.9385 34.1231 36.9385 32.3442V6.46884C36.9385 4.68991 35.2762 3.23442 33.2446 3.23442ZM31.3977 32.3442H5.54077C4.52496 32.3442 3.69385 31.6164 3.69385 30.727V11.3205H33.2446V30.727C33.2446 31.6164 32.4135 32.3442 31.3977 32.3442Z"/>
            </g>
          </svg>
        </Link>

        <Link to="/Facilities" className="nav-btn">
          <svg width="30" height="23" viewBox="0 0 40 33" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="navbarIcon">
              <path id="FacilitiesIcon" d="M10.6182 6.96387C11.8727 6.05477 13.5642 6.05477 14.8369 6.96387L23.9277 13.4551C24.8911 14.1459 25.455 15.2364 25.4551 16.418V30.9092C25.4551 31.9092 24.6367 32.7275 23.6367 32.7275H16.3643V21.8184H9.09082V32.7275H1.81836C0.818349 32.7275 0 31.9092 0 30.9092V16.418C0.000125295 15.2363 0.563893 14.1459 1.52734 13.4551L10.6182 6.96387ZM36.4189 0C38.4007 0.000133979 40.001 1.60028 40.001 3.58203V29.1455C40.001 31.1273 38.4007 32.7274 36.4189 32.7275H29.0918V25.4551H32.7275V21.8184H29.0918V18.1816H32.7275V14.5459H28.8545C28.4181 12.9277 27.4365 11.473 26.0547 10.4912L16.9639 4C16.8184 3.90911 16.6728 3.83601 16.5273 3.74512L16.3643 3.58203C16.3643 1.60035 17.9637 0.00025911 19.9453 0H36.4189ZM29.0918 7.27246V10.9092H32.7275V7.27246H29.0918Z"/>
            </g>
          </svg>
        </Link>

        <div className="dropdown">
          <Link to="/Discoveractivities"  className="nav-btn">
              <svg width="20" height="27" viewBox="0 0 30 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g id="navbarIcon">
                  <path id="ActivitiesIcon" d="M29.334 24.1445C29.334 25.1161 28.9488 26.0512 28.2705 26.7295L19.415 35.585C18.7185 36.2813 17.7839 36.6659 16.8125 36.666L3.66699 36.666C1.65047 36.666 0.000173945 35.0165 -1.44248e-06 33L-1.59478e-07 3.64844C-7.13314e-08 1.63187 1.63191 0.00016156 3.64844 -1.12275e-06L25.667 -1.6029e-07C27.6835 -7.21433e-08 29.3338 1.6495 29.334 3.66602L29.334 24.1445ZM15.3008 4.33301C15.3008 3.78316 14.8506 3.33325 14.3008 3.33301L5.30078 3.33301C4.75078 3.33301 4.30078 3.78301 4.30078 4.33301C4.30078 4.88301 4.75078 5.33301 5.30078 5.33301L14.3008 5.33301C14.8506 5.33276 15.3008 4.88286 15.3008 4.33301ZM15.3008 8.33301C15.3008 7.78316 14.8506 7.33325 14.3008 7.33301L5.30078 7.33301C4.75078 7.33301 4.30078 7.78301 4.30078 8.33301C4.30078 8.88301 4.75078 9.33301 5.30078 9.33301L14.3008 9.33301C14.8506 9.33276 15.3008 8.88286 15.3008 8.33301ZM11.3008 12.333C11.3008 11.7832 10.8506 11.3333 10.3008 11.333L5.30078 11.333C4.75078 11.333 4.30078 11.783 4.30078 12.333C4.30078 12.883 4.75078 13.333 5.30078 13.333L10.3008 13.333C10.8506 13.3328 11.3008 12.8829 11.3008 12.333ZM18.6006 10.9131L13.4404 16.0732C13.3505 16.1632 13.3008 16.283 13.3008 16.4229L13.3008 17.833C13.3008 18.113 13.5208 18.333 13.8008 18.333L15.21 18.333C15.34 18.333 15.4705 18.2826 15.5605 18.1826L20.7207 13.0234L18.6006 10.9131ZM18.334 23.833C17.3258 23.833 16.5002 24.6578 16.5 25.666L16.5 33.916L26.584 23.833L18.334 23.833ZM22.1406 11.6133C22.5305 11.2233 22.5304 10.5931 22.1406 10.2031L21.4307 9.49316C21.3382 9.40054 21.2283 9.32655 21.1074 9.27637C20.9865 9.22622 20.8565 9.20023 20.7256 9.20019C20.5947 9.20019 20.4647 9.22622 20.3437 9.27637C20.2228 9.32655 20.113 9.40046 20.0205 9.49316L19.3105 10.2031L21.4307 12.3232L22.1406 11.6133Z"/>
                </g>
              </svg>
          </Link>
          <div className="dropdown-content">
            <Link to="/Discoveractivities" className="dropdown-item">Discover</Link>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 246 1" fill="none"> 
              <g id="seperator">
                <path d="M0.5 0.5L245.5 0.5" stroke-linecap="round" stroke="var(--DarkPaper, #EEDDB4)"/>
              </g>
            </svg>
            <Link to="/Bookmarked" className="dropdown-item">Upcoming activities</Link>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 246 1" fill="none"> 
              <g id="seperator">
                <path d="M0.5 0.5L245.5 0.5" stroke-linecap="round" stroke="var(--DarkPaper, #EEDDB4)"/>
              </g>
            </svg>
            <Link to="/Activitiesfollowedgroups" className="dropdown-item">Followed groups' activities</Link>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 246 1" fill="none"> 
              <g id="seperator">
                <path d="M0.5 0.5L245.5 0.5" stroke-linecap="round" stroke="var(--DarkPaper, #EEDDB4)"/>
              </g>
            </svg>
            <Link to="/Myactivities" className="dropdown-item">Activities by me</Link>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 246 1" fill="none"> 
              <g id="seperator">
                <path d="M0.5 0.5L245.5 0.5" stroke-linecap="round" stroke="var(--DarkPaper, #EEDDB4)"/>
              </g>
            </svg>
            <Link to="/Activitymap" className="dropdown-item">Activity map</Link>
          </div>
        </div>
      </div>

      <div className="search-container">
        <svg width="30" height="" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g id="navbarIcon">
            <path id="SearchIcon" d="M27.5598 24.253H25.8182L25.2009 23.6578C26.5787 22.0572 27.5856 20.1719 28.1496 18.1368C28.7137 16.1016 28.8209 13.967 28.4636 11.8856C27.4275 5.75699 22.313 0.86294 16.1403 0.1134C13.9702 -0.161139 11.7661 0.0643971 9.69654 0.77275C7.62701 1.4811 5.74695 2.6535 4.20023 4.20023C2.6535 5.74695 1.4811 7.62701 0.77275 9.69654C0.0643971 11.7661 -0.161139 13.9702 0.1134 16.1403C0.86294 22.313 5.75699 27.4275 11.8856 28.4636C13.967 28.8209 16.1016 28.7137 18.1368 28.1496C20.1719 27.5856 22.0572 26.5787 23.6578 25.2009L24.253 25.8182V27.5598L33.6222 36.929C34.5261 37.8329 36.0031 37.8329 36.907 36.929C37.8108 36.0252 37.8108 34.5481 36.907 33.6443L27.5598 24.253ZM14.3326 24.253C8.84333 24.253 4.41223 19.8219 4.41223 14.3326C4.41223 8.84334 8.84333 4.41223 14.3326 4.41223C19.8219 4.41223 24.253 8.84334 24.253 14.3326C24.253 19.8219 19.8219 24.253 14.3326 24.253Z" fill="#954F96"/>
          </g>
        </svg>
        <input className="search-bar" placeholder="Search" />
      </div>

      <div className="right-header">
        <div ref={detailsRef}>
          <button className="nav-btn" onClick={() => setExpanded((current) => !current)}>
            <svg width="23" height="23" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g id="navbarIcon">
                <path id="CreateIcon" d="M16.25 0C7.28 0 0 7.28 0 16.25C0 25.22 7.28 32.5 16.25 32.5C25.22 32.5 32.5 25.22 32.5 16.25C32.5 7.28 25.22 0 16.25 0ZM22.75 17.875H17.875V22.75C17.875 23.6437 17.1437 24.375 16.25 24.375C15.3562 24.375 14.625 23.6437 14.625 22.75V17.875H9.75C8.85625 17.875 8.125 17.1437 8.125 16.25C8.125 15.3562 8.85625 14.625 9.75 14.625H14.625V9.75C14.625 8.85625 15.3562 8.125 16.25 8.125C17.1437 8.125 17.875 8.85625 17.875 9.75V14.625H22.75C23.6437 14.625 24.375 15.3562 24.375 16.25C24.375 17.1437 23.6437 17.875 22.75 17.875Z"/>
              </g>
            </svg>
          </button>
          <CreateActivity expanded={expanded} setExpanded={setExpanded} />
        </div>
        
        <div className="notificationWrapper" ref={trayRef}>
          <button className="nav-btn" onClick={() => setTrayOpen((current) => !current)}>
            <svg width="19" height="28" viewBox="0 0 29 38" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g id="navbarIcon">
              <path id="NotificationsIcon" d="M14.4646 37.1794C16.5619 37.1794 18.2779 35.4634 18.2779 33.3661H10.6514C10.6514 34.3774 11.0531 35.3473 11.7682 36.0625C12.4834 36.7776 13.4533 37.1794 14.4646 37.1794ZM25.9044 25.7396V16.2064C25.9044 10.353 22.7776 5.45297 17.3246 4.15646V2.85995C17.3246 1.27744 16.0471 0 14.4646 0C12.8821 0 11.6047 1.27744 11.6047 2.85995V4.15646C6.13264 5.45297 3.02483 10.334 3.02483 16.2064V25.7396L0.565273 28.1991C-0.635906 29.4003 0.203013 31.4594 1.89992 31.4594H27.0103C28.7072 31.4594 29.5652 29.4003 28.364 28.1991L25.9044 25.7396Z"/>
              </g>
            </svg>
            {inviteCount > 0 && <span className="notificationBadge">{inviteCount}</span>}
          </button>
          <NotificationTray open={trayOpen} onCountChange={setInviteCount} />
        </div>

        <div className="dropdown dropdown-right">
          <Link to="/Profile" className="nav-btn">
            <svg width="31" height="28" viewBox="0 0 41 38" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g id="navbarIcon">
                <path id="ProfileIcon" d="M20.1602 0C31.2944 0 40.3211 9.02601 40.3213 20.1602C40.3213 27.5462 36.3482 34.0034 30.4238 37.5146V35.0488C30.4236 29.3808 25.8291 24.7864 20.1611 24.7861C14.4929 24.7861 9.89771 29.3807 9.89746 35.0488V37.5156C3.97273 34.0044 0 27.5464 0 20.1602C0.000212341 9.02612 9.02611 0.000179367 20.1602 0ZM20.1611 11.709C17.2148 11.709 14.8255 14.0977 14.8252 17.0439C14.8252 19.9904 17.2146 22.3799 20.1611 22.3799C23.1074 22.3796 25.4961 19.9903 25.4961 17.0439C25.4958 14.0978 23.1072 11.7093 20.1611 11.709Z"/>
              </g>
            </svg>
          </Link>
          <div className="dropdown-content">
            <Link to="/Profile" className="dropdown-item">My account</Link>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 246 1" fill="none"> 
              <g id="seperator">
                <path d="M0.5 0.5L245.5 0.5" stroke-linecap="round" stroke="var(--DarkPaper, #EEDDB4)"/>
              </g>
            </svg>
            <Link to="/Profile" className="dropdown-item">Settings</Link>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 246 1" fill="none"> 
              <g id="seperator">
                <path d="M0.5 0.5L245.5 0.5" stroke-linecap="round" stroke="var(--DarkPaper, #EEDDB4)"/>
              </g>
            </svg>
            <Link to="/Profile" className="dropdown-item">Activities by me</Link>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 246 1" fill="none"> 
              <g id="seperator">
                <path d="M0.5 0.5L245.5 0.5" stroke-linecap="round" stroke="var(--DarkPaper, #EEDDB4)"/>
              </g>
            </svg>
            <Link to="/Profile" className="dropdown-item">Polls by me</Link>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 246 1" fill="none"> 
              <g id="seperator">
                <path d="M0.5 0.5L245.5 0.5" stroke-linecap="round" stroke="var(--DarkPaper, #EEDDB4)"/>
              </g>
            </svg>
            <Link to="/Profile" className="dropdown-item">Groups by me</Link>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 246 1" fill="none"> 
              <g id="seperator">
                <path d="M0.5 0.5L245.5 0.5" stroke-linecap="round" stroke="var(--DarkPaper, #EEDDB4)"/>
              </g>
            </svg>
            <Link to="/Profile" className="dropdown-item">Terms of Service</Link>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 246 1" fill="none"> 
              <g id="seperator">
                <path d="M0.5 0.5L245.5 0.5" stroke-linecap="round" stroke="var(--DarkPaper, #EEDDB4)"/>
              </g>
            </svg>
            <Link to="/Login" className="dropdown-item" onClick={handleLogout}>Log out</Link>
          </div>
        </div>
      </div>
    </div>
  );
}