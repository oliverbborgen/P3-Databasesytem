import axios from "axios";

//dette burde ikke være nødvendigt
const API_BASE_URL = "http://localhost:8080/api";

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

  if (!res.ok) {
    throw new Error(`Serverfejl: ${res.status}`);
  }

  // DELETE returnerer ofte intet svar
  return res.status === 204 ? null : res.json();
}