import "@/Components/Dasboard.css";
import { OpenActivity } from "@/Components/SpecificActivity";
import {getGroupById , getGroupActivityById, getGroupMembers} from "@/Api/Group.js";
import {getInformationTagsByInformationId} from "@/Api/InformationTag"
import {createMemberRelation, deleteMemberRelation} from "@/Api/MemberRelation.js"
import { useEffect, useState } from "react";
import { getUsers, loadSession } from "@/api/user";
import { useNavigate } from "react-router-dom";
import placeholder from "@/assets/NoImageGroup.svg";
import "@/Components/GroupPages/GroupPage.css";
import "@/Components/DiscoverCSS.css"
import "@/Components/Dasboard.css"
import verified from "@/assets/verified.svg";
import Back from "@/assets/back.svg";


export default function SpecificGroupPage({ groupId }) {
    // Gemmmer den hentede gruppe i state
    const [group, setGroup] = useState(null);
    const [followbutten, setFollowbutten] = useState(true)
    const [activity, setActivity] = useState([]);
    const [member, setMember] = useState(null)
    const [selected, setSelected] = useState(null);
    const [isOpen, setOpen] = useState(false);
    const [currentUserId, setCurrentUserId] = useState(null);
    //find owner, followers and members
    
    const ownerRelation = Array.isArray(member)
    ? member.find((relation) => relation.role === "Owner")
    : null;

    const followerRelations = Array.isArray(member)
    ? member.filter((relation) => relation.role === "Follower")
    : [];

    const memberRelations = Array.isArray(member)
    ? member.filter((relation) => relation.role == "Member" || relation.role == "Owner")
    : [];

    //find the role of the current user
    const currentUserRelation = Array.isArray(member)
    ? member.find(
        (relation) =>
            String(relation.user?.userId) === String(currentUserId)
    )
    : null;

const currentUserRole = currentUserRelation?.role;
    // navigate to discover groups
    const [noActivity, setNoActivity] = useState(false);
    const navigate = useNavigate();
        const changePage = () => {
        navigate(`/Discovergroups`);
    }
    const updateSelected = (activityId) => {
        setSelected(activityId);
        setOpen(true);
    };
useEffect(() => {
    const fetchMember = async () => {
        try {
            const [relations, session, users] = await Promise.all([
                getGroupMembers(groupId),
                loadSession(),
                getUsers(),
            ]);

            const currentUser = users.find(
                (user) =>
                    user.email?.toLowerCase() === session.email?.toLowerCase()
            );

            if (!currentUser?.userId) {
                throw new Error("Kunne ikke finde den aktuelle brugers ID.");
            }

            setCurrentUserId(currentUser.userId);
            setMember(relations);

            const isFollowing = relations.some(
                (relation) =>
                    relation.role === "Follower" &&
                    String(relation.user?.userId) === String(currentUser.userId)
            );

            setFollowbutten(!isFollowing);
        } catch (error) {
            console.error("Kunne ikke hente gruppens medlemmer:", error);
        }
    };

    fetchMember();
}, [groupId]);
    
    // Henter group activity
    useEffect(() => {
        const fetchGroupActivity = async () => {
            try {
                const result = await getGroupActivityById(groupId);

                if (result == null) {
                    setActivity([]);
                    setNoActivity(true);
                } else if (Array.isArray(result)) {
                    setActivity(result);
                    setNoActivity(result.length === 0);
                } else {
                    throw new Error("Forventede en liste af aktiviteter fra API'et");
                }
            } catch (error) {
                console.error("Error fetching group activity:", error);
            }
        };
        fetchGroupActivity();
    }, [groupId]);



    const handleFollow = async () => { 
        const session = await loadSession();
        const sessionId = session.Id

        const followUpdate = await createMemberRelation({
            user: { userId: sessionId },
            group: { groupId: groupId },
            role: "Follower",
        })
        const updatedMembers = await getGroupMembers(groupId);
        setMember(updatedMembers);
        setFollowbutten(false);
    };
    const handleUnFollow = async () => { 
        const session = await loadSession();
        const sessionId = session.Id

        const unFollowUpdate = await deleteMemberRelation(
            sessionId,
            groupId,
        )
        const updatedMembers = await getGroupMembers(groupId);
        setMember(updatedMembers);
        setFollowbutten(true);
    };


    //henter den grupppe der matcher groupId fra url'en
    useEffect(() => {
        const fetchGroup = async () => {
            try {
                const result = await getGroupById(groupId);
                setGroup(result);
            } catch (error) {
                console.error("Error fetching group:", error);
            }
        };
        fetchGroup();
    }, [groupId]);

    if (isOpen) {
        return <OpenActivity ID={selected} onBack={() => setOpen(false)} />;
    }

   const [inviteOpen, setInviteOpen] = useState(false);
const [search, setSearch] = useState("");
const [users, setUsers] = useState([]);

useEffect(() => {
    if (!inviteOpen || users.length > 0) return;

    getUsers()
        .then(setUsers)
        .catch((error) => console.error("Kunne ikke hente brugere:", error));
}, [inviteOpen, users.length]);

const term = search.trim().toLowerCase();

const matches = term === ""
    ? []
    : users.filter((user) =>
        user.username?.toLowerCase().includes(term)
    );


    const availableUsers = matches.filter((user) =>
    String(user.userId) !== String(currentUserId) &&
    !member?.some(
        (relation) =>
            String(relation.user?.userId) === String(user.userId)
    )
);

const handleInviteGroup = () => {
    setInviteOpen((open) => !open);
};


const handleInviteUser = async (user) => {
    try {
        await createMemberRelation({
            user: { userId: user.userId },
            group: { groupId },
            role: "Member",
        });

        const updatedMembers = await getGroupMembers(groupId);
        setMember(updatedMembers);
        setSearch("");
    } catch (error) {
        console.error("Kunne ikke invitere brugeren:", error);
    }
};
// get tags
    const [groupTags, setGroupTags] = useState([])
    const [noGroupTags, setNoGroupTags] = useState()
    useEffect(() => {
        const fetchGroups = async () => {
            const informationId = group?.information?.informationId;
            if (informationId == null) {
                setNoGroupTags(false);
                return;}
            const tagsByInformationId = {};
            try {
                const result = await getInformationTagsByInformationId(informationId);
                tagsByInformationId[informationId] = result;
                if (!Array.isArray(result)) {
                    setNoGroupTags(false);
                } 
                setGroupTags(tagsByInformationId);
                setNoGroupTags(true);
            } catch (error) {
                console.error("Error fetching groups:", error);
            }
        };

        fetchGroups();
    }, [group?.information?.informationId]);
    // Hvis gruppen ikke findes, vis en fejlmeddelelse
            if (!group) {
                return <div className="SpecificGroupBoardBackground">Group not found</div>;
            }
    return (
        <div className="background">
            <div className="SpecificGroupBoardBackground">
                <div className="backContainer" onClick={() => changePage()}>
                    <img src={Back} alt="Back" className="backIcon" />
                    <h3 className="back">Back</h3>
                </div>
                <div className="specificGroupContentRow">
                    <div className="specificGroupDetailsColumn">
                        <div className="specific-group-img-text">
                            <img
                                src={`/api/infopic/${group.information.informationId}`}
                                alt={group.information.name}
                                className="big-group-pic"
                                onError={(e) => {
                                    e.currentTarget.onerror = null;     // stop if the placeholder also fails
                                    e.currentTarget.src = placeholder;  // no picture uploaded → placeholder
                                }}
                            />
                            <div>
                                <div className="verifiedIcon">
                                <p className="specific-group-title">{group.information.name}</p>
                                {group.verification ? (
                                    <img src={verified} alt="Verified" className="specific-group-verified-icon" />
                                ) : null}
                                </div>
                                <p className="specific-group-text">Followers: {followerRelations.length}</p>
                                <p className="specific-group-text">Owner: {ownerRelation?.user?.name ?? "No owner found"}</p>
                            </div>
                            <div>
                            {followbutten ? (
                                <div>
                                {!currentUserRelation  && (
                                <button onClick={handleFollow}>Follow</button>
                                )}
                                </div>
                            ) : (
                                <div>
                                {currentUserRole === "Follower" && (
                                <button onClick={handleUnFollow}>Unfollow</button>
                                )}
                                </div>
                            )}
                            <div>
                                {currentUserRole === "Owner" && (
                                    <button>Rediger gruppe</button>
                                )}
                                {currentUserRole === "Owner" && (
                                    <button onClick={handleInviteGroup}>
                                        {inviteOpen ? "Luk invitation" : "Invite"}
                                    </button>
                                )}

                                {inviteOpen && (
    <div className="invitePanel groupInvitePanel">
        <input
            type="text"
            value={search}
            placeholder="Search for a username"
            className="inviteSearch"
            onChange={(event) => setSearch(event.target.value)}
        />

        {availableUsers.length > 0 && (
            <ul className="inviteList">
                {availableUsers.map((user) => (
                    <li
                        key={user.userId}
                        className="inviteItem"
                        onClick={() => handleInviteUser(user)}
                    >
                        <span className="inviteName">{user.username}</span>
                        <span className="inviteEmail">{user.email}</span>
                    </li>
                ))}
            </ul>
        )}
    </div>
)}

                                {currentUserRole === "Member" && (
                                    <button onClick={handleLeaveGroup}>Forlad gruppe</button>
                                )}
                            </div>
                            
                            </div>
                        </div>
                        <div className="specificGroupBoardBackground">
                            <div className="specific-Group-Description-Background">
                                <p className="specific-group-description-text">
                                    {group.information.description}
                                </p>
                            </div>
                            <p className="line">_______________________________________</p>
                            <div>
                                <div className="specificGroupParticipantContainer">
                                    {Array.isArray(memberRelations) && memberRelations.map((relation) => (
                                        <p key={relation.user.userId}>
                                            <img src={placeholder} alt="participant" className="specificGroupParticipantImg" />
                                        </p>
                                    ))}
                                </div>
                                <div className="specificGroupParticipantsText">
                                    <h3 className="specificGroupParticipantsTextNoUnderLine">{memberRelations.length}  Members •</h3> <h3 className="specificGroupParticipantsTextUnderLine">See all members</h3>
                                </div>
                            </div>
                            <p className="line">_______________________________________</p>
                            <div>
                                {noGroupTags ? (
                                    groupTags[group?.information?.informationId].map((item) => {
                                    const tag = item.tag ?? item;
                                    return (
                                        <span
                                            key={tag.tagId}
                                            className="badge text-bg-info me-1"
                                        >
                                            {tag.title}
                                        </span>
                                    );
                                })
                            ) : (
                        <div>
                            <p className="specificGroupParticipantsTextNoUnderLine">No tag</p>
                        </div>
                                )}
                            </div>
                        </div>
                    </div>
                    {noActivity ? (
                        <div className="specificGroupActivityBackground">
                            <p className="specificGroupNoActivityText">No activities yet</p>
                        </div>
                    ) : (
                        <div className="specificGroupActivityBackground">
                            <CreatePosters />
                        </div>
                    )}
                </div>
            </div>
        </div>
    )



//from this line its the create poster import from disvover 
//_______________________________________________________

        // Creates the activity posters
        function CreatePosters(){
            return(
                <>
                    {activity.map(p => (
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
}

function randomNumber(min, max){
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
