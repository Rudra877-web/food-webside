// Simple wrapper using fetch
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

async function request(method, url, body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = "Bearer " + token;
  const res = await fetch(API_BASE + url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
  if (!res.ok) {
    const err = await res.json().catch(()=>({message:"Error"}));
    throw err;
  }
  return res.json();
}

export default {
  get: async (path, token) => {
    const headers = token ? { "Authorization": "Bearer " + token } : {};
    const res = await fetch((import.meta.env.VITE_API_BASE||"http://localhost:5000") + path, { headers });
    if (!res.ok) throw await res.json();
    return res.json();
  },
  post: async (path, data, token) => {
    const headers = { "Content-Type": "application/json" };
    if (token) headers["Authorization"] = "Bearer " + token;
    const res = await fetch((import.meta.env.VITE_API_BASE||"http://localhost:5000") + path, {
      method: "POST", headers, body: JSON.stringify(data)
    });
    if (!res.ok) throw await res.json();
    return res.json();
  }
};
