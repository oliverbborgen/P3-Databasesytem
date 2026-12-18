import { request } from "./Client";

export const getGroupActivityById = (groupId) =>
    request(`/activities/groups/${groupId}`, { method: "GET" });

export const getGroupMembers = (groupId) =>
    request(`/memberrelation/group/${groupId}`, {method: "GET"})

// Creates a new group in the database
export const createGroup = (group) =>
  request("/groups", { method: "POST", body: JSON.stringify(group) });

// Gets groups by ID from the database
export const getGroupById = (id) =>
  request(`/groups/${id}`, { method: "GET" });

// Gets all groups for an information entry
export const getGroupsByInformation = (informationId) =>
  request(`/groups/information/${informationId}`, { method: "GET" });

// Updates exisiting group in the database
export const updateGroup = (id) =>
    request(`/groups/${id}`, { method: "PUT" });

export const getAllGroups = () =>
    request("/groups", { method: "GET" });

// Gets the groups a user is a member of
export const getMyGroups = (userId) =>
  request(`/groups/user/${userId}`, { method: "GET" });

export const deleteGroup = (groupId) =>
    request(`/groups/${groupId}`, { method: "DELETE" });