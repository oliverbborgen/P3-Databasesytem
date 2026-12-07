import { useState, useEffect, useCallback } from "react";
import Button from "react-bootstrap/Button";
import { getInvitations, acceptInvitation, declineInvitation } from "@/Api/Participants";
import "./NotificationTray.css";

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleString("da-DK", { dateStyle: "medium", timeStyle: "short" });
}

export default function NotificationTray({ open, onCountChange }) {
  const [invitations, setInvitations] = useState([]);

  const loadInvitations = useCallback(async () => {
    try {
      const list = (await getInvitations()) ?? [];
      setInvitations(list);
      onCountChange(list.length);
    } catch (error) {
      console.error("Could not load invitations:", error);
    }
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

  if (!open) return null;

  return (
    <div className="notificationPanel">
      {invitations.length === 0 && (
        <div className="notificationEmpty">No new invitations</div>
      )}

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