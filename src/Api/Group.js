import { request } from "./Client";

// Creates an activity in the database
// export const createActivity = (activity) => 
//    request("/activities", { method: "POST", body: JSON.stringify(activity) });

// Gets all activities from the database
// export const getAllActivities = () =>
//  request("/activities", { method: "GET" });

// Gets an activity by ID
// export const getActivityById = (id) =>
//  request(`/activities/${id}`, { method: "GET" });

// Deletes an activity by ID
// export const deleteActivity = (id) =>
//  request(`/activities/${id}`, { method: "DELETE" });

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
export const updateGroup = (id, group) =>
    request(`/groups/${id}`, { method: "PUT", body: JSON.stringify(group) });

export const getAllGroups = () =>
    request("/groups", { method: "GET" });
