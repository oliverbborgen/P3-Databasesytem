import { request } from "./Client";

//registers signup data in database
export const registerUser = (user) =>
  request("/users/register", { method: "POST", body: JSON.stringify(user) });

//take login data from database
export const loginUser = (credentials) =>
  request("/auth/login", { method: "POST", body: JSON.stringify(credentials) });

//henter en session fra serveren
export const loadSession = (data) =>
  request("/auth/me", { method: "GET", body: JSON.stringify(data) });


export const logoutUser = () =>
  request("/auth/logout", { method: "POST" });

export const getUsers = () =>
  request("/users", { method: "GET" });
