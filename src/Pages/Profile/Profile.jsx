import { Link, useLocation } from "react-router-dom";
import { Profile } from "@/Components/profile";

export default function ProfilePage() {
  const { pathname } = useLocation();

  return (
    <div className="page-signup">
      <main className="page-content">
        <Profile />
      </main>
    </div>
  );
}