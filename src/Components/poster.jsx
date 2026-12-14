import "@/Components/Dasboard.css"
import "@/Components/DiscoverCSS.css"
import "@/App.css"




export function CreatePosters({
    activityPosts = [],
    onSelect,
    groups = [],
    getUserByActivityID,
    createTagsList,
}) {
    function splitStringDate(string) {
        const [date] = string.split("T");
        return date;
    }

    function splitStringTime(string) {
        const [, time] = string.split("T");
        return time.substring(0, 5);
    }

    function randomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    return (
        <>
            {activityPosts.map((p, index) => {
                const groupId = p.information?.groupId;
                const group = groups.find((item) => item.groupId === groupId);

                return (
                    <div
                        key={p.activityId}
                        className="poster-card"
                        style={{
                            width: "33.33%",
                            height: "48%",
                            left: "0%",
                        }}
                    >
                        <button
                            className="poster"
                            style={{
                                zIndex: randomNumber(1020, 1030),
                                rotate: `${randomNumber(-5, 5)}deg`,
                                top: `${randomNumber(8, 12)}%`,
                                left: "20%",
                                width: "55%",
                            }}
                            onClick={() => onSelect(p.activityId)}
                        >
                            <div>
                                <div className="headerPanel">
                                    <div className="headerTitle">
                                        {p.information.name}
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
                                    {createTagsList?.(index)}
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