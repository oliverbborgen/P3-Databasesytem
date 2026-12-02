import { request } from "./Client";

export const getAllGroups = () =>
    request("/groups", { method: "GET" });