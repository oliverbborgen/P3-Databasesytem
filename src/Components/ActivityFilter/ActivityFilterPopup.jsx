import { useState, useEffect } from "react";
import { getAllGroups } from "@/api/Group";
import "@/Components/ActivityFilter/Filter.css";
import {getTags} from "@/api/TagList";


export function ActivityFilterPopup({ onClose, onSave, initialFilters }) {

    const [groups, setGroups] = useState([]);
    const [groupSearch, setGroupSearch] = useState("");
    // Stores the groups selected by the user
    const [selectedGroups, setSelectedGroups] = useState([]);
    const [selectedViaSearch, setSelectedViaSearch] = useState([]);

    const [tags, setTags] = useState([]);
    const [tagSearch, setTagSearch] = useState("");
    const [selectedTags, setSelectedTags] = useState([]);

    const [selectedDate, setSelectedDate] = useState(
        initialFilters.selectedDate ?? "all dates"
    );

    // Stores the selected location
    const [selectedLocation, setSelectedLocation] = useState(
    initialFilters.location ?? null
    );

    // Controls which dropdown is open
    const [openDropdown, setOpenDropdown] = useState(null);

    // Available date filters
    const dateOptions = [
        "All Dates",
        "Today",
        "Tomorrow",
        "This weekend",
        "This week",
        "Next week",
        "This month"
    ];

    // Stores whether bookmarked activities should be shown
    const [bookmarked, setBookmarked] = useState(
    initialFilters.bookmarked ?? false
    );

    // Stores whether activities the user is going to should be shown
    const [going, setGoing] = useState(
    initialFilters.going ?? false
    );


        useEffect(() => {
            getAllGroups().then(data => {
                setGroups(data);

                // Finder grupper med et gyldigt navn
                const validGroups = data.filter(group => {
                    const name = group.information?.name;
                    return name && name.trim();
                });

                // De første fire grupper er dem, der vises som standard
                const firstFourGroups = validGroups.slice(0, 4);

                // Genskaber de grupper, brugeren tidligere har valgt
                const previouslySelectedGroups = validGroups.filter(group =>
                    initialFilters.groupIds.includes(group.groupId)
                );

                setSelectedGroups(previouslySelectedGroups);

                // Genskaber grupper, der tidligere blev valgt via søgning
                setSelectedViaSearch(previouslySelectedGroups.filter(group =>
                    !firstFourGroups.some(visible =>
                        visible.groupId === group.groupId
                    )
                ));
            });

            getTags().then(data => {
                setTags(data);

                // Genskaber tidligere valgte tags
                setSelectedTags(data.filter(tag =>
                    initialFilters.tagIds.includes(tag.tagId)
                ));
            });
        }, []);

        // store the groups that have a valid name
        const availableGroups = groups.filter((group) => {
            const name = group.information?.name;
            return name && name.trim();
        });

        // Vis kun de første fire grupper
        const visibleGroups = availableGroups.slice(0, 4);

               // Gør søgeteksten til små bogstaver
        const term = groupSearch.trim().toLowerCase();

        // Filtrér grupperne efter søgeteksten
        const matches = term === ""
            ? []
            : groups.filter((group) => {
                const name = group.information?.name;

                if (!name || !name.trim()) {
                    return false;
                }


                // Skip the four groups already shown in the standard list
                const isStandardGroup = visibleGroups.some(
                    (visible) => visible.groupId === group.groupId
                );

                // Returner kun grupper, der ikke er en del af standardlisten og som matcher søgeteksten
                return !isStandardGroup && name.toLowerCase().includes(term);
            });
 


        // Gør søgeteksten til små bogstaver
        const tagTerm = tagSearch.trim().toLowerCase();

        // Filtrér tags efter søgeteksten og gem dem i matchingTags
        const matchingTags = tagTerm === ""
            ? []
            : tags.filter((tag) =>
                tag.title.toLowerCase().includes(tagTerm)
            );

        // Fjern tags, som allerede er valgt
        const availableTags = tags.filter((tag) =>
            !selectedTags.some(
                (selected) => selected.tagId === tag.tagId
            )
        );


        // select or deselect a group
        const toggleGroup = (group, source = "list") => {

                console.log("Clicked:", group.groupId);

            // Check if the group is already selected
            const isSelected = selectedGroups.some(
                (selected) => selected.groupId === group.groupId
            );

            console.log("Is selected:", isSelected);

            // If the group is selected, remove it from both selectedGroups and selectedViaSearch
            if (isSelected) {
                setSelectedGroups((prev) =>
                    prev.filter((selected) => selected.groupId !== group.groupId)
                );

                setSelectedViaSearch((prev) =>
                    prev.filter((selected) => selected.groupId !== group.groupId)
                );
                // if group is not selected, add to selectedGroups and, if selected via search, also add to selectedViaSearch
            } else {
                setSelectedGroups((prev) => [...prev, group]);

                if (source === "search") {
                    setSelectedViaSearch((prev) => [...prev, group]);
                }
            }

            setGroupSearch("");
        };

        // Select or deselect a tag
        const toggleTag = (tag) => {

            // Check if the tag is already selected
            const isSelected = selectedTags.some(
                (selected) => selected.tagId === tag.tagId
            );
            // If the tag is selected, remove it from selectedTags
            if (isSelected) {
                setSelectedTags((prev) =>
                    prev.filter((selected) => selected.tagId !== tag.tagId)
                );
                // If the tag is not selected, add it to selectedTags
            } else {
                setSelectedTags((prev) => [...prev, tag]);
            }

            setTagSearch("");
        };

        // Save all selected filters
        const handleSave = () => {
            const filters = {
                groupIds: selectedGroups.map(group => group.groupId),
                tagIds: selectedTags.map(tag => tag.tagId),
                selectedDate,
                location: selectedLocation,
                bookmarked,
                going
            };
            // 
            onSave(filters);
        };


    return (
        <div className="filter-popup">

            <h5>Activity specifications</h5>

        <div className="filter-top-buttons">

            {/* Location dropdown */}
            <div className="filter-dropdown-container">
                <button
                    className={selectedLocation === "at Cassiopeia" ? "filter-option-active" : ""}
                    onClick={() =>
                        setOpenDropdown(openDropdown === "location" ? null : "location")
                    }
                >
                    Location
                </button>

                {openDropdown === "location" && (
                    <div className="filter-dropdown-menu">
                        <div
                            className="filter-dropdown-option"
                        onClick={() => {
                            setSelectedLocation(
                                selectedLocation === "at Cassiopeia" ? null : "at Cassiopeia"
                            );
                            setOpenDropdown(null);
                        }}
                        >
                            <span>at Cassiopeia</span>
                            {selectedLocation === "at Cassiopeia" && <span>✓</span>}
                        </div>
                    </div>
                )}
            </div>

            {/* Date dropdown */}
            <div className="filter-dropdown-container">
                <button
                    className={selectedDate !== "All Dates" ? "filter-option-active" : ""}
                    onClick={() =>
                        setOpenDropdown(openDropdown === "date" ? null : "date")
                    }
                >
                    {selectedDate}
                </button>

                {openDropdown === "date" && (
                    <div className="filter-dropdown-menu">
                        {dateOptions.map((option) => (
                            <div
                                key={option}
                                className="filter-dropdown-option"
                                onClick={() => {
                                    setSelectedDate(option);
                                    setOpenDropdown(null);
                                }}
                            >
                                <span>{option}</span>
                                {selectedDate === option && <span>✓</span>}
                            </div>
                        ))}
                    </div>
                )}
            </div>

        <button
            className={bookmarked ? "bookmark-button-active" : ""}
            onClick={() => setBookmarked(prev => !prev)}
        >
            Bookmarked
        </button>

        <button
            className={going ? "going-button-active" : ""}
            onClick={() => setGoing(prev => !prev)}
        >
            Going
        </button>

        </div>

            <div className="filter-separator"></div>

            <h5>Creator of activity</h5>

            <div className="group-search">
                <input
                    type="text"
                    placeholder="Search for a group..."
                    value={groupSearch}
                    onChange={(e) => setGroupSearch(e.target.value)}
                />

                {matches.length > 0 && (
                    <ul className="group-search-list">
                        {/* Filter out groups that are already selected */} 
                        {matches
                            .filter((group) =>
                                !selectedGroups.some(
                                    (selected) => selected.groupId === group.groupId
                                )
                            )
                            // Display the filtered groups in the search results
                            .map((group) => (
                                <li
                                    key={group.groupId}
                                    className="group-search-item"
                                    onClick={() => toggleGroup(group, "search")}
                                >
                                    <div className="group-placeholder-circle"></div>
                                    <span>{group.information?.name}</span>
                                </li>
                            ))}
                    </ul>
                )}
            </div>

            {/* Selected groups */}
            <div className="selected-groups">
                {/*Display groups that were selected via search*/}
                {selectedViaSearch.map((group) => (
                    <div key={group.groupId} className="selected-group">
                        <div className="group-placeholder-circle"></div>

                        <span>{group.information?.name}</span>
                        {/* Button to remove the group from selected groups */}
                        <button onClick={() => toggleGroup(group)}>
                            ×
                        </button>
                    </div>
                ))}
            </div>

            <div className="group-list">
                {/* Display the first four groups that are available and have a valid name. */}
                {visibleGroups.map((group) => (
                    <div
                        key={group.groupId}
                        className={`group-item ${
                            selectedGroups.some(
                                (selected) => selected.groupId === group.groupId
                            ) ? "group-item-selected" : ""
                        }`}
                        onClick={() => toggleGroup(group)}
                    >
                        <div className="group-placeholder-circle"></div>
                        <span>{group.information?.name}</span>
                    </div>
                ))}
            </div>

            <div className="filter-separator"></div>

            <h5>Activity is tagged with</h5>

            <div className="tag-search">
                <input
                    type="text"
                    placeholder="Search for a tag..."
                    value={tagSearch}
                    onChange={(e) => setTagSearch(e.target.value)}
                />

                {matchingTags.length > 0 && (
                    <ul className="group-search-list">
                        {matchingTags
                            .filter((tag) =>
                                !selectedTags.some(
                                    (selected) => selected.tagId === tag.tagId
                                )
                            )
                            .map((tag) => (
                                <li
                                    key={tag.tagId}
                                    className="group-search-item"
                                    onClick={() => toggleTag(tag)}
                                >
                                    <span>{tag.title}</span>
                                </li>
                            ))}
                    </ul>
                )}
            </div>

            <div className="selected-tags">
                {selectedTags.map((tag) => (
                    <div key={tag.tagId} className="selected-tag">
                        <span>{tag.title}</span>

                        <button onClick={() => toggleTag(tag)}>
                            ×
                        </button>
                    </div>
                ))}
            </div>

            <div className="tag-scroll-area">
                <div className="tag-list">
                    {availableTags.map((tag) => (
                        <div
                            key={tag.tagId}
                            className="tag-item"
                            onClick={() => toggleTag(tag)}
                        >
                            {tag.title}
                        </div>
                    ))}
                </div>
            </div>


            <div className="filter-bottom-buttons">
                <button className="filter-cancel-button" onClick={onClose}>
                    Cancel
                </button>

                <button className="filter-save-button" onClick={handleSave}>
                    Save
                </button>
            </div>

        </div>
    );
}
