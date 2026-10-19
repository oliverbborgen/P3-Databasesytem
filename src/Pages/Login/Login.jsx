import { Link, useLocation } from "react-router-dom";

export default function Login() {
  const { pathname } = useLocation();

  return (
    <div className="page page-login">
      <nav className="nav-bar">
        <Link to="/" className={`nav-btn ${pathname === "/" ? "active" : ""}`}>
          Back
        </Link>
        <Link to="/Dashboard" className={`nav-btn ${pathname === "/Dashboard" ? "active" : ""}`}>
          Dashboard
        </Link>
      </nav>
      <main className="page-content">
        <h1>Login</h1>
      </main>
    </div>
  );
}