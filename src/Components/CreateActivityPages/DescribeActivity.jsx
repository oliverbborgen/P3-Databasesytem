import { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Dropdown from 'react-bootstrap/Dropdown';
import Form from 'react-bootstrap/Form';
import { getUsers, loadSession } from '@/api/user';
import { getMyGroups } from '@/api/Group';
//name, describtion, ispublic

export default function DescribeActivity({
  values, handleInputData, tags, selectedTagIds, toggleTag, invitedUsers, toggleInvite,
  createValues, handleCreateData
}) {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  // load the users the first time the search is opened
  useEffect(() => {
    if (!inviteOpen || users.length > 0) return;
    getUsers()
      .then(setUsers)
      .catch((error) => console.error("Could not load users:", error));
  }, [inviteOpen]);

  const term = search.trim().toLowerCase();
  const matches = term === ""
    ? []
    : users.filter((u) => (u.username ?? "").toLowerCase().includes(term));
  const paidTag = tags.find((t) => t.title === "Paid");

  const [organiserOpen, setOrganiserOpen] = useState(false);
  const [organiserMode, setOrganiserMode] = useState(createValues.GroupID ? "group" : "user");
  const [myGroups, setMyGroups] = useState([]);

  // load my groups when the panel is opened, or when a group is already chosen
  useEffect(() => {
    if ((!organiserOpen && !createValues.GroupID) || myGroups.length > 0) return;
    (async () => {
      try {
        const me = await loadSession();
        const allUsers = await getUsers();
        const mine = allUsers.find((u) => u.email === me.email);
        if (!mine) return;
        setMyGroups(await getMyGroups(mine.userId));
      } catch (error) {
        console.error("Could not load your groups:", error);
      }
    })();
  }, [organiserOpen]);

  const groupName = (group) => group.information?.name ?? `Group ${group.groupId}`;
  const selectedGroup = myGroups.find((group) => group.groupId === createValues.GroupID);

  const chooseMe = () => {
    setOrganiserMode("user");
    handleCreateData("GroupID", "");
  };

  return (
    <>
      <div className="organiserSection">
        <Button
          variant="outline-primary"
          onClick={() => setOrganiserOpen(!organiserOpen)}
        >
          Set organisers and co-organisers
        </Button>

        {!organiserOpen && (
          <div
            className="organiserSummary"
            style={{
              // the chosen group's picture in the circle (drawn by CreateActivity.css)
              "--organiser-img": selectedGroup?.information?.informationId != null
                ? `url("/api/infopic/${selectedGroup.information.informationId}")`
                : undefined,
            }}
          >
            Organiser: {selectedGroup ? groupName(selectedGroup) : "You"}
          </div>
        )}

        {organiserOpen && (
          <div className="organiserPanel">
            <ButtonGroup>
              <Button
                variant={organiserMode === "user" ? "primary" : "outline-primary"}
                onClick={chooseMe}
              >
                Me
              </Button>
              <Button
                variant={organiserMode === "group" ? "primary" : "outline-primary"}
                onClick={() => setOrganiserMode("group")}
              >
                A group
              </Button>
            </ButtonGroup>

            {organiserMode === "group" && (
              <ul className="organiserList">
                {myGroups.length === 0 && (
                  <li className="organiserEmpty">You are not a member of any groups.</li>
                )}
                {myGroups.map((group) => (
                  <li
                    key={group.groupId}
                    className={
                      createValues.GroupID === group.groupId
                        ? "organiserItem organiserSelected"
                        : "organiserItem"
                    }
                    onClick={() =>
                      handleCreateData(
                        "GroupID",
                        createValues.GroupID === group.groupId ? "" : group.groupId
                      )
                    }
                  >
                    {groupName(group)}
                    {createValues.GroupID === group.groupId && " ✓"}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="publicRow">
        <Dropdown as={ButtonGroup} className="publicKnap">
          <Button variant="primary">
            {values.isPublic === true ? "Public" : "Private"}
          </Button>
          <Dropdown.Toggle split variant="primary" id="dropdown-split-basic" />
          <Dropdown.Menu>
            <Dropdown.Item onClick={() => handleInputData("isPublic", true)}>
              Public
            </Dropdown.Item>
            <Dropdown.Item onClick={() => handleInputData("isPublic", false)}>
              Private
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>

        <Button
          variant="outline-primary"
          className="inviteButton"
          onClick={() => setInviteOpen(!inviteOpen)}
        >
          {inviteOpen ? "−" : "+"}
        </Button>
      </div>

      {inviteOpen && (
        <div className="invitePanel">
          <input
            type="text"
            value={search}
            placeholder="Search for a username"
            className="inviteSearch"
            onChange={(e) => setSearch(e.target.value)}
          />

          {matches.length > 0 && (
            <ul className="inviteList">
              {matches.map((user) => (
                <li
                  key={user.userId}
                  className={
                    invitedUsers.some((u) => u.userId === user.userId)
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

      {invitedUsers.length > 0 && (
        <div className="inviteChips">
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

      <div>
        <textarea
          id='description'
          name='description'
          autoComplete='off'
          value={values.Description}
          placeholder='Enter activity description'
          className="descriptionBox"
          onChange={(e) => handleInputData("Description", e.target.value)}
        />
      </div>

      {paidTag && (
        <div className="paidSwitch">
          <Form.Check
            type="switch"
            id="paid-switch"
            label="Does it cost money to participate in your activity?"
            checked={selectedTagIds.includes(paidTag.tagId)}
            onChange={() => toggleTag(paidTag.tagId)}
          />
        </div>
      )}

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
    </>
  );
}