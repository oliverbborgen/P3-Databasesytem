import {useEffect, useState} from "react";
import "./SpecificActivityCSS.css"
import {MapContainer, Marker, TileLayer} from "react-leaflet";
import {getActivityById} from "@/Api/Activity"
import {getInformationTagsByInformationId} from "@/Api/InformationTag"
import {getFacilities} from "@/Api/Facility"
import Back from "@/assets/back.svg";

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
    const [activity, setActivity] = useState([]);
    const [facility, setFacility] = useState(null);
    const [tags, setTags] = useState([]);
    const [tagsLoading, setTagsLoading] = useState(true);
    const [tagsError, setTagsError] = useState(false);
    const [member, setMember] = useState([]);
    //find owner
    const ownerRelation = Array.isArray(member)
    ? member.find((relation) => relation.role === "Organizer") ?? null
    : null;
    // navigate to discover activities
    // The parent component handles returning to Discover.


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

    // TODO: Import the activity-participants API helper here when the endpoint is available.
    // It should return an array of relations so this effect can populate participants.
    useEffect(() => {
        const fetchMember = async () => {
            try {
                const result = await getParticipantsByActivityId(ID);
                setMember(result);
            } catch (error) {
                console.error("Error fetching activity participants:", error);
            }
        };

        fetchMember();
    }, [ID]);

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
                <div className="activityBackButton" onClick={onBack}>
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
                    <div className="poster posterDetail">
                        <div className="pin"></div>
                    </div>
                </div>

                <div className={'infoPanel'}>
                    <div className={'Publicity'}>
                        Publicity: {activity?.information?.public === true
                            ? "Public"
                            : activity?.information?.public === false
                                ? "Private"
                                : "Not available"}
                    </div>
                    <div className={'owner'}>
                        Owner: {ownerRelation?.user?.name ?? "No owner found"}
                    </div>
                    <div className={'profilImage'}></div>
                    <div className={'description'}>
                        <div className={'descriptionText'}>
                            {activity?.information?.description || "No description provided."}
                        </div>
                    </div>
                    <div className="activityParticipants">
                        <h3>Participants</h3>
                        <p>{member?.length ?? 0} participants</p>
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
                <div className={'buttonBackground'}></div>
                <div className={'chatBackground'}>
                    <div className={'chatInputField'}>

                    </div>
                </div>
                <div className={'mapPosition'}>
                    <MapContainer center={[57.01248964906922, 9.990847676851102]} zoom={18} maxZoom={19}  minZoom={14} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
                        <TileLayer
                            //attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Marker position={[57.01248964906922, 9.990847676851102]}></Marker>
                    </MapContainer>

                    <div className={'mapLocation'}>
                        <div className={'mapLocationText'}>
                            {activity?.location ?? "Loading location..."}
                            {facility?.name && (
                                <>
                                    <br />
                                    {facility.name}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>

    )


}
