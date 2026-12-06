import { request } from "./Client";

// Creates an activity in the database
export const createActivity = (activity) => 
    request("/activities", { method: "POST", body: JSON.stringify(activity) });

// Gets all activities from the database
export const getAllActivities = () =>
  request("/activities", { method: "GET" });

// Gets an activity by ID
export const getActivityById = (id) =>
  request(`/activities/${id}`, { method: "GET" });

// Deletes an activity by ID
export const deleteActivity = (id) =>
  request(`/activities/${id}`, { method: "DELETE" });

// Gets activities based on selected filters
export const filterActivities = (filters) => {
  const params = new URLSearchParams();

  if (filters.startDate) params.append("startDate", filters.startDate);
  if (filters.endDate) params.append("endDate", filters.endDate);
  if (filters.location) params.append("location", filters.location);

console.log("FILTER URL:", params.toString());

  // Send alle valgte gruppe-ID'er
  filters.groupIds?.forEach((id) => {
      params.append("groupIds", id);
  });

  // Send all selected tag IDs
  filters.tagIds?.forEach((id) => {
    params.append("tagIds", id);
  });

  return request(`/activities/filter?${params.toString()}`, {
    method: "GET",
  });
};
