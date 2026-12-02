import { request } from "./Client";

// Gets all facilities
export const getFacilities = () =>
  request("/facility", { method: "GET" });