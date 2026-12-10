import "@/Components/GroupPages/GroupPage.css";
import PlaceHolder from "@/assets/NoImageGroup.svg";
import badge from 'react-bootstrap/Badge';
import { useEffect, useState } from "react";
import { getAllGroups } from "@/Api/Group";
import {getInformationTagsByInformationId} from "@/Api/InformationTag"
import verified from "@/assets/verified.svg";
import { useNavigate } from "react-router-dom";

export default function GroupDiscover() {
    // navigate med ID når man trykker på en gruppe
    const navigate = useNavigate();
    const changePage = (groupId) => {
        navigate(`/Specificgroups/${groupId}`);
    }
    // State til at gemme alle grupper
    const [groups, setGroups] = useState([]);
    // Henter alle grupper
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
    //Henter alle ider fra array 
    const groupIds = groups.map((group) => group.informationId);

const [groupTags, setGroupTags] = useState([])
    useEffect(() => {
        if (groups.length === 0) return;
        const fetchGroupTags = async () => {
            const tagsByInformationId = {};
            await Promise.all(
                groups.map(async (group) => {
                    const informationId = group.information.informationId;
                    if (informationId == null) return;
                    const tags = await getInformationTagsByInformationId(informationId);
                    tagsByInformationId[informationId] = tags;
                })
            );
            setGroupTags(tagsByInformationId);
        };

    fetchGroupTags();
}, [groups]);


    return (
        <div className="GroupBoardBackground">
        <h1 className="group-title">Discover group</h1>
            <div className="group-card-container">
            {groups.map((group) => (
                <div className={group.verification ? "group-card-verified" : "group-card"} key={group.groupId} onClick={() => changePage(group.groupId)}>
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
                            <div>
                                {groupTags[group.information.informationId]?.map((item) => {
                                    const tag = item.tag ?? item;
                                    return (
                                        <span
                                            key={tag.tagId}
                                            className="badge text-bg-info me-1"
                                        >
                                            {tag.title}
                                        </span>
                                    );
                                })}
                            </div>
                        </div>
                </div>
            ))}
            </div>
        </div>
    );
}
