
import { Link, useLocation } from "react-router-dom"; 
import Dashboard from "@/Components/Dashboard";

export default function DashboardPage() {
  const { pathname } = useLocation();

  return (
    <div className="page-dashboard">
      <main className="page-content">
        <Dashboard />
      </main>
    </div>
  );
}

