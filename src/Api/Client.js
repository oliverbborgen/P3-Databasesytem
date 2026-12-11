import axios from "axios";

//dette burde ikke være nødvendigt
const API_BASE_URL = "/api";

export const api = axios.create({
  baseURL: '/api',          
  withCredentials: true,
})
const getErrorMessage = (error, fallback) =>
  error.response?.data?.message || fallback


export async function request(path, options = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    //tillad cookies til cross-origin requests
    credentials: "include", 
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (res.status === 401 && path !== "/auth/login" && path !== "/auth/register"){
    localStorage.removeItem("user");
    window.location.href = "/login";
    throw new Error("Unauthorized. Redirecting to login.");
  }

  if (!res.ok) {
    throw new Error(`Serverfejl: ${res.status}`);
  }

  // DELETE returnerer ofte intet svar
  if (res.status === 204) return null;

  const text = await res.text();
  return text.trim() ? JSON.parse(text) : null;
}