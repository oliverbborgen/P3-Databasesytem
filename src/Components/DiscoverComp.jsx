import Container from "react-bootstrap/Container";
import {useState} from 'react';
import "./DiscoverCSS.css"
import backdrop from "bootstrap/js/src/util/backdrop.js";
import {OpenActivity} from "@/Components/SpecificActivity.jsx";


export function randomNumber(min, max){
    return(Math.floor(Math.random()
            * (max - min + 1)) + min
    )
}

export function Discover({ limit }) {

    const [activityPosts, setActivityPosts] = useState([
        {id: 1, name: "Christmas Party", coordinates: [57.01248964906922, 9.990847676851102], desc: "Hohohooo  Save the date Den 5. december er der institut-julefrokost for alle på Computer science Hohooo  Det vil blive afholdt i kantinen på Cass. Mere info kommer senere hohohoooo  Ved spørgsmål henvend dig gerne til Sofie Lindtoft Wøhlk.", image: false},
        {id: 2, name: "Placeholder Board Games title", coordinates: [57.01246134086682, 9.991521857981486], desc: "Placeholder Board desc", image: true},
        {id: 3, name: "Placeholder title", coordinates: [57.01248964906922, 9.990847676851102], desc: "Placeholder desc", image: null},
        {id: 4, name: "Game of Life", coordinates: [57.01246134086682, 9.991521857981486], desc: "Stop, drop and cry", image: null},
        {id: 5, name: "CS Grinding", coordinates: [57.01248964906922, 9.990847676851102], desc: "Making ranks and kicking ass", image: null},
        {id: 6, name: "Board Games Night", coordinates: [57.01246134086682, 9.991521857981486], desc: "Boarding everyone", image: null},
        {id: 7, name: "Fire Drills", coordinates: [57.01248964906922, 9.990847676851102], desc: "Stop, drop and roll", image: null},
        {id: 8, name: "Game of Life", coordinates: [57.01246134086682, 9.991521857981486], desc: "Stop, drop and cry", image: null},
        {id: 9, name: "Placeholder title", desc: "Placeholder desc", image: false},
        {id: 10, name: "Placeholder Board Games title", desc: "Placeholder Board desc", image: true},
        {id: 11, name: "Placeholder title", desc: "Placeholder desc", image: null},
        {id: 12, name: "Christmas Party", desc: "Hohohooo  Save the date Den 5. december er der institut-julefrokost for alle på Computer science Hohooo  Det vil blive afholdt i kantinen på Cass. Mere info kommer senere hohohoooo  Ved spørgsmål henvend dig gerne til Sofie Lindtoft Wøhlk.", image: null},
        {id: 13, name: "CS Grinding", desc: "Making ranks and kicking ass", image: null},
        {id: 14, name: "Board Games Night", desc: "Boarding everyone", image: null},
        {id: 15, name: "Fire Drills", desc: "Stop, drop and roll", image: null},
        {id: 16, name: "Game of Life", desc: "Stop, drop and cry", image: null},
        {id: 17, name: "Board Games Night", desc: "Boarding everyone", image: null},
        {id: 18, name: "Fire Drills", desc: "Stop, drop and roll", image: null},
        {id: 19, name: "Board Games Night", desc: "Boarding everyone", image: null},
        {id: 20, name: "Fire Drills", desc: "Stop, drop and roll", image: null},
        {id: 21, name: "Board Games Night", desc: "Boarding everyone", image: null},
        {id: 22, name: "Fire Drills", desc: "Stop, drop and roll", image: null}
    ])
    const [selected, setSelected] = useState(activityPosts[1])
    const [isOpen, setOpen] = useState(false)
    // If no limit prop is passed(it's undefined), then all posts will be displayed. If a limit is passed, only show the exact number of posts
    // for example if the limit is 6, only the first 6 posts will be displayed (like in the dashboard)
    const discoverPosts = limit === undefined ? activityPosts : activityPosts.slice(0, limit);
    function updateSelected(post){
      
        setSelected(activityPosts[post - 1])
        setOpen(true)

    }

    // Creates the posters
    function CreatePosters(){

        return(
            <>
                {discoverPosts.map(p => (
                    <div
                        key={p.id}
                        className="poster-card"
                        >
                            <button className="poster" style={{
                                zIndex: randomNumber(1020,1030),
                                rotate: randomNumber(-5, 5) + 'deg',
                                top: randomNumber(8, 12) + '%',
                                //left: randomNumber(15, 25) + '%',
                            }}
                                    /*onMouseEnter={() => setIsMouseOver(true)}
                                    onMouseLeave={() => setIsMouseOver(false)}*/
                                    onClick={() => updateSelected(p.id)}
                            >
                                    <div>
                                        <div className={'headerPanel'}>
                                            <div className={'headerTitle'}>

                                                {p.name}

                                            </div>
                                            <div className={'headerDate'} style={{left: '-30%'}}>
                                                12/12/26
                                            </div>
                                            <div className={'headerDate'} style={{left: '30%'}}>
                                                12:00
                                            </div>


                                        </div>

                                    </div>
                                <div className={"pin"}></div>

                                <span className={'hover-button--on'}>
                                    <div className={'infoOverlay'} >


                                    </div>
                                </span>

                                <span className={'hover-button--off'}></span>


                            </button>
                        </div>
                ))}
            </>
        );
    }

    return(
        <>
            <div>
                {isOpen ?

                    <div>
                        <OpenActivity
                            selected
                        />
                        <button className={'backButton'} onClick={() => setOpen(false)}> Back </button>
                    </div>

                    :
                    <>
                        <div className={'pageTitleBackground'}>
                            <div className={'pageTitle'}>
                                Discover
                            </div>
                            <>
                                <div className={'tape'} style={{
                                    rotate: '-40deg',
                                    top: '5%',
                                    left: '-7%'
                                }}></div>
                                <div className={'tape'} style={{
                                    rotate: '40deg',
                                    top: '80%',
                                    left: '-7%'
                                }}></div>
                                <div className={'tape'} style={{
                                    rotate: '-40deg',
                                    top: '80%',
                                    left: '88%'
                                }}></div>
                                <div className={'tape'} style={{
                                    rotate: '40deg',
                                    top: '5%',
                                    left: '88%'
                                }}></div>
                            </>
                        </div>
                        <div className="containerLimit">
                            <CreatePosters/>
                        </div>
                    </>

                }
            </div>

        </>
    );
}


