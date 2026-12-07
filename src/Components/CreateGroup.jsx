import { useEffect, useState } from "react";
import { createInformation } from "@/api/information";
import { createGroup } from "@/api/group";
import { CloseButton } from "react-bootstrap";
import "@/Components/CreateActivityPages/CreateActivity.css";
import { Button, ButtonGroup, Dropdown } from "react-bootstrap";
import { createMemberRelation } from "@/api/memberrelation";
import { loadSession, getUsers } from "@/api/user";
import { uploadInfoPic } from "@/api/InfoPic";
import { getTags } from "@/api/TagList";
import { createInformationTag } from "@/api/InformationTag";

export default function CreateGroup({ expanded, setExpanded }) {
    
    // State to hold the input data for creating a group
    const [createData, setCreateData] = useState({
        informationID: "",
        Verification: false,
    });

    // Saves the input data from the form to the information state object
    const [information, setInformation] = useState({
        Name: "",
        Description: "",
        isPublic: true,
    });

    const [tags, setTags] = useState([]);
    const [selectedTagIds, setSelectedTagIds] = useState([]);
    
    useEffect(() => {
      getTags()
        .then(setTags)
        .catch((error) => console.error("Could not load tags:", error));
    }, []);
    
    const [pictureFile, setPictureFile] = useState(null);
    const [picturePreview, setPicturePreview] = useState(null);
    const [invitedUsers, setInvitedUsers] = useState([]);
    const [inviteOpen, setInviteOpen] = useState(false);
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        if (!inviteOpen || users.length > 0) return;

        getUsers()
            .then(setUsers)
            .catch((error) => console.error("Could not load users:", error));
    }, [inviteOpen, users.length]);

    if (!expanded) return null; // Don't render anything if the overlay is not expanded

    const term = search.trim().toLowerCase();
    const matches = term === ""
        ? []
        : users.filter((user) => user.username?.toLowerCase().includes(term));

    const toggleTag = (tagId) => {
        setSelectedTagIds((previous) =>
            previous.includes(tagId)
                ? previous.filter((id) => id !== tagId)
                : [...previous, tagId]
        );
    };

    const toggleInvite = (user) => {
        setInvitedUsers((previous) =>
            previous.some((u) => u.userId === user.userId)
                ? previous.filter((u) => u.userId !== user.userId)
                : [...previous, user]
        );
    };

    const handlePictureChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setPictureFile(file);
        setPicturePreview(URL.createObjectURL(file));
    };

    // Function to handle input changes(text and public state) and update the information state
    const handleInputData = (input, value) => {
        setInformation((previous) => ({
        ...previous,
        [input]: value,
    }));
    };

    // Function to reset the form to its initial state if you close without publishing
    // And also resets the form after publishing a group
    const resetForm = () => {
        setInformation({
            Name: "",
            Description: "",
            isPublic: true,
        });
        setCreateData({
            informationID: "",
            Verification: false,
        });
        setSelectedTagIds([]);
        setPictureFile(null);
        setPicturePreview(null);
        setInvitedUsers([]);
        setInviteOpen(false);
        setSearch("");
    };

    const handleClose = () => {
        resetForm();
        setExpanded(false);
    };

    const handlePublish = async () => {
        try {
            // kan ikke lade sig gøre at hente userId fra localStorage, da den ikke er opdateret med det nyeste userId efter login. Derfor hentes den signedInUserId fra sessionen i stedet.
            // const signedInUser = JSON.parse(localStorage.getItem("user") || "null"); // Retrieve the signed-in user from localStorage
            // const signedInUserId = signedInUser?.userId; // Get the userId from the signed-in user object
            
            if (!information.Name.trim() && !information.Description.trim()) {
                alert("Please enter a group name and description.");
                return false;
            }
            
            if (!information.Name.trim()) {
                alert("Please enter a group name.");
                return false;
            }

            if (!information.Description.trim()) {
                alert("Please enter a description.");
                return false;
            }
            const session = await loadSession(); // Load the current session to get the signed-in user's email
            const users = await getUsers(); // Fetch all users to find the signed-in user's ID based on their email

            // Find the signed-in user in the list of users based on their email
            const currentUser = users.find(
                (user) => user.email?.toLowerCase() === session.email?.toLowerCase()
            );
            // Get the signed-in user's ID from the found user object
            const signedInUserId = currentUser?.userId;

            // Check if the signed-in user's ID is found; if not, throw an error
            if (signedInUserId === null || signedInUserId === undefined) {
                throw new Error("Could not find the signed-in user's ID.");
            }

            const savedInformation = await createInformation({
                name: information.Name,
                description: information.Description,
                isPublic: information.isPublic,
            });
            console.log("Saved information:", savedInformation);

            const savedGroup = await createGroup({
                information: { informationId: savedInformation.informationId },
                verification: createData.Verification,
            });
            console.log("Saved group:", savedGroup);

            // throws anerror if createGroup doesn’t return a groupId, before creating member relations.
            if (savedGroup?.groupId === null || savedGroup?.groupId === undefined) {
                throw new Error("The created group did not return a group ID.");
            }
            
            // Create member relations for the signed-in user and invited users seperately
            /*const savedMemberRelation = await createMemberRelation({
                user: { userId: signedInUserId },
                group: { groupId: savedGroup.groupId },
                role: "Owner",
            });
            console.log("Saved member relation:", savedMemberRelation);

            // Invite selected users to the group and assign them the role of "Member"
            console.log("Invited users:", invitedUsers);
            const MemberInvites = await Promise.all(
                invitedUsers.map((user) =>
                    createMemberRelation({
                        user: { userId: user.userId },
                        group: { groupId: savedGroup.groupId },
                        role: "Member",
                    })
                )
            );
            console.log("Created member relations:", MemberInvites);*/

            // Create member relations for the signed-in user and invited users in one array.
            // OBS. needs confirmation whether it works or not
            const groupMembers = [
                { userId: signedInUserId, role: "Owner" },
                ...invitedUsers.map((user) => ({
                    userId: user.userId,
                    role: "Member",
                })),
            ];
            console.table(groupMembers);

            const memberRelations = await Promise.all(
                groupMembers.map(({ userId, role }) =>
                    createMemberRelation({
                        user: { userId },
                        group: { groupId: savedGroup.groupId },
                        role,
                    })
                )
            );
            console.log("Created member relations:", memberRelations);


            if (pictureFile) {
                await uploadInfoPic(savedInformation.informationId, pictureFile);
            }

            await Promise.all(
                selectedTagIds.map((tagId) =>
                    createInformationTag({
                        information: { informationId: savedInformation.informationId },
                        tag: { tagId },
                    })
                )
            );

            handleClose();
        } catch (error) {
            console.error("Error:", error);
            alert(error.message || "Something went wrong while creating the group.");
        }
    };

    console.log("Input data:", information);
    console.log("Create data:", createData);

    return (
        <>
            <div className="size" style={{ background: "rgba(238, 221, 180, 1)" }}>
                <div className="create-group-header">
                    <h2>Create Group</h2>
                </div>
                <div className="close">
                    <CloseButton onClick={handleClose} />
                </div>
                <div className="group-content-layout">
                    <div className="Group-image-layout">
                        <h3>Group Image</h3>
                        <label className="pictureUpload groupPictureUpload">
                            {picturePreview ? (
                                <img src={picturePreview} alt="Group" />
                            ) : (
                                <span>Click to upload a group image</span>
                            )}
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handlePictureChange}
                                className="pictureInput"
                            />
                        </label>
                        <div className="groupVisibilityInviteRow">
                            <Dropdown as={ButtonGroup} className="publicKnap create-group-public-dropdown">
                                <Button variant="primary">
                                    {information.isPublic === true ? "Public" : "Private"}
                                </Button>
                                <Dropdown.Toggle
                                    split
                                    variant="primary"
                                    id="dropdown-split-basic"
                                />
                                <Dropdown.Menu>
                                    <Dropdown.Item
                                        onClick={() => setInformation((previous) => ({
                                            ...previous, isPublic: true,
                                        }))}
                                    >
                                        Public
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                        onClick={() => setInformation((previous) => ({
                                            ...previous, isPublic: false,
                                        }))}
                                    >
                                        Private
                                    </Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                            <div className="groupInviteRow">
                            <Button
                                variant="outline-primary"
                                className="inviteButton"
                                active={inviteOpen}
                                aria-expanded={inviteOpen}
                                onClick={() => setInviteOpen((open) => !open)}
                            >
                                {inviteOpen ? "−" : "+"}
                            </Button>

                            {inviteOpen && (
                                <div className="invitePanel groupInvitePanel">
                                    <input
                                        type="text"
                                        value={search}
                                        placeholder="Search for a username"
                                        className="inviteSearch"
                                        onChange={(event) => setSearch(event.target.value)}
                                    />

                                    {matches.length > 0 && (
                                        <ul className="inviteList">
                                            {matches.map((user) => (
                                                <li
                                                    key={user.userId}
                                                    className={
                                                        invitedUsers.some(
                                                            (invitedUser) => invitedUser.userId === user.userId
                                                        )
                                                            ? "inviteItem inviteSelected"
                                                            : "inviteItem"
                                                    }
                                                    onClick={() => toggleInvite(user)}
                                                >
                                                    <span className="inviteName">{user.username}</span>
                                                    <span className="inviteEmail">{user.email}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            )}
                            </div>
                        </div>

                        {invitedUsers.length > 0 && (
                            <div className="inviteChips groupInviteChips">
                                {invitedUsers.map((user) => (
                                    <span
                                        key={user.userId}
                                        className="inviteChip"
                                        onClick={() => toggleInvite(user)}
                                    >
                                        {user.username} ({user.email}) ×
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="group-info">
                        <input
                            type="text"
                            value={information.Name}
                            placeholder="Enter group name"
                            className="formName"
                            onChange={(e) => handleInputData("Name", e.target.value)}
                        />
                        <textarea
                            id="description"
                            name="description"
                            autoComplete="off"
                            value={information.Description}
                            placeholder="Enter group description"
                            className="formDescription"
                            onChange={(e) => handleInputData("Description", e.target.value)}
                        />
                        <div>
                            <label>Tags:</label>
                            <div>
                                {tags.filter((tag) => tag.title !== "Paid").map((tag) => (
                                    <Button
                                        key={tag.tagId}
                                        size="sm"
                                        className="me-2 mb-2"
                                        variant={selectedTagIds.includes(tag.tagId) ? "primary" : "outline-primary"}
                                        onClick={() => toggleTag(tag.tagId)}
                                    >
                                        {tag.title}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
                <button className="group-publish-button"
                    onClick={handlePublish}>
                        Publish
                </button>
            </div>
        </>
    );
        
       

        
        
    
}
