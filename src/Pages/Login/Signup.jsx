import { Link, useLocation } from "react-router-dom";
import Signup from "@/Components/signup";


export default function SignupPage() {
  const { pathname } = useLocation();

  return (
    <div className="page-signup">
      <main className="page-content">
        <Signup />
      </main>
    </div>
  );
}