import { request } from "./Client";

// Gets all tags
export const getTags = () =>
    request("/taglist", { method: "GET" });