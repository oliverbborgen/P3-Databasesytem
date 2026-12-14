import Navbar from "@/Components/Navbar";
import "./profileCSS.css"
import {loadSession, logoutUser} from "@/Api/User";
import { useNavigate } from 'react-router-dom'
import {useEffect, useState} from "react";

export default function profile() {

    const [user,setUser] = useState()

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

    useEffect(() => {
        (async function () {
            const tempUser = await loadSession()

            setUser( await tempUser)
            console.log(tempUser)
        }())
    }, []);

    function CurrentProfileInfo(){

        return(
            <>
                <div className={'profilePic'}></div>
                <div className={'shortText'}>
                    Jacob
                </div>
                <div className={'shortText'} style={{top: '60%'}}>
                    Email
                </div>
            </>
        )
    }


    return (
    <div className="page">
          <Navbar />
          <main className="page-content">
              {/*<li><LogOut title="Log out" handleLogout={handleLogout} link="/login"/></li>*/}
              <div className={'profileBackground'}>
                  <CurrentProfileInfo/>
              </div>
          </main>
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