import { request } from "./Client";

// Creates a new group in the database
/*export const createGroup = (group) =>
  request("/groups", { method: "POST", body: JSON.stringify(group) });

// Gets groups by ID from the database
export const getGroupById = (id) =>
  request(`/groups/${id}`, { method: "GET" });

// Gets all groups for an information entry
export const getGroupsByInformation = (informationId) =>
  request(`/groups/information/${informationId}`, { method: "GET" });

// Updates exisiting group in the database
export const updateGroup = (id, group) =>
    request(`/groups/${id}`, { method: "PUT", body: JSON.stringify(group) });

export const getAllGroups = () =>
    request("/groups", { method: "GET" });*/

// Adds a user to a group
export const createMemberRelation = (memberRelation) =>
  request("/memberrelation", { method: "POST", body: JSON.stringify(memberRelation) });

// Gets member relation by ID from the database
export const getMemberRelationById = (userId, groupId) =>
  request(`/memberrelation/user/${userId}/group/${groupId}`, { method: "GET" });

// Gets all members of a group
export const getMembersByGroup = (groupId) =>
  request(`/memberrelation/group/${groupId}`, { method: "GET" });

// Gets all groups a user is a member of
export const getMembershipsByUser = (userId) =>
  request(`/memberrelation/user/${userId}`, { method: "GET" });

// Updates the role of a member in a group
export const updateMemberRelation = (userId, groupId) =>
  request(`/memberrelation/user/${userId}/group/${groupId}`, { method: "PUT" });

// Removes a user from a group
export const deleteMemberRelation = (userId, groupId) =>
  request(`/memberrelation/user/${userId}/group/${groupId}`, { method: "DELETE" });

// Gets all pending group invitations for the logged-in user
export const getGroupInvitations = () =>
  request("/memberrelation/invitations", { method: "GET" });

// Accepts a group invitation: the user becomes a Member
export const acceptGroupInvitation = (groupId) =>
  request(`/memberrelation/${groupId}/accept`, { method: "PUT" });

// Declines a group invitation: the invitation is removed
export const declineGroupInvitation = (groupId) =>
  request(`/memberrelation/${groupId}/decline`, { method: "DELETE" });