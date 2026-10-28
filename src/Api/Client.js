const BASE_URL = "http://localhost:8080/api";

export async function request(path, options = {}) {
  const res = await fetch(BASE_URL + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    throw new Error(`Serverfejl: ${res.status}`);
  }

  // DELETE returnerer ofte intet svar
  return res.status === 204 ? null : res.json();
}