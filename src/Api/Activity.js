//import { request } from "./Activity";
import { request } from "./Client";

// Creates an activity in the database
export const createActivity = (activity) => 
    request("/activities", { method: "POST", body: JSON.stringify(activity) });

// Gets all activities from the database
export const getAllActivities = () =>
  request("/activities", { method: "GET"});

// Gets an activity by ID
export const getActivityById = (id) =>
  request(`/activities/${id}`, { method: "GET" });

// Deletes an activity by ID
export const deleteActivity = (id) =>
  request(`/activities/${id}`, { method: "DELETE" });
