import "@/Components/GroupPages/GroupPage.css";
import PlaceHolder from "@/assets/NoImageGroup.svg";
import badge from 'react-bootstrap/Badge';
import { useEffect, useState } from "react";
import { getAllGroups, getGroupMembers } from "@/Api/Group";
import {getInformationTagsByInformationId} from "@/Api/InformationTag"
import verified from "@/assets/verified.svg";
import { useNavigate } from "react-router-dom";
import CreateGroup from "@/Components/CreateGroup";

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


const [memberCounts, setMemberCounts] = useState({});

// henter relation mellem alle grupper og filtere mellem followers og medlemmer
useEffect(() => {
    if (!Array.isArray(groups) || groups.length === 0) {
        return;
    }

    const fetchMemberCounts = async () => {
        const counts = {};

        await Promise.all(
            groups.map(async (group) => {
                try {
                    const relations = await getGroupMembers(group.groupId);

                    counts[group.groupId] = {
                        members: relations.filter(
                            (relation) => relation.role === "Member" || relation.role === "Owner"
                        ).length,
                        followers: relations.filter(
                            (relation) => relation.role === "Follower"
                        ).length,
                    };
                } catch (error) {
                    console.error(
                        `Could not get group member from ${group.groupId}:`,
                        error
                    );

                    counts[group.groupId] = {
                        members: 0,
                        followers: 0,
                    };
                }
            })
        );

        setMemberCounts(counts);
    };

    fetchMemberCounts();
}, [groups]);

// used for create group overlay
const [expanded, setExpanded] = useState(false);

    return (
        <div className="GroupBoardBackground">
        <h1 className="group-title">Discover group</h1>
            <div className="group-card-container">
            {groups.map((group) => (
                <div className={group.verification ? "group-card-verified" : "group-card"} key={group.groupId} onClick={() => changePage(group.groupId)}>
                    <img
                            src={`/api/infopic/${group.information.informationId}`}
                            alt={group.information.name}
                            className="group-card-image"
                            onError={(e) => {
                                e.currentTarget.onerror = null;     // stop if the placeholder also fails
                                e.currentTarget.src = PlaceHolder;  // no picture uploaded → placeholder
                            }}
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
                            <p className="group-text-small">Followers: {memberCounts[group.groupId]?.followers ?? 0} </p>
                            <p className="group-text-small">Members: {memberCounts[group.groupId]?.members ?? 0} </p>
                            <div className="overflow">
                                {(groupTags[group.information.informationId] ?? [])
                                .slice(0, 3)
                                .map((item) => {
                                    const tag = item.tag ?? item;
                                    return (
                                        <span key={tag.tagId}className="badge text-bg-info me-1">
                                            {tag.title}
                                        </span>
                                    );
                                })}
                            </div>
                        </div>
                </div>
            ))}
            </div>
            <button
                type="button"
                className="create-group-button"
                onClick={() => setExpanded(true)}>+
            </button>
            <CreateGroup expanded={expanded} setExpanded={setExpanded} />
        </div>
    );
}
