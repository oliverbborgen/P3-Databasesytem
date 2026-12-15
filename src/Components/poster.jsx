import "@/Components/Dasboard.css"
import "@/Components/DiscoverCSS.css"
import "@/App.css"
import { useNavigate, useLocation } from "react-router-dom";

function splitStringDate(string) {
    const [date] = string.split("T");
    return date;
}

function splitStringTime(string) {
    const [, time = ""] = string.split("T");
    return time.substring(0, 5);
}

// A "random" number that is always the same for the same activity, so the
// posters keep their tilt and position when the page re-renders
// (tags loading, filter opening, notifications refreshing ...).
function stableRandom(seed, min, max) {
    const x = Math.sin(Number(seed) * 9301 + 49297) * 233280;
    const fraction = x - Math.floor(x); // 0 ... 1
    return Math.floor(fraction * (max - min + 1)) + min;
}


export function CreatePosters({
    activityPosts = [],
    onSelect,
    groups = [],
    getUserByActivityID,
    createTagsList,
}) 
{
    const navigate = useNavigate();

    const changePage = (activityId) => {
    navigate(`/Specificactivity/${activityId}`);
    }
    return (
        <>
            {activityPosts.map((p, index) => {
                // activities keep their group id on the activity itself
                const groupId = p.groupId ?? p.information?.groupId;
                const group = groups.find((item) => item.groupId === groupId);

                // use the values Discover saved, otherwise a stable one per activity
                const rotation = p.rotation ?? stableRandom(p.activityId, -5, 5);
                const top = p.top ?? stableRandom(p.activityId + 1, 8, 12);
                const zIndex = p.zIndex ?? stableRandom(p.activityId + 2, 1020, 1030);

                // the activity's uploaded picture, used as the poster background
                // (DiscoverCSS.css / Dasboard.css draw it; no picture → paper)
                const informationId = p.information?.informationId;
                const pictureUrl = informationId != null
                    ? `url("/api/infopic/${informationId}")`
                    : undefined;

                return (
                    <div
                        key={p.activityId}
                        className="poster-card"
                        style={{
                            width: "33.33%",
                            height: "48%",
                            left: "0%",
                        }} 
                        onClick={() => changePage(p.activityId)}
                    >
                        <button
                            className="poster"
                            style={{
                                zIndex,
                                rotate: `${rotation}deg`,
                                top: `${top}%`,
                                left: "20%",
                                width: "55%",
                                "--poster-img": pictureUrl,
                            }}
                            onClick={() => changePage(p.activityId)}
                        >
                            <div>
                                <div className="headerPanel">
                                    <div className="headerTitle">
                                        {p.information?.name}
                                    </div>
                                    <div className="headerDate" style={{ left: "-30%" }}>
                                        {splitStringDate(p.startDate)}
                                    </div>
                                    <div className="headerDate" style={{ left: "30%" }}>
                                        {splitStringTime(p.startDate)}
                                    </div>
                                    <div className="pin"></div>
                                </div>
                            </div>
                            <span className="hover-button--on">
                                <div className="infoOverlay"></div>
                                <div className="creatorBackground">
                                    {groupId != null ? (
                                        <div className="creatorName">
                                            {group?.information?.name}
                                        </div>
                                    ) : (
                                        getUserByActivityID?.(p.activityId)
                                    )}
                                    <div className="creatorImage"></div>
                                </div>
                                <div className="addressBackground">
                                    <div className="addressText">{p.location}</div>
                                </div>
                                <div className="tagsContainer">
                                    {/* the wrapper lays the tags out in one row */}
                                    <div className="activityTagList">
                                        {createTagsList?.(index)}
                                    </div>
                                </div>
                            </span>
                            <span className="hover-button--off"></span>
                        </button>
                    </div>
                );
            })}
        </>
    );
}