import {useEffect, useState} from "react";
import {getActivityById, getAllActivities} from "@/Api/Activity.js";
import {getInforPicByInforID} from "@/Api/InfoPic.js"
import "./ActivitySideListCSS.css"
import {getGroupById} from "@/Api/Group.js";
import PlaceHolder from "@/assets/NoImageGroup.svg";
import {getUsers, loadSession} from "@/Api/User.js";
import {getAllParticipants} from "@/Api/Participants.js";
import {getMembershipsByUser} from "@/Api/MemberRelation.js";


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

export function ListingMain({version}){

    const [activityPosts, setActivityPosts] = useState([])


    useEffect(() => {
        (async function () {

            const data = await getAllActivities();
            const userActivities = []
            const limited = [];
            const user = await loadSession();
            const participants = []
            const tempGroup = await getMembershipsByUser(user.Id);
            const groupAct = []

            for (let i = 0; i < data.length; i++){
                const comp = await getAllParticipants(data[i].activityId)
                if(comp != null){
                    participants.push(comp)
                }
            }

            for (let i = 0; i < participants.length; i++){
                for (let h = 0; h < participants[i].length; h++){
                    if(participants[i][h].userId === user.userId && userActivities[i] !== data[i]){
                        userActivities.push( data[i])
                    }
                }
            }

            for (let i = 0; i < data.length; i++){
                for (let h = 0; h < tempGroup.length; h++){
                    if (data[i].groupId === tempGroup[h].group.groupId){
                        groupAct.push(data[i])
                    }
                }
            }
            //console.log(tempGroup)
            //console.log(groupAct)
            //console.log(userActivities)
            //console.log(participants)

            if(version === 1 || version === null){
                for(let i = 0; i < 4; i++){
                    if (await data[i] != null){
                        limited.push(await data[i])
                    }
                }
                setActivityPosts(await limited);
            } else if(version === 2){
                for(let i = 0; i < 4; i++){
                    if (await userActivities[i] != null){
                        limited.push(await userActivities[i])
                    }
                }
                setActivityPosts(await limited);
            }else if(version === 3){
                for(let i = 0; i < 4; i++){
                    if (await groupAct[i] != null){
                        limited.push(await groupAct[i])
                    }
                }
                setActivityPosts(await limited);
            }
        }())
    }, []);

    function ItemContainer( ){
        return(
            <>
                {activityPosts.map(a => (
                    <div className={'postLimit'} key={a.activityId}>
                        <div className={'postStyle'}>
                            <div className={'postTittle'}>
                                {a.information.name}
                            </div>
                            <div className={'postDate'}>
                                {splitStringDate(a.endDate)} {splitStringTime(a.endDate)}
                            </div>
                        </div>
                    </div>
                ))}
            </>
        );
    }

    return(
        <div className={'containerPos'}>
            <ItemContainer/>
        </div>
    )


}