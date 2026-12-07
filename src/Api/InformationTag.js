import { request } from "./Client";

// Adds a tag to an information entry
export const createInformationTag = (informationTag) =>
    request("/informationtag", { method: "POST", body: JSON.stringify(informationTag) });

// Retrieves all tags for an information entry
export const getInformationTagsByInformationId = (informationId) =>
    request(`/informationtag/information/${informationId}`, { method: "GET" });