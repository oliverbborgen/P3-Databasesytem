import {useEffect, useState} from "react";
import "./SpecificActivityCSS.css"
import {getActivityById , deleteActivity} from "@/Api/Activity"
import {getInformationTagsByInformationId} from "@/Api/InformationTag"
import {getFacilities} from "@/Api/Facility"
import {getGroupById} from "@/Api/Group"
import Back from "@/assets/back.svg";
import { getAllParticipants, getMyGoingStatus, joinActivity, leaveActivity} from "../Api/Participants.js";import { useLocation, useNavigate } from "react-router-dom";
import { loadSession } from "@/Api/User";




// Format the activity start date and time for the detail header.
function formatActivityDateTime(value) {
    if (!value) return "Loading date...";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Date and time unavailable";

    const formattedDate = new Intl.DateTimeFormat("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(date);
    const formattedTime = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
    }).format(date);

    return `${formattedDate} - ${formattedTime}`;
}

export function OpenActivity ({ID, onBack}) {
    // Fetches the activity from the server using only the ID
    /*useEffect(() => {
        (async function () {
            const data = await getActivityById(ID);
            setActivity(await data);
        }())
    }, []);*/
    // Gemmmer den hentede activity i en state
    const [activity, setActivity] = useState(null);
    const [facility, setFacility] = useState(null);
    const [organiserGroup, setOrganiserGroup] = useState(null);
    const [tags, setTags] = useState([]);
    const [tagsLoading, setTagsLoading] = useState(true);
    const [tagsError, setTagsError] = useState(false);
    const [member, setMember] = useState([]);
    const ownerRelation = Array.isArray(member)
        ? member.find((relation) => relation.role === "organiser")
        : null;

    const [session, setSession] = useState()
    const currentUserRelation = Array.isArray(member)
    ? member.find(
        (relation) =>
            String(relation.user?.userId) === String(session.Id)
    )
    : null;

const currentUserRole = currentUserRelation?.role;
    // information id of the organising group, used for its picture
    const organiserInfoId =
        ownerRelation?.group?.information?.informationId
        ?? organiserGroup?.information?.informationId;
    const ownerName =
        ownerRelation?.group?.information?.name
        ?? ownerRelation?.group?.name
        ?? organiserGroup?.information?.name
        ?? organiserGroup?.name
        ?? ownerRelation?.user?.name
        ?? ownerRelation?.user?.username
        ?? "No organiser found";
    // navigate to discover activities
    // The parent component handles returning to Discover.

    // Going and bookmarked
    const [bookmarked, setBookmarked] = useState(false);
    const [going, setGoing] = useState(false);
    const navigate = useNavigate();

    //
    useEffect(() => {
        const fetchActivity = async () => {
            try {
                const result = await getActivityById(ID);
                setActivity(result);
            } catch (error) {
                console.error("Error fetching activity:", error);
            }
        };
        fetchActivity();
    }, [ID]);

    /*useEffect(() => {
        const fetchMember = async () => {
            try {
                const result = await getGroupMembers(groupId);
                setMember(result);
            } catch (error) {
                console.error("Error fetching member:", error);
            }
        };
        fetchMember();
    }, [groupId]);*/

    // Fetch all participants for this activity
    useEffect(() => {
        loadSession()
            .then(setSession)
        getAllParticipants(ID)
            .then(setMember)
            .catch((error) =>
                console.error("Error fetching activity participants:", error)
            );
    }, [ID]);

    // Fetch the user's going status for this activity
    useEffect(() => {
    getMyGoingStatus(ID)
        .then(setGoing)
        .catch((error) =>
            console.error("Error fetching going status:", error)
        );
    }, [ID]);

    // Fetch the organiser group for this activity, if any
    useEffect(() => {
        const groupId = activity?.groupId ?? activity?.group?.groupId;
        if (groupId == null) {
            setOrganiserGroup(null);
            return;
        }

        let cancelled = false;
        getGroupById(groupId)
            .then((group) => {
                if (!cancelled) {
                    setOrganiserGroup(group);
                }
            })
            .catch((error) => {
                console.error("Error fetching activity organiser group:", error);
            });

        return () => {
            cancelled = true;
        };
    }, [activity?.groupId, activity?.group?.groupId]);

    // Fetch the tags linked to this activity's information entry.
    useEffect(() => {
        const informationId = activity?.information?.informationId;
        if (informationId == null) {
            setTags([]);
            setTagsLoading(false);
            return;
        }

        let cancelled = false;

        const fetchTags = async () => {
            setTagsLoading(true);
            setTagsError(false);

            try {
                const result = await getInformationTagsByInformationId(informationId);
                if (!Array.isArray(result)) {
                    throw new Error("Expected a list of information tags.");
                }

                const selectedTags = result.map((item) => item.tag ?? item);
                if (!cancelled) {
                    setTags(selectedTags);
                }
            } catch (error) {
                console.error("Error fetching activity tags:", error);
                if (!cancelled) {
                    setTagsError(true);
                }
            } finally {
                if (!cancelled) {
                    setTagsLoading(false);
                }
            }
        };

        fetchTags();
        return () => {
            cancelled = true;
        };
    }, [activity?.information?.informationId]);

    // Handle the "Going" button click
    const handleGoing = async (activityId) => {
        try {
            if (going) {
                await leaveActivity(activityId);
                setGoing(false);
            } else {
                await joinActivity(activityId);
                setGoing(true);
            }

            const updatedParticipants = await getAllParticipants(activityId);
            setMember(updatedParticipants);

        } catch (error) {
            console.error("Error updating activity participation:", error);
        }
    };

    const handleDelelet = async () =>{
        await deleteActivity(ID)
        navigate(-1)
    }

    // Look up an optional selected facility to show its name with the address.
    useEffect(() => {
        if (activity?.facilityId == null) {
            setFacility(null);
            return;
        }

        let cancelled = false;

        const fetchFacility = async () => {
            try {
                const facilities = await getFacilities();
                if (!Array.isArray(facilities)) {
                    throw new Error("Expected a list of facilities.");
                }

                const selectedFacility = facilities.find(
                    (item) => item.facilityId === activity.facilityId
                );
                if (!cancelled) {
                    setFacility(selectedFacility ?? null);
                }
            } catch (error) {
                console.error("Error fetching activity facility:", error);
            }
        };

        fetchFacility();
        return () => {
            cancelled = true;
        };
    }, [activity?.facilityId]);

    // Hvis activity ikke findes, vis en fejlmeddelelse
            if (!activity) {
                return <div className="activityMessage">Activity not found</div>;
            }


    return(
        <>
            <div className={'background'}>
                <div className="activityBackButton" onClick={() => navigate(-1)}>
                    <img src={Back} alt="Back" className="activityBackIcon" />
                    <h3 className="activityBackText">Back</h3>
                </div>
                <div className={'dateTitle'}>
                    {formatActivityDateTime(activity?.startDate)}
                </div>
                <div className={'title'}>
                    {activity?.information?.name ?? "Loading activity..."}
                </div>
                <div className={'locationTitle'}>
                    {activity?.location ?? "Loading location..."}
                    {facility?.name && (
                        <>
                            <br />
                            {facility.name}
                        </>
                    )}
                </div>

                <div className={'posterImage'}>
                    {/* the activity's picture from the database; no picture → paper */}
                    <div
                        className="poster posterDetail"
                        style={{
                            "--poster-img": activity?.information?.informationId != null
                                ? `url("/api/infopic/${activity.information.informationId}")`
                                : undefined,
                        }}
                    >
                        <div className="pin"></div>
                    </div>
                </div>
                {currentUserRole !== "organiser" && (
                <div className={'activityActionButton'}>
                    <button
                        className={bookmarked ? "bookmark-button-active" : ""}
                        onClick={() => setBookmarked(prev => !prev)}
                        >
                            Bookmarked
                        </button>

                        <button
                            className={going ? "going-button-active" : ""}
                            onClick={() => handleGoing(activity.activityId)}
                        >
                            {going ? "Going" : "Going"}
                        </button>
                </div>   
                )}
                {currentUserRole === "organiser" && (
                    <div className="activityActionButton">
                        <button className={'delete-button'}
                        onClick={handleDelelet}>
                            Delete
                        </button>
                    </div>
                )

                }
                <div className={'infoPanel'}>
                    <div className={'Publicity'}>
                        Publicity: {activity?.information?.public === true
                            ? "Public"
                            : activity?.information?.public === false
                                ? "Private"
                                : "Not available"}
                    </div>
                    <div className={'owner'}>
                        Organiser: {ownerName}
                    </div>
                    <div
                        className={'profilImage'}
                        style={{
                            // the organising group's picture (drawn by SpecificActivityCSS.css)
                            "--organiser-img": organiserInfoId != null
                                ? `url("/api/infopic/${organiserInfoId}")`
                                : undefined,
                        }}
                    ></div>
                    <div className={'description'}>
                        <div className={'descriptionText'}>
                            {activity?.information?.description || "No description provided."}
                        </div>
                    </div>
                    <div className="activityParticipants">
                        <h3>Participants</h3>
                        <p>
                            {Array.isArray(member)
                                ? member.filter(
                                    (relation) => relation.status?.toLowerCase() === "accepted"
                                ).length
                                : 0} participants
                        </p>
                    </div>
                    <div className="activityTags">
                        <h3>Tags</h3>
                        {tagsLoading ? (
                            <p>Loading tags...</p>
                        ) : tagsError ? (
                            <p>Could not load tags.</p>
                        ) : tags.length > 0 ? (
                            <div className="activityTagList">
                                {tags.map((tag) => (
                                    <span className="activityTag" key={tag.tagId}>
                                        {tag.title}
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <p>No tags selected.</p>
                        )}
                    </div>
                </div>

            </div>
        </>

    )


}