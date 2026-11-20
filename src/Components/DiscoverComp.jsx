import Container from "react-bootstrap/Container";
import {useState} from 'react';
import "./DiscoverCSS.css"


export function randomNumber(min, max){
    return(Math.floor(Math.random()
            * (max - min + 1)) + min
    )
}

export function Discover({ limit }) {

    const [activityPosts, setActivityPosts] = useState([
        {id: 1, name: "Enzo watchparty", coordinates: [57.01248964906922, 9.990847676851102], desc: "come watch Enzo do stuff", image: false},
        {id: 2, name: "Placeholder Board Games title", coordinates: [57.01246134086682, 9.991521857981486], desc: "Placeholder Board desc", image: true},
        {id: 3, name: "Placeholder title", coordinates: [57.01248964906922, 9.990847676851102], desc: "Placeholder desc", image: null},
        {id: 4, name: "Game of Life", coordinates: [57.01246134086682, 9.991521857981486], desc: "Stop, drop and cry", image: null},
        {id: 5, name: "CS Grinding", coordinates: [57.01248964906922, 9.990847676851102], desc: "Making ranks and kicking ass", image: null},
        {id: 6, name: "Board Games Night", coordinates: [57.01246134086682, 9.991521857981486], desc: "Boarding everyone", image: null},
        {id: 7, name: "Fire Drills", coordinates: [57.01248964906922, 9.990847676851102], desc: "Stop, drop and roll", image: null},
        {id: 8, name: "Game of Life", coordinates: [57.01246134086682, 9.991521857981486], desc: "Stop, drop and cry", image: null},
        {id: 9, name: "Placeholder CS title", desc: "Placeholder CS desc", image: false},
        {id: 10, name: "Placeholder Board Games title", desc: "Placeholder Board desc", image: true},
        {id: 11, name: "Placeholder title", desc: "Placeholder desc", image: null},
        {id: 12, name: "Game of Life", desc: "Stop, drop and cry", image: null},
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

    // If no limit prop is passed(it's undefined), then all posts will be displayed. If a limit is passed, only show the exact number of posts
    // for example if the limit is 6, only the first 6 posts will be displayed (like in the dashboard)
    const discoverPosts = limit === undefined ? activityPosts : activityPosts.slice(0, limit);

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
                            rotate: randomNumber(-15, 15) + 'deg',
                            top: randomNumber(0, 30) + 'px',
                            left: randomNumber(20, 50) + 'px'
                            }}>
                                {p.image ? (
                                    <div>

                                        this is a imagne :-)

                                    </div>
                                ) : (
                                    <div>
                                        {p.name}
                                        <br/>
                                        {p.desc}
                                    </div>
                                )}
                                <div className={"pin"}></div>
                            </button>
                        </div>
                ))}
            </>
        );
    }

    return(
        <>
            <div className="containerLimit" style={{top: '75px'}}
            >
                <CreatePosters/>

            </div>

        </>
    );
}


