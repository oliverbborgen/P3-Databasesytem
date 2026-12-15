import { useState, useEffect, useCallback } from "react";
import Button from "react-bootstrap/Button";
import { getInvitations, acceptInvitation, declineInvitation } from "@/Api/Participants";
import "./NotificationTray.css";
import {
  getGroupInvitations,
  acceptGroupInvitation,
  declineGroupInvitation,
} from "@/Api/MemberRelation";

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleString("da-DK", { dateStyle: "medium", timeStyle: "short" });
}

export default function NotificationTray({ open, onCountChange }) {
  const [invitations, setInvitations] = useState([]);
  const [groupInvitations, setGroupInvitations] = useState([]);

  const loadInvitations = useCallback(async () => {
    // activity and group invitations are loaded separately,
    // so one failing doesn't hide the other
    const [activityResult, groupResult] = await Promise.allSettled([
      getInvitations(),
      getGroupInvitations(),
    ]);

    const activityList = activityResult.status === "fulfilled" ? activityResult.value ?? [] : [];
    const groupList = groupResult.status === "fulfilled" ? groupResult.value ?? [] : [];

    if (activityResult.status === "rejected") {
      console.error("Could not load invitations:", activityResult.reason);
    }
    if (groupResult.status === "rejected") {
      console.error("Could not load group invitations:", groupResult.reason);
    }

    setInvitations(activityList);
    setGroupInvitations(groupList);
    onCountChange(activityList.length + groupList.length);
  }, [onCountChange]);

  // load once, then check for new invitations every 30 seconds
  useEffect(() => {
    loadInvitations();
    const timer = setInterval(loadInvitations, 30000);
    return () => clearInterval(timer);
  }, [loadInvitations]);

  const handleAccept = async (activityId) => {
    try {
      await acceptInvitation(activityId);
      await loadInvitations();
    } catch (error) {
      console.error("Could not accept invitation:", error);
    }
  };

  const handleDecline = async (activityId) => {
    try {
      await declineInvitation(activityId);
      await loadInvitations();
    } catch (error) {
      console.error("Could not decline invitation:", error);
    }
  };

    const handleAcceptGroup = async (groupId) => {
    try {
      await acceptGroupInvitation(groupId);
      await loadInvitations();
    } catch (error) {
      console.error("Could not accept group invitation:", error);
    }
  };

  const handleDeclineGroup = async (groupId) => {
    try {
      await declineGroupInvitation(groupId);
      await loadInvitations();
    } catch (error) {
      console.error("Could not decline group invitation:", error);
    }
  };

  if (!open) return null;

  return (
    <div className="notificationPanel">
      {invitations.length === 0 && groupInvitations.length === 0 && (
        <div className="notificationEmpty">No new invitations</div>
      )}

      {groupInvitations.map((invitation) => (
        <div key={`group-${invitation.group.groupId}`} className="notificationItem">
          <div>
            You have been invited to join the group{" "}
            <strong>{invitation.group.information?.name ?? "a group"}</strong>
          </div>
          <div className="notificationActions">
            <Button size="sm" variant="primary"
              onClick={() => handleAcceptGroup(invitation.group.groupId)}>
              Accept
            </Button>
            <Button size="sm" variant="outline-danger"
              onClick={() => handleDeclineGroup(invitation.group.groupId)}>
              Decline
            </Button>
          </div>
        </div>
      ))}

      {invitations.map((invitation) => (
        <div key={invitation.activity.activityId} className="notificationItem">
          <div>
            You have been invited to{" "}
            <strong>{invitation.activity.information?.name ?? "an activity"}</strong>
          </div>
          <div className="notificationDate">
            {formatDate(invitation.activity.startDate)}
          </div>
          <div className="notificationActions">
            <Button size="sm" variant="primary"
              onClick={() => handleAccept(invitation.activity.activityId)}>
              Accept
            </Button>
            <Button size="sm" variant="outline-danger"
              onClick={() => handleDecline(invitation.activity.activityId)}>
              Decline
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}