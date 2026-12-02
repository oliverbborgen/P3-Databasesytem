import { request } from "./Client";

// Creates information in the database
export const createInformation = (information) =>
    request("/information", { method: "POST", body: JSON.stringify(information) });

    // Gets information by ID
export const getInformationById = (id) =>
    request(`/information/${id}`, { method: "GET"});

// Updates existing information
export const updateInformation = (id, information) =>
    request(`/information/${id}`, { method: "PUT", body: JSON.stringify(information) });