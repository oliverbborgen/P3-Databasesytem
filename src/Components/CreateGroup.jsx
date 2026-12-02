import { useState } from "react";
import { createInformation } from "@/api/information";
import { createGroup } from "@/api/group";
import { CloseButton } from "react-bootstrap";
import "@/Components/CreateActivityPages/CreateActivity.css";
import Image from "react-bootstrap/Image";
import groupImage from "@/assets/LucasTestFoto.png";
import { Button, ButtonGroup, Dropdown } from "react-bootstrap";


export default function CreateGroup({ expanded, setExpanded }) {
    
    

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

    if (!expanded) return null; // Don't render anything if not expanded

    

    const handlePublish = async () => {
        try {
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

            setInformation({
                Name: "",
                Description: "",
                isPublic: true,
            });

            setCreateData({
                informationID: "",
                Verification: false,
            });

            setExpanded(false); // Close the overlay after successfully creating a group
        } catch (error) {
            console.error("Error:", error);
        }
    };

    console.log("Input data:", information);
    console.log("Create data:", createData);

    const handleInputData = (input, value) => {
        setInformation((previous) => ({
        ...previous,
        [input]: value,
    }));
};

    return (
        <>
            <div className="size" style={{ background: "rgba(238, 221, 180, 1)" }}>
                <div className="create-group-header">
                    <h2>Create Group</h2>
                </div>
                <div className="close">
                    <CloseButton onClick={() => setExpanded(false)} />
                </div>
                <div className="group-content-layout">
                    <div className="Group-image-layout">
                        <h3>Group Image</h3>
                        <Image
                            src={groupImage}
                            alt="Group preview"
                            className="group-image"
                        />
                        <Dropdown  as={ButtonGroup} className="publicKnap create-group-public-dropdown">
                            <Button variant="primary">
                                {information.isPublic === true ? "Public" :  "Private"}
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
                                        }))
                                    }
                                >
                                    Public
                                </Dropdown.Item>
                                <Dropdown.Item
                                    onClick={() => setInformation((previous) => ({
                                        ...previous, isPublic: false,
                                        }))
                                    }
                                >
                                    Private
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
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
