import { Link, useLocation } from "react-router-dom";
import Login from "@/Components/Login";

export default function LoginPage() {
  const { pathname } = useLocation();

  return (
    <div className="page-login">
      <main className="page-content">
        <Login />
      </main>
    </div>
  );
}
