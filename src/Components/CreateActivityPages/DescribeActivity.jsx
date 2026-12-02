import { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Dropdown from 'react-bootstrap/Dropdown';
import { getUsers } from '@/api/user';
import Form from 'react-bootstrap/Form';
//name, describtion, ispublic

export default function DescribeActivity({
  values, handleInputData, tags, selectedTagIds, toggleTag, invitedUsers, toggleInvite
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
    : users.filter((u) => u.username.toLowerCase().includes(term));
      const paidTag = tags.find((t) => t.title === "Paid");
  return (
    <>
      <div className="publicRow">
        <Dropdown  as={ButtonGroup} className="publicKnap">
          <Button variant="primary">
          {values.isPublic === true
            ? "Public" :  "Private"}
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
