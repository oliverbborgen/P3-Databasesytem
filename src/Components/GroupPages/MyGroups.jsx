// used for create group overlay
import { useState } from "react";
import CreateGroup from "@/Components/CreateGroup";
import "../CreateGroup.css"

export default function myGroups() {
    // used for create group overlay
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="page">
            <CreateGroup />
            <button
                type="button"
                className="create-group-button"
                onClick={() => setExpanded(true)}>Create group
            </button>
            <CreateGroup expanded={expanded} setExpanded={setExpanded} />
        </div>
    );
}
