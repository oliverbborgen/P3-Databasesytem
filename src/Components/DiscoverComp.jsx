import {useEffect, useState} from 'react';
import "./DiscoverCSS.css"
import "./Dasboard.css"
import {OpenActivity} from "@/Components/SpecificActivity.jsx";
import { getAllActivities } from "@/api/Activity";

export function randomNumber(min, max){
    return(Math.floor(Math.random()
            * (max - min + 1)) + min
    )
}

// Splits the first part of the string
function splitStringDate(string){
    let newString = []
    newString = string.split("T");
    let date = newString[0];
    return(date)
}

// Splits the second part of the string
function splitStringTime(string){
    let newString = []
    newString = string.split("T");
    let time = newString[1];

    // This subtracks a part of a string into a new string
    // Used to remove the seconds from the time
    let newTime = time.substring(0,5)
    return(newTime)
}

export function Discover() {

    //  Contains the array of activities
    const [activityPosts, setActivityPosts] = useState([])

    // Contains the selected
    const [selected, setSelected] = useState(null)
    const [isOpen, setOpen] = useState(false)
    const [backHeight, setHeight] = useState(80)

    // Fetches all activities from the server
    useEffect(() => {
        (async function () {
            const data = await getAllActivities();
            setActivityPosts(await data);
            setHeight((22 * Math.round(await data.length / 4)))

        }())
    }, []);

    // Updates selected activity with the activity's ID as input and opens the specific activity
    function updateSelected(post){
        setSelected(post)
        setOpen(true)
    }

    // Creates the activity posters
    function CreatePosters(){
        return(
            <>
                {activityPosts.map(p => (
                    <div
                        key={p.activityId}
                        className="poster-card"
                        >
                            <button className="poster" style={{
                                zIndex: randomNumber(1020,1030),
                                rotate: randomNumber(-5, 5) + 'deg',
                                top: randomNumber(8, 12) + '%',
                            }}
                                    // Onclick run function for updating selected sending the activity ID
                                    onClick={() => updateSelected(p.activityId)}
                            >
                                    <div>
                                        <div className={'headerPanel'}>
                                            <div className={'headerTitle'}>

                                                {p.information.name}
                                            </div>
                                            <div className={'headerDate'} style={{left: '-30%'}}>
                                                {splitStringDate(p.startDate)}
                                            </div>
                                            <div className={'headerDate'} style={{left: '30%'}}>
                                                {splitStringTime(p.startDate)}
                                            </div>
                                            <div className={"pin"}></div>
                                        </div>

                                    </div>


                                <span className={'hover-button--on'}>
                                    <div className={'infoOverlay'} ></div>
                                    <div className={'creatorBackground'}>
                                        {p.groupId != null ?
                                            <>
                                                <div className={'creatorName'}>
                                                    Group Name
                                                </div>
                                            </>
                                            :
                                            <>
                                                <div className={'creatorName'}>
                                                    Jacob
                                                </div>
                                                <div className={'creatorEmail'}>
                                                    123@student.aau.dk
                                                </div>
                                            </>

                                        }

                                        <div className={'creatorImage'}></div>
                                    </div>
                                    <div className={'addressBackground'}>
                                        <div className={'addressText'}>
                                            {p.location}
                                        </div>
                                    </div>
                                    <div className={'tagsContainer'}>
                                        <div className={'tagsCard'}>
                                            <div className={'tags'}>
                                                Sport Party
                                            </div>
                                        </div>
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
                        {/* Specific Activity import, currently only way to give the activity ID to Specific */}
                        <OpenActivity
                            ID = {selected}
                        />
                        {/* This button is used to close specific activity */}
                        <button className={'backButton'} onClick={() => setOpen(false)}> Back </button>
                    </div>
                    :
                    <>
                        <div className={'PosterBoardBackground'} style={{
                            width: '90%',
                            height: (backHeight + 32 + 'vw'),
                            top: '2vw',
                            left: '5%',
                            zIndex: '1000',
                            position: 'absolute',
                        }}></div>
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


