import { Link, useLocation } from "react-router-dom";

export default function Prelogin() {
  const { pathname } = useLocation();

  return (
    <div className="page page-prelogin">
      <nav className="nav-bar">
        <Link to="/Login" className={`nav-btn ${pathname === "/Login" ? "active" : ""}`}>
          Login
        </Link>
        <Link to="/Signup" className={`nav-btn ${pathname === "/Signup" ? "active" : ""}`}>
          Signup
        </Link>
      </nav>
      <main className="page-content">
        <h1>Pre-login</h1>
      </main>
    </div>
  );
}