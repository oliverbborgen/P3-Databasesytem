import { request } from "./Client";

export const getInvitations = () =>
  request("/participants/invitations", { method: "GET" });

export const acceptInvitation = (activityId) =>
  request(`/participants/${activityId}/accept`, { method: "PUT" });

export const declineInvitation = (activityId) =>
  request(`/participants/${activityId}/decline`, { method: "DELETE" });

export const getAllParticipants = (activityId) =>
    request(`/participants/activity/${activityId}`, { method: "GET" });
