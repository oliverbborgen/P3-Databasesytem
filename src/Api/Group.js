import { request } from "./Client";

export const getAllGroups = () =>
    request("/groups", { method: "GET" });

export const getGroupById = (groupId) =>
    request(`/groups/${groupId}`, { method: "GET" });

export const getGroupActivityById = (groupId) =>
    request(`/activities/groups/${groupId}`, { method: "GET" });

export const getGroupMembers = (groupId) =>
    request(`/memberrelation/group/${groupId}`, {method: "GET"})