import Navbar from "@/Components/Navbar";
import "./profileCSS.css"
import "@/App.css"
import {loadSession, logoutUser} from "@/Api/User";
import { useNavigate } from 'react-router-dom'
import {useEffect, useState} from "react";

export function Profile() {

    const [currentName, setCurrentName] = useState()
    const [currentEmail, setCurrentEmail] = useState()
    const [currentPassword, setCurrentPassword] = useState()


    const navigate = useNavigate();
    async function handleLogout() {
      try {
      await logoutUser()
      navigate('/Login')
    } catch (error) {
      console.log(error instanceof Error ? error.message : 'Logout failed')
    }
  }

    useEffect(() => {
        (async function () {
            const tempUser = await loadSession()
            //console.log(tempUser)
            setCurrentName( await tempUser.name)
            setCurrentEmail(await tempUser.email)
        }())
    }, []);

    function CurrentProfileInfo(){

        return(
            <>
                <div className={'profilePic'}></div>
                <div className={'shortText'}>
                    {currentName}
                </div>
                <div className={'shortText'} style={{top: '55%'}}>
                    {currentEmail}
                </div>
                <div className={'logOut'}>
                    <LogOut handleLogout={handleLogout} title={'Log out'}/>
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
        <button className={'button'} style={{color: "black", fontSize: "large"}} onClick={handleLogout}>{title}</button>
    </a>
  );
}