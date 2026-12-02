import Navbar from "@/Components/Navbar";
import {logoutUser} from "@/Api/User";
import { useNavigate } from 'react-router-dom'

export default function profile() {
    const navigate = useNavigate();
    async function handleLogout() {
    setBusy(true)
      try {
      await logoutUser()
      navigate('/Login')
    } catch (error) {
      setMeMessage(error instanceof Error ? error.message : 'Logout failed')
    } finally {
      setBusy(false)
    }
  }

return (
    <div className="page">
          <Navbar />
          <main className="page-content">
            <h1>Profile</h1>
            <li><MyAccount title="My account"/></li>
            <li><Settings title="Settings"/></li>
            <li><ActivitiesByMe title="Activities by me"/></li>
            <li><PollsByMe title="Polls by me"/></li>
            <li><GroupsByMe title="Groups by me"/></li>
            <li><TOS title="Terms of Service"/></li>
            <li><LogOut title="Log out" handleLogout={handleLogout} link="/login"/></li>
          </main>
        </div>
      );
}

function MyAccount({title}) {
  return (
    <div>
      <button>{title}</button>
    </div>
  );
}

function Settings({title}) {
  return (
    <div>
      <button>{title}</button>
    </div>
  );
}

function ActivitiesByMe({title}) {
  return (
    <div>
      <button>{title}</button>
    </div>
  );
}

function PollsByMe({title}) {
  return (
    <div>
      <button>{title}</button>
    </div>
  );
}

function GroupsByMe({title}) {
  return (
    <div>
      <button>{title}</button>
    </div>
  );
}

function TOS({title}) {
  return (
    <div>
      <button>{title}</button>
    </div>
  );
}

function LogOut({title, handleLogout, link}) {
  return (
    <a href={link}>
      <div>
          <button onClick={handleLogout}>{title}</button>
      </div>
    </a>
  );
}