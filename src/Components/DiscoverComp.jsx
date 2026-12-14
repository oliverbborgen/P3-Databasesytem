import {useEffect, useState} from 'react';
import "./DiscoverCSS.css"
import "./Dasboard.css"
import {OpenActivity} from "@/Components/SpecificActivity.jsx";
import { getAllActivities, filterActivities } from "@/api/Activity";
import { ActivityFilterPopup } from "@/Components/ActivityFilter/ActivityFilterPopup.jsx";
import { getInformationTagsByInformationId } from "@/api/InformationTag.js";
import { getGroupById } from "@/api/Group.js"
import { getAllParticipants } from "@/api/Participants.js"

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

// Converts the selected date option into a start and end date
function getDateRange(selectedDate) {

    // Gets today's date and resets the time
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Creates a copy of today's date to calculate the start date
    const date = new Date(today);

    // Calculates the start date based on the selected option
    switch (selectedDate) {
        case "Today":
            break;

        case "Tomorrow":
            date.setDate(date.getDate() + 1);
            break;

        case "This week":
            // Calculates Monday as the first day of the week
            date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
            break;

        case "Next week":
            // Calculates the Monday of next week
            date.setDate(date.getDate() - ((date.getDay() + 6) % 7) + 7);
            break;

        case "This weekend":
            // Calculates Friday as the start of the weekend
            date.setDate(date.getDate() + (date.getDay() === 0 ? -2 : 5 - date.getDay()));
            break;

        case "This month":
            // Sets the start date to the first day of the month
            date.setDate(1);
            break;

        default:
            // Returns no date restrictions if no valid option is selected
            return { startDate: null, endDate: null };
    }

    // Creates a copy of the start date to calculate the end date
    const endDate = new Date(date);

    // Calculates the end date based on the selected option
    switch (selectedDate) {
        case "This week":
        case "Next week":
            // Sunday is the last day of the week
            endDate.setDate(date.getDate() + 6);
            break;

        case "This weekend":
            // Sunday is the last day of the weekend
            endDate.setDate(date.getDate() + 1);
            break;

        case "This month":
            // Sets the end date to the last day of the month
            endDate.setMonth(date.getMonth() + 1, 0);
            break;
    }

    // Formats the dates as YYYY-MM-DD
    const format = d =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    // Returns the calculated date range
    return {
        startDate: format(date),
        endDate: format(endDate)
    };
}


export function Discover() {

    //  Contains the array of activities
    const [activityPosts, setActivityPosts] = useState([])

    //  Contains the array of activities tags
    const [activityTags, setActivityTags] = useState([])

    //  Contains the array of activities
    const [groups, setGroups] = useState([])

    //  Contains the array of activities tags
    const [users, setUsers] = useState([])

    // Contains the selected
    const [selected, setSelected] = useState(null)
    const [isOpen, setOpen] = useState(false)
    const [backHeight, setHeight] = useState(80)
    const [filterOpen, setFilterOpen] = useState(false)
    const [appliedFilters, setAppliedFilters] = useState({
        groupIds: [],
        tagIds: [],
        selectedDate: "All Dates",
        location: null,
        bookmarked: false,
        going: false
    });


        // Handles the filters selected in ActivityFilterPopup
            async function handleFilterSave(filters) {
                try {
                    // Calculate the selected date range
                    const dateRange = getDateRange(filters.selectedDate);

                    // Combine the date range with the other filters
                    const updatedFilters = {
                        ...filters,
                        ...dateRange
                    };

        
                    // Send all filters to the backend
                    const data = await filterActivities(updatedFilters);

                    // Gem de filtre, der nu er blevet anvendt
                    setAppliedFilters(updatedFilters);

            // Add the visual properties used by the posters
            const postsWithPositions = data.map(p => ({
                ...p,
                zIndex: randomNumber(1020, 1030),
                rotation: randomNumber(-5, 5),
                top: randomNumber(8, 12)
            }));

            // Update the displayed activities
            setActivityPosts(postsWithPositions);
            setHeight(31 * Math.ceil(data.length / 4));

            // Close the filter popup
            setFilterOpen(false);

        } catch (error) {
            console.error("Error filtering activities:", error);
        }
    }


            // Fetches all activities from the server
    useEffect(() => {
        (async function () {
            const data = await getAllActivities();
            const tempTag = []
            const tempUser = []
            const tempGroup = []

            for (let i = 0; i < data.length; i++){
                tempTag.push(await getInformationTagsByInformationId(data[i].information.informationId))
            }

            for (let i = 0; i < data.length; i++){
                const comp = await getAllParticipants(data[i].activityId)
                if(comp != null){
                    tempUser.push(comp)
                }
            }

            for (let i = 0; i < data.length; i++){
                if(data[i].groupId != null){
                    tempGroup.push(await getGroupById(data[i].groupId))
                }
            }
            // saves the activities with random positions and rotations to the state
        const postsWithPositions = data.map(p => ({
            ...p,
            zIndex: randomNumber(1020, 1030),
            rotation: randomNumber(-5, 5),
            top: randomNumber(8, 12)
        }));
            setActivityPosts(postsWithPositions);
            setHeight((31 * Math.ceil(data.length / 4)))
            setActivityTags(tempTag)
            setGroups(tempGroup)
            setUsers(tempUser)

        }())
    }, []);


    function CreateTagsList(index){
        const currentTags = activityTags[index]
        const smallList = [];

        if(currentTags.length > 4){
            for (let i = 0; i < 4; i++){
                if(currentTags[i] !== null){
                    smallList.push(currentTags[i])
                }
            }
        }else {
            for (let i = 0; i < currentTags.length; i++){
                if(currentTags[i] !== null){
                    smallList.push(currentTags[i])
                }
            }
        }
        return(
            <>
                {smallList.map(t => (

                    <div className={'activityTag'} key={t.tag.tagId}>
                        {t.tag.title}
                    </div>

                ))}
            </>
        )
    }

    function getGroupByID(groupID){
        for (let i = 0; i < groups.length; i++){
            if(groups[i].groupId === groupID){
                return(groups[i].information.name)
            }
        }
    }

    function getUserByActivityID(actID){
        for (let i = 0; i < users.length; i++){
            for (let h = 0; h < users[i].length; h++){
                if(users[i][h].role === "organiser"  && users[i][h].activity.activityId === actID){
                    return(
                        <>
                            <div className={'creatorName'}>
                                {users[i][h].user.name }
                            </div>
                            <div className={'creatorEmail'}>
                                {users[i][h].user.email}
                            </div>
                        </>
                    )
                }
            }
        }
    }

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

                        //the saved rotation and position is used to style the posters
                        > 
                            <button className="poster" style={{
                                zIndex: p.zIndex,
                                rotate: p.rotation + 'deg',
                                top: p.top + '%',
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
                                        {(p.groupId != null) ?
                                            <>
                                                <div className={'creatorName'}>
                                                    {getGroupByID(p.groupId)}
                                                </div>
                                            </>
                                            :
                                            <>
                                                {getUserByActivityID(p.activityId)}
                                            </>
                                        }
                                        <div className={'creatorImage'}></div>
                                    </div>
                                    <div className={'addressBackground'}>
                                        <div className={'addressText'}>
                                            {p.location ?? 'No address'}
                                        </div>
                                    </div>
                                    <div className={'tagsContainer'}>
                                        <div className={'activityTagList'}>
                                            {CreateTagsList(activityPosts.indexOf(p))}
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
                            onBack={() => setOpen(false)}
                        />
                    </div>
                    :
                    <>
                        <div className={'PosterBoardBackground'} style={{
                            width: '90%',
                            height: (backHeight + 8 + 'vw'),
                            top: '2vw',
                            left: '5%',
                            zIndex: '1000',
                            position: 'absolute',
                        }}></div>
                        <div className={'pageTitleBackground'}>
                            <div className={'pageTitle'}>
                                Discover
                            </div>

                            <button
                                    className={`filterButton ${
                                        filterOpen ||
                                        appliedFilters.location === "at Cassiopeia" ||
                                        appliedFilters.selectedDate !== "All Dates"
                                            ? 'selected'
                                            : ''
                                    }`}
                                    onClick={() => setFilterOpen(true)}
                                >
                                        <span className="filterCircle">
                                            <i className="bi bi-funnel-fill"></i>
                                        </span>
                                </button>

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
                        
                        {/* If the filterOpen state is true, render the ActivityFilterPopup component */}
                        {filterOpen && (
                            <ActivityFilterPopup
                                onClose={() => setFilterOpen(false)}
                                onSave={handleFilterSave}
                                initialFilters={appliedFilters}
                            />
                        )}

                        <div className="containerLimit">

                            <CreatePosters/>

                        </div>
                    </>

                }
            </div>

        </>
    );
}


