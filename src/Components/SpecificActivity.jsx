import {useState} from "react";
import "./SpecificActivityCSS.css"

// Fetch activity data from server using the activity ID
function fetchActivity(ID){
    return(123);

}



export function OpenActivity(ActivityID){

    const [current,setCurrent] = useState(fetchActivity(ActivityID))

    return(


        <>
            <div className={'background'}>
                <div className={'title'}>
                    {current.name}
                    There is nothing here
                </div>

                <div className={'posterImage'}></div>

                <div className={'infoPanel'}></div>
            </div>
        </>

    )


}
