import "@/Components/GroupPages/GroupPage.css";
import PlaceHolder from "@/assets/NoImageGroup.svg";
import { useEffect, useState } from "react";
import { getAllGroups } from "@/Api/Group";
import verified from "@/assets/verified.svg";
import { useNavigate } from "react-router-dom";

export default function GroupDiscover() {
    const navigate = useNavigate();
    const changePage = () => {
        navigate(`/Specificgroups`);
    }
    const [groups, setGroups] = useState([]);

    useEffect(() => {
        const fetchGroups = async () => {
            try {
                const result = await getAllGroups();
                setGroups(result);
            } catch (error) {
                console.error("Error fetching groups:", error);
            }
        };

        fetchGroups();
    }, []);

    return (
        <div className="GroupBoardBackground">
        <h1 className="group-title">Discover group</h1>
            <div className="group-card-container">
            {groups.map((group) => (
                <div className={group.verification ? "group-card-verified" : "group-card"} key={group.id} onClick={changePage}>
                    <img
                        src={PlaceHolder}
                        className="group-card-image"
                    />
                        <div className="group-card-text">
                            <p className="group-test-big">
                                {group.information.name}
                                <span>
                                    {group.verification
                                        ? <img src={verified} alt="Verificeret" className="verified-icon" />
                                        : ""}
                                </span>
                            </p>
                            <p className="group-text-small">Followers: Placeholder</p>
                            <p className="group-text-small">Members: Placeholder</p>
                        </div>
                </div>
            ))}
            </div>
        </div>
    );
}
