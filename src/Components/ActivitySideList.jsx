import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {getAllActivities} from "@/Api/Activity.js";
import "./ActivitySideListCSS.css"
import {loadSession} from "@/Api/User.js";
import {getAllParticipants} from "@/Api/Participants.js";
import {getMembershipsByUser} from "@/Api/MemberRelation.js";

// How many activities each list shows
const MAX_ITEMS = 4;

// Splits the first part of the string
function splitStringDate(string){
    const [date] = string.split("T");
    return date;
}

// Splits the second part of the string (without the seconds)
function splitStringTime(string){
    const [, time = ""] = string.split("T");
    return time.substring(0, 5);
}

// Only activities that haven't started yet, soonest first
function upcomingFirst(activities){
    const now = new Date();
    return activities
        .filter((a) => a.startDate && new Date(a.startDate) >= now)
        .sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
}

// version 1 = all activities
// version 2 = "My Upcoming": activities you take part in
// version 3 = "Followed Groups": activities from groups you own, are a member of or follow
export function ListingMain({version}){

    const [activityPosts, setActivityPosts] = useState([])
    const navigate = useNavigate();

    // opens the specific activity page (route in App.jsx: /Specificactivity/:ActivityID)
    const openActivity = (activityId) => navigate(`/Specificactivity/${activityId}`);

    useEffect(() => {
        (async function () {
            try {
                const data = (await getAllActivities()) ?? [];
                const session = await loadSession();
                // the session stores the id as "Id" (see specificGroupPage.jsx)
                const userId = session?.Id ?? session?.userId;

                let list = data;

                if (version === 2) {
                    // ask for the participants of every activity at the same time
                    const participantLists = await Promise.all(
                        data.map((activity) =>
                            getAllParticipants(activity.activityId).catch(() => [])
                        )
                    );
                    // keep the activities where you are one of the participants
                    list = data.filter((activity, i) =>
                        (participantLists[i] ?? []).some(
                            (p) => String(p.userId ?? p.user?.userId) === String(userId)
                        )
                    );
                } else if (version === 3) {
                    // every group you have a relation to: Owner, Member or Follower
                    // pending invitations ("Invited") don't count until accepted
                    const memberships = ((await getMembershipsByUser(userId)) ?? [])
                        .filter((m) => m.role !== "Invited");
                    const myGroupIds = new Set(
                        memberships.map((m) => String(m.group?.groupId ?? m.groupId))
                    );
                    list = data.filter(
                        (activity) =>
                            activity.groupId != null &&
                            myGroupIds.has(String(activity.groupId))
                    );
                }

                setActivityPosts(upcomingFirst(list).slice(0, MAX_ITEMS));
            } catch (error) {
                console.error("Kunne ikke hente aktiviteter til listen:", error);
                setActivityPosts([]);
            }
        }())
    }, [version]);

    return(
        <div className={'containerPos'}>
            {activityPosts.map(a => {
                // the activity's uploaded picture (drawn by Dasboard.css);
                // no picture → the paper texture shows instead
                const informationId = a.information?.informationId;
                const pictureUrl = informationId != null
                    ? `url("/api/infopic/${informationId}")`
                    : undefined;

                return (
                    <div
                        className={'postLimit'}
                        key={a.activityId}
                        role="link"
                        tabIndex={0}
                        style={{cursor: "pointer"}}
                        onClick={() => openActivity(a.activityId)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                openActivity(a.activityId);
                            }
                        }}
                    >
                        <div className={'postStyle'} style={{"--post-img": pictureUrl}}>
                            <div className={'postTittle'}>
                                {a.information?.name}
                            </div>
                            <div className={'postDate'}>
                                {splitStringDate(a.startDate)} {splitStringTime(a.startDate)}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    )
}