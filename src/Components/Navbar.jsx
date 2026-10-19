import { Link, useLocation } from "react-router-dom";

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
  const { pathname } = useLocation();

  return (
    <nav className="nav-bar">
      {navLinks.map(({ to, label }) => (
        <Link
          key={to}
          to={to}
          className={`nav-btn ${pathname === to ? "active" : ""}`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}