// src/api.js
const API_BASE = import.meta.env.VITE_API_BASE_URL;

async function handleJson(res) {
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    throw new Error("invalid_json");
  }
  if (!res.ok || (json && json.ok === false)) {
    const msg = json?.message || "request_failed";
    throw new Error(msg);
  }
  return json;
}

export async function apiCreateNest(nickname) {
  const res = await fetch(`${API_BASE}/api/nest`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nickname }),
  });
  return handleJson(res);
}

export async function apiGetNestInfo(nestId) {
  const res = await fetch(`${API_BASE}/api/nest/${nestId}/info`);
  return handleJson(res);
}

export async function apiSendLetter(nestId, senderNickname, content) {
  const res = await fetch(`${API_BASE}/api/nest/${nestId}/letters`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ senderNickname, content }),
  });
  return handleJson(res);
}

export async function apiGetLetters(nestId, token) {
  const url = new URL(`${API_BASE}/api/nest/${nestId}/letters`);
  url.searchParams.set("token", token);

  const res = await fetch(url.toString());
  return handleJson(res);
}
