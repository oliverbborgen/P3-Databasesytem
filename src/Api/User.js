import { request } from "./Client";

//registers signup data in database
export const registerUser = (user) =>
  request("/users/register", { method: "POST", body: JSON.stringify(user) });

//take login data from database
export const loginUser = (credentials) =>
  request("/users/login", { method: "POST", body: JSON.stringify(credentials) });


