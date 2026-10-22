import { request } from "./Client";

export const gettestUser = () => request("/testUser");

export const createtestUser = (testUser) =>
  request("/testUser", { method: "POST", body: JSON.stringify(testUser) });

export const deleteestUser = (id) =>
  request(`/testUser/${id}`, { method: "DELETE" });